import React from 'react';
import { motion } from 'motion/react';
import { Brain, Rocket, Users, Shield, Zap, Globe } from 'lucide-react';

const features = [
  {
    title: "AI Personalization",
    description: "Shishimanu adapts to your learning style, pace, and interests in real-time.",
    icon: Brain,
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "Accelerated Growth",
    description: "Master complex subjects 3x faster with AI-optimized learning paths.",
    icon: Rocket,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Global Community",
    description: "Connect with learners worldwide in our Discord-inspired ecosystem.",
    icon: Users,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Verified Mastery",
    description: "Blockchain-backed certifications for every skill you acquire.",
    icon: Shield,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Real-time Feedback",
    description: "Instant AI analysis of your progress with actionable insights.",
    icon: Zap,
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Infinite Resources",
    description: "Access a universe of knowledge curated by our AI architect.",
    icon: Globe,
    color: "from-cyan-500 to-blue-500"
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Architected for <span className="text-indigo-400">Excellence</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-indigo-100/50 max-w-2xl mx-auto"
          >
            Our platform combines cutting-edge AI with human-centric design to create the ultimate learning experience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-indigo-100/60 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Decorative Glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
