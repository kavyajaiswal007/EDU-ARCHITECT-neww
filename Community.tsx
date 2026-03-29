import React from 'react';
import { motion } from 'motion/react';
import { Hash, MessageSquare, Mic, UserPlus, Gift, Smile, PlusCircle, Settings } from 'lucide-react';

export const Community = () => {
  return (
    <section className="py-24 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-white mb-4"
          >
            Built for <span className="text-emerald-400">Community</span>
          </motion.h2>
          <p className="text-indigo-100/50">Collaborate, share, and grow together in our immersive ecosystem.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[600px] rounded-3xl border border-white/10 bg-[#313338] shadow-2xl overflow-hidden flex"
        >
          {/* Server Sidebar */}
          <div className="w-16 bg-[#1e1f22] flex flex-col items-center py-4 gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white font-bold">EA</div>
            <div className="w-8 h-[2px] bg-white/10 rounded-full" />
            <div className="w-12 h-12 rounded-full bg-[#313338] flex items-center justify-center text-emerald-500 hover:bg-emerald-500 hover:text-white transition-all cursor-pointer">
              <PlusCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Channel Sidebar */}
          <div className="w-60 bg-[#2b2d31] flex flex-col">
            <div className="p-4 shadow-sm border-b border-black/10 font-bold text-white flex justify-between items-center">
              Edu-Architect
              <Settings className="w-4 h-4 text-indigo-100/40" />
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-4">
              <div>
                <h4 className="text-[10px] font-bold text-indigo-100/30 uppercase tracking-widest px-2 mb-2">Text Channels</h4>
                <ul className="space-y-0.5">
                  <li className="flex items-center gap-2 px-2 py-1.5 rounded bg-white/5 text-white cursor-pointer">
                    <Hash className="w-4 h-4 text-indigo-100/40" /> general
                  </li>
                  <li className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 text-indigo-100/40 hover:text-indigo-100/80 cursor-pointer transition-colors">
                    <Hash className="w-4 h-4 text-indigo-100/40" /> quantum-physics
                  </li>
                  <li className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 text-indigo-100/40 hover:text-indigo-100/80 cursor-pointer transition-colors">
                    <Hash className="w-4 h-4 text-indigo-100/40" /> ai-ethics
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-indigo-100/30 uppercase tracking-widest px-2 mb-2">Voice Channels</h4>
                <ul className="space-y-0.5">
                  <li className="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-white/5 text-indigo-100/40 hover:text-indigo-100/80 cursor-pointer transition-colors">
                    <Mic className="w-4 h-4 text-indigo-100/40" /> Study Room 1
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 bg-[#313338] flex flex-col">
            <div className="p-4 shadow-sm border-b border-black/10 font-bold text-white flex items-center gap-2">
              <Hash className="w-5 h-5 text-indigo-100/40" /> general
            </div>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-indigo-500 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white">Alex Architect</span>
                    <span className="text-[10px] text-indigo-100/30">Today at 10:45 AM</span>
                  </div>
                  <p className="text-indigo-100/80">Has anyone checked out the new Quantum Entanglement module? Shishimanu's explanation was mind-blowing! 🚀</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500 shrink-0" />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white">Sarah Learner</span>
                    <span className="text-[10px] text-indigo-100/30">Today at 10:48 AM</span>
                  </div>
                  <p className="text-indigo-100/80">I just finished it! The 3D visualization really helped me grasp the concept of superposition. Truly next-level.</p>
                </div>
              </div>
            </div>
            {/* Input Area */}
            <div className="p-4 px-6">
              <div className="bg-[#383a40] rounded-lg px-4 py-3 flex items-center gap-4">
                <PlusCircle className="w-6 h-6 text-indigo-100/40 cursor-pointer hover:text-indigo-100/80" />
                <input 
                  type="text" 
                  placeholder="Message #general" 
                  className="bg-transparent border-none outline-none text-white w-full placeholder:text-indigo-100/20"
                />
                <div className="flex items-center gap-3 text-indigo-100/40">
                  <Gift className="w-5 h-5 cursor-pointer hover:text-indigo-100/80" />
                  <Smile className="w-5 h-5 cursor-pointer hover:text-indigo-100/80" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
