import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Send, User, Sparkles, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

type Message = {
  role: 'assistant' | 'user';
  content: string;
};

type AIChatProps = {
  embedded?: boolean;
  autoFocusInput?: boolean;
  onClose?: () => void;
};

export const AIChat = ({ embedded = false, autoFocusInput = false, onClose }: AIChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm Shishimanu, your AI learning architect. How can I help you design your learning universe today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const apiKey = (globalThis as { process?: { env?: { GEMINI_API_KEY?: string } } }).process?.env?.GEMINI_API_KEY;

  useEffect(() => {
    if (!autoFocusInput) return;

    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [autoFocusInput]);

  const handleSend = async () => {
    const prompt = input.trim();
    if (!prompt || isLoading) return;

    const nextMessages: Message[] = [...messages, { role: 'user', content: prompt }];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I’m ready to help, but the Gemini API key is missing. Add GEMINI_API_KEY in your .env.local file to enable live Shishimanu responses."
        }
      ]);
      setIsLoading(false);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const history = nextMessages.map((message) => ({
        role: message.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: message.content }]
      }));

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: history,
        config: {
          systemInstruction:
            'You are Shishimanu, a futuristic AI learning architect inside the Edu-Architect platform. Be concise, supportive, and practical. Suggest learning paths, study tactics, project ideas, and next steps.'
        }
      });

      const reply =
        response.text?.trim() ||
        "I’ve analyzed your request and I’m ready to help shape your next learning step. Ask me for a roadmap, study plan, or project sequence.";

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `I ran into a connection issue while contacting Gemini: ${message}`
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const chatCard = (
    <>
      {!embedded ? (
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-500 shadow-[0_0_40px_rgba(234,179,8,0.3)]"
          >
            <BrandLogo
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-yellow-500"
              imageClassName="w-full h-full object-contain p-2"
              fallbackClassName="flex h-full w-full items-center justify-center rounded-3xl bg-yellow-500"
              labelClassName="text-white text-lg font-bold"
            />
          </motion.div>
          <h2 className="mb-4 text-4xl font-bold text-white">Chat with <span className="text-yellow-300">Shishimanu</span></h2>
          <p className="text-amber-50/55">Experience the power of personalized AI assistance in real-time.</p>
        </div>
      ) : null}

      <div className={`bg-white/5 border border-white/10 overflow-hidden backdrop-blur-xl flex flex-col shadow-2xl ${embedded ? 'h-[75vh] max-h-[760px] rounded-[2rem]' : 'h-[600px] rounded-[2.5rem]'}`}>
          {/* Header */}
          <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <BrandLogo
                  className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-yellow-500"
                  imageClassName="w-full h-full object-contain p-1"
                  fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                  labelClassName="text-white text-[10px] font-bold"
                />
                <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#050505] bg-yellow-300" />
              </div>
              <div>
                <h3 className="text-white font-bold">Shishimanu</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-300">Online</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 animate-pulse text-yellow-300" />
              {embedded && onClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close chat"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-8 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === 'assistant' ? 'bg-yellow-500' : 'bg-white/10'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <BrandLogo
                        className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center"
                        imageClassName="w-full h-full object-contain p-0.5"
                        fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                        labelClassName="text-white text-[9px] font-bold"
                      />
                    ) : <User className="w-4 h-4 text-white" />}
                  </div>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant' 
                      ? 'bg-white/5 border border-white/10 text-amber-50/80' 
                      : 'bg-yellow-500 text-[#2a1800]'
                  }`}>
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="flex items-start gap-4"
                >
                  <BrandLogo
                    className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-yellow-500"
                    imageClassName="w-full h-full object-contain p-0.5"
                    fallbackClassName="flex h-full w-full items-center justify-center rounded-full bg-yellow-500"
                    labelClassName="text-white text-[9px] font-bold"
                  />
                  <div className="max-w-[80%] rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-amber-50/80">
                    Shishimanu is architecting your response...
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="p-6 bg-white/5 border-t border-white/10">
            <div className="relative">
              <input 
                ref={inputRef}
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask Shishimanu anything..."
                autoFocus={autoFocusInput}
                className="w-full rounded-2xl border border-yellow-200/16 bg-white/5 px-6 py-4 text-white outline-none transition-all placeholder:text-amber-50/25 focus:border-yellow-300/50"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl bg-yellow-500 text-[#2a1800] transition-all hover:bg-yellow-400"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
    </>
  );

  if (embedded) {
    return chatCard;
  }

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        {chatCard}
      </div>
    </section>
  );
};
