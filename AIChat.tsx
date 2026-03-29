import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

type Message = {
  role: 'assistant' | 'user';
  content: string;
};

export const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I'm Shishimanu, your AI learning architect. How can I help you design your learning universe today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const apiKey = (globalThis as { process?: { env?: { GEMINI_API_KEY?: string } } }).process?.env?.GEMINI_API_KEY;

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

  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 rounded-3xl bg-indigo-600 mx-auto mb-6 flex items-center justify-center shadow-[0_0_40px_rgba(79,70,229,0.4)]"
          >
            <BrandLogo
              className="w-20 h-20 rounded-3xl overflow-hidden bg-indigo-600 border border-white/10 flex items-center justify-center"
              imageClassName="w-full h-full object-contain p-2"
              fallbackClassName="w-full h-full rounded-3xl bg-indigo-600 flex items-center justify-center"
              labelClassName="text-white text-lg font-bold"
            />
          </motion.div>
          <h2 className="text-4xl font-bold text-white mb-4">Chat with <span className="text-indigo-400">Shishimanu</span></h2>
          <p className="text-indigo-100/50">Experience the power of personalized AI assistance in real-time.</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-xl flex flex-col h-[600px] shadow-2xl">
          {/* Header */}
          <div className="px-8 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <BrandLogo
                  className="w-10 h-10 rounded-full overflow-hidden bg-indigo-600 border border-white/10 flex items-center justify-center"
                  imageClassName="w-full h-full object-contain p-1"
                  fallbackClassName="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center"
                  labelClassName="text-white text-[10px] font-bold"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#050505]" />
              </div>
              <div>
                <h3 className="text-white font-bold">Shishimanu</h3>
                <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Online</p>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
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
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'assistant' ? 'bg-indigo-600' : 'bg-white/10'
                  }`}>
                    {msg.role === 'assistant' ? (
                      <BrandLogo
                        className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center"
                        imageClassName="w-full h-full object-contain p-0.5"
                        fallbackClassName="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center"
                        labelClassName="text-white text-[9px] font-bold"
                      />
                    ) : <User className="w-4 h-4 text-white" />}
                  </div>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'assistant' 
                      ? 'bg-white/5 border border-white/10 text-indigo-100/80' 
                      : 'bg-indigo-600 text-white'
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
                    className="w-8 h-8 rounded-full overflow-hidden bg-indigo-600 flex items-center justify-center shrink-0"
                    imageClassName="w-full h-full object-contain p-0.5"
                    fallbackClassName="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center"
                    labelClassName="text-white text-[9px] font-bold"
                  />
                  <div className="max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed bg-white/5 border border-white/10 text-indigo-100/80">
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
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                placeholder="Ask Shishimanu anything..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-indigo-100/20 outline-none focus:border-indigo-500/50 transition-all"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-500 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
