import React from 'react';
import { motion } from 'motion/react';
import { GitBranch, Terminal, Activity, Search, Bell, Settings } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const DashboardPreview = () => {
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
            Your Learning <span className="text-indigo-400">Command Center</span>
          </motion.h2>
          <p className="text-indigo-100/50">A structured, developer-friendly interface for maximum productivity.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border border-white/10 bg-[#0d1117] shadow-2xl overflow-hidden"
        >
          {/* Mock Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#161b22]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white font-semibold">
                <BrandLogo
                  className="w-5 h-5 rounded-md overflow-hidden bg-indigo-600/10 flex items-center justify-center shrink-0"
                  imageClassName="w-full h-full object-contain"
                  fallbackClassName="w-full h-full rounded-md bg-indigo-600 flex items-center justify-center"
                  labelClassName="text-white text-[8px] font-bold"
                />
                Edu-Architect
              </div>
              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-indigo-100/60 hover:text-white cursor-pointer transition-colors">Dashboard</span>
                <span className="text-sm text-indigo-100/60 hover:text-white cursor-pointer transition-colors">Courses</span>
                <span className="text-sm text-indigo-100/60 hover:text-white cursor-pointer transition-colors">Projects</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0d1117] border border-white/10 text-xs text-indigo-100/40">
                <Search className="w-3 h-3" />
                Search or jump to...
                <span className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5">/</span>
              </div>
              <Bell className="w-4 h-4 text-indigo-100/40" />
              <BrandLogo
                className="w-8 h-8 rounded-full overflow-hidden bg-indigo-600/10 border border-white/10 flex items-center justify-center"
                imageClassName="w-full h-full object-contain p-1"
                fallbackClassName="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center"
                labelClassName="text-white text-[10px] font-bold"
              />
            </div>
          </div>

          {/* Mock Content */}
          <div className="flex flex-col lg:flex-row min-h-[500px]">
            {/* Sidebar */}
            <div className="w-full lg:w-64 border-r border-white/10 p-6 space-y-8">
              <div>
                <h4 className="text-[10px] font-bold text-indigo-100/30 uppercase tracking-widest mb-4">Main Menu</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3 text-sm text-white bg-indigo-500/10 px-3 py-2 rounded-lg border border-indigo-500/20">
                    <Activity className="w-4 h-4 text-indigo-400" /> Overview
                  </li>
                  <li className="flex items-center gap-3 text-sm text-indigo-100/60 px-3 py-2 hover:bg-white/5 rounded-lg transition-colors">
                    <GitBranch className="w-4 h-4" /> Learning Path
                  </li>
                  <li className="flex items-center gap-3 text-sm text-indigo-100/60 px-3 py-2 hover:bg-white/5 rounded-lg transition-colors">
                    <Terminal className="w-4 h-4" /> Lab Environment
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] font-bold text-indigo-100/30 uppercase tracking-widest mb-4">Active Courses</h4>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-indigo-100/60">Quantum Physics</span>
                      <span className="text-indigo-400">65%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-indigo-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-indigo-100/60">AI Ethics</span>
                      <span className="text-indigo-400">22%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full w-[22%] bg-purple-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Grid */}
            <div className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl border border-white/10 bg-[#161b22]">
                <h3 className="text-lg font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2" />
                      <div>
                        <p className="text-sm text-white">Completed Module: "Entanglement"</p>
                        <p className="text-xs text-indigo-100/40">2 hours ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 rounded-2xl border border-white/10 bg-[#161b22]">
                <h3 className="text-lg font-bold text-white mb-4">Upcoming Deadlines</h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                    <p className="text-sm font-semibold text-indigo-300">Final Project Submission</p>
                    <p className="text-xs text-indigo-100/40">Tomorrow at 11:59 PM</p>
                  </div>
                  <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
                    <p className="text-sm font-semibold text-purple-300">AI Ethics Quiz</p>
                    <p className="text-xs text-indigo-100/40">In 3 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
