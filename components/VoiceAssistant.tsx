import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Zap, Radio } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality, FunctionDeclaration, Type } from "@google/genai";
import { Notification } from '../types';

interface VoiceAssistantProps {
  notifications: Notification[];
}

const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ notifications }) => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
  
  // Refs for audio handling and session management
  const notificationsRef = useRef(notifications);
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Keep notifications ref updated for the tool to access
  useEffect(() => {
    notificationsRef.current = notifications;
  }, [notifications]);

  const disconnect = () => {
    if (sessionRef.current) {
        // We can't strictly "close" the session object easily in all SDK versions, 
        // but we can stop processing. In a real app, we'd call close() if available.
        // For this implementation, we rely on cleaning up the contexts.
        try {
            // sessionRef.current.close(); 
        } catch (e) { /* ignore */ }
        sessionRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    
    // Stop all playing sources
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    
    setIsActive(false);
    setStatus('idle');
  };

  const connect = async () => {
    if (!process.env.API_KEY) {
      alert("API Key missing");
      return;
    }

    setStatus('connecting');
    setIsActive(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Setup Audio Setup
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      inputContextRef.current = inputCtx;
      audioContextRef.current = outputCtx;
      nextStartTimeRef.current = 0;

      // Tool Definition
      const getNotificationsTool: FunctionDeclaration = {
        name: 'get_notifications',
        description: 'Get the list of current notifications. Use this when the user asks to read, check, or summarize their messages.',
        parameters: {
          type: Type.OBJECT,
          properties: {
             filter: {
                 type: Type.STRING,
                 description: "Optional filter: 'unread', 'high_priority', or 'all'. Default is 'unread'."
             }
          },
        },
      };

      // Get Mic Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Connect to Live API
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setStatus('listening');
            
            // Setup Input Stream (Mic -> Model)
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => {
                  session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(processor);
            processor.connect(inputCtx.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle Tool Calls
            if (msg.toolCall) {
                for (const call of msg.toolCall.functionCalls) {
                    if (call.name === 'get_notifications') {
                        // Logic to fetch notifications
                        const filter = (call.args as any).filter || 'unread';
                        let result = notificationsRef.current;
                        
                        if (filter === 'unread') result = result.filter(n => !n.read);
                        else if (filter === 'high_priority') result = result.filter(n => n.priority === 'high');
                        
                        // Construct a readable response
                        const responseData = result.map(n => ({
                            from: n.app,
                            sender: n.title,
                            message: n.content,
                            priority: n.priority
                        }));

                        // Send Response back to model
                        sessionPromise.then(session => {
                            session.sendToolResponse({
                                functionResponses: [{
                                    id: call.id,
                                    name: call.name,
                                    response: { notifications: responseData }
                                }]
                            });
                        });
                    }
                }
            }

            // Handle Audio Output
            const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audioData) {
                setStatus('speaking');
                
                // Decode and Schedule Playback
                const buffer = await decodeAudioData(decode(audioData), outputCtx, 24000, 1);
                
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
                
                const source = outputCtx.createBufferSource();
                source.buffer = buffer;
                source.connect(outputCtx.destination);
                
                source.addEventListener('ended', () => {
                    sourcesRef.current.delete(source);
                    // Simple heuristic: if no sources playing, we are listening
                    if (sourcesRef.current.size === 0) setStatus('listening');
                });
                
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += buffer.duration;
                sourcesRef.current.add(source);
            }
          },
          onclose: () => {
             disconnect();
          },
          onerror: (err) => {
             console.error("Live API Error:", err);
             disconnect();
          }
        },
        config: {
            responseModalities: [Modality.AUDIO],
            tools: [{ functionDeclarations: [getNotificationsTool] }],
            systemInstruction: `You are Kundan, a helpful, witty, and efficient personal assistant for the user's notification inbox. 
            
            Your goal is to help the user clear their inbox and stay on top of important tasks.
            - When the user connects, greet them briefly (e.g., "Hey, I'm Kundan. What's up?").
            - If they ask to read messages, use the 'get_notifications' tool.
            - Summarize messages intelligently. Don't read every timestamp. Group them if possible (e.g., "You have 3 messages from Slack").
            - If the user confirms a task (e.g. "Yes read that"), follow through.
            - Be concise. Voice interfaces should be snappy.`,
        }
      });
      
      sessionRef.current = await sessionPromise;

    } catch (e) {
      console.error("Connection Failed", e);
      disconnect();
    }
  };

  // --- Audio Helpers ---
  function createBlob(data: Float32Array): { data: string, mimeType: string } {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        int16[i] = data[i] * 32768;
    }
    const bytes = new Uint8Array(int16.buffer);
    return {
        data: encode(bytes),
        mimeType: 'audio/pcm;rate=16000'
    };
  }

  function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
  }


  if (!isActive) {
      return (
          <button 
            onClick={connect}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 pl-4 pr-2 py-2 bg-slate-900 text-white rounded-full shadow-2xl hover:scale-105 transition-all group"
          >
             <span className="font-medium text-sm">Hey Kundan</span>
             <div className="bg-indigo-500 p-3 rounded-full group-hover:bg-indigo-400 transition-colors">
                 <Mic className="w-5 h-5" />
             </div>
          </button>
      );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-slate-900 text-white p-2 pl-5 rounded-full shadow-2xl animate-in slide-in-from-bottom-5 duration-300 border border-slate-700">
       <div className="flex flex-col">
           <span className="text-sm font-bold flex items-center gap-2">
               Kundan 
               <span className="text-indigo-400 text-[10px] uppercase tracking-wider font-mono">Live</span>
           </span>
           <span className="text-xs text-slate-400 w-24 truncate">
               {status === 'speaking' ? 'Speaking...' : status === 'listening' ? 'Listening...' : 'Connecting...'}
           </span>
       </div>

       {/* Visualizer */}
       <div className="flex items-center gap-1 h-8">
           {[1,2,3,4].map(i => (
               <div 
                  key={i} 
                  className={`w-1 bg-indigo-500 rounded-full transition-all duration-150 ${
                      status === 'speaking' 
                      ? 'animate-pulse h-full' 
                      : (status === 'listening' ? 'h-3 animate-bounce' : 'h-1')
                  }`}
                  style={{ animationDelay: `${i * 0.1}s` }}
               />
           ))}
       </div>

       <button 
         onClick={disconnect}
         className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 text-red-400 transition-colors"
       >
           <X className="w-5 h-5" />
       </button>
    </div>
  );
};

export default VoiceAssistant;