import React, { useEffect, useMemo, useState } from 'react';
import { Hero } from './Hero';
import { Features } from './FeaturesSection';
import { Courses } from './CoursesSection';
import { AIChat } from './AIChat';
import { BrandLogo } from './BrandLogo';
import { Community } from './Community';
import { motion, useScroll, useSpring } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Shishimanu } from './ShishimanuOrb';

type RouteKey = '/' | '/features' | '/courses' | '/shishimanu' | '/community';

type PageConfig = {
  path: RouteKey;
  label: string;
  badge: string;
  title: React.ReactNode;
  description: string;
  component: React.ReactNode;
  hideIntro?: boolean;
};

const productPages: PageConfig[] = [
  {
    path: '/features',
    label: 'Features',
    badge: 'Platform Intelligence',
    title: <>A complete map of the systems that power Edu-Architect.</>,
    description:
      'Explore the core capabilities behind Shishimanu, adaptive learning flows, instant mastery feedback, and the global collaboration layer.',
    component: <FeaturesPage />
  },
  {
    path: '/courses',
    label: 'Courses',
    badge: 'Curated Pathways',
    title: <>High-end learning tracks designed for depth, speed, and mastery.</>,
    description:
      'Browse the premium course catalog and see how Edu-Architect packages advanced topics into guided, AI-optimized learning journeys.',
    component: <CoursesPage />
  },
  {
    path: '/community',
    label: 'Community',
    badge: 'Collaborative Ecosystem',
    title: <>A dedicated space where learners connect, discuss, and grow together.</>,
    description:
      'Edu-Architect community spaces bring shared study, topic-based discussion, and guided collaboration into one focused environment.',
    component: <CommunityPage />
  },
  {
    path: '/shishimanu',
    label: 'Shishimanu',
    badge: 'AI Learning Architect',
    title: <>Meet the intelligence designing every learning universe inside the platform.</>,
    description:
      'Shishimanu combines adaptive planning, personalized guidance, and live learning support to turn the platform into an active mentor instead of a static tool.',
    component: <ShishimanuPage />
  }
];

const platformLinks = [
  { label: 'Features', path: '/features' },
  { label: 'Dashboard', path: '/' },
  { label: 'Community', path: '/community' },
  { label: 'Courses', path: '/courses' },
  { label: 'Shishimanu', path: '/shishimanu' },
  { label: 'AI Assistant', path: '/shishimanu' }
];
function normalizePathname(pathname: string): RouteKey {
  if (
    pathname === '/features' ||
    pathname === '/courses' ||
    pathname === '/shishimanu' ||
    pathname === '/community'
  ) {
    return pathname;
  }

  return '/';
}

function Footer({ navigate }: { navigate: (path: string) => void }) {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <button
              className="flex items-center gap-2 text-white font-bold text-2xl tracking-tighter mb-6 text-left cursor-pointer"
              onClick={() => navigate('/')}
            >
              <BrandLogo
                className="w-10 h-10 rounded-xl overflow-hidden bg-indigo-600/10 border border-white/10 flex items-center justify-center shrink-0"
                imageClassName="w-full h-full object-contain p-1"
                fallbackClassName="w-full h-full rounded-xl bg-indigo-600 flex items-center justify-center"
                labelClassName="text-white text-xs font-bold"
              />
              Edu-Architect
            </button>
            <p className="text-indigo-100/40 max-w-sm leading-relaxed mb-8">
              The world&apos;s first AI-architected educational platform.
              Designing learning universes for the next generation of innovators.
            </p>
            <div className="flex items-center gap-4">
              <Github className="w-5 h-5 text-indigo-100/40 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-indigo-100/40 hover:text-white cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-indigo-100/40 hover:text-white cursor-pointer transition-colors" />
              <Mail className="w-5 h-5 text-indigo-100/40 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-indigo-100/40">
              {platformLinks.map((item) => {
                return (
                  <li key={item.label}>
                    <button
                      className="hover:text-white cursor-pointer transition-colors text-left"
                      onClick={() => navigate(item.path)}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-indigo-100/40">
              <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-indigo-100/20">© 2026 Edu-Architect. All rights reserved.</p>
          <p className="text-xs text-indigo-100/20 flex items-center gap-1">
            Made with <span className="text-indigo-500">♥</span> by Shishimanu AI
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingAIButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="fixed bottom-5 right-5 z-[90] flex items-center gap-3 overflow-hidden rounded-full border border-yellow-200/18 bg-black/65 px-3 py-3 text-left shadow-[0_18px_50px_rgba(234,179,8,0.2)] backdrop-blur-xl transition-colors hover:bg-black/80 sm:bottom-6 sm:right-6 sm:px-4"
    >
      <div className="pointer-events-none absolute inset-0">
        <motion.span
          animate={{ opacity: [0.15, 0.7, 0.2], scale: [0.9, 1.2, 0.95] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-5 top-3 h-1.5 w-1.5 rounded-full bg-yellow-200 shadow-[0_0_12px_rgba(253,224,71,0.9)]"
        />
        <motion.span
          animate={{ opacity: [0.1, 0.8, 0.15], scale: [0.85, 1.15, 0.9] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
          className="absolute bottom-4 right-18 h-1 w-1 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
        />
        <motion.span
          animate={{ opacity: [0.2, 0.65, 0.18], scale: [0.8, 1.25, 0.92] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute left-16 top-4 h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.9)]"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-yellow-500/30 blur-md" />
        <BrandLogo
          className="relative z-10 h-12 w-12 overflow-hidden rounded-full border border-white/15 bg-white/10 flex items-center justify-center shrink-0"
          imageClassName="h-full w-full object-contain p-1"
          fallbackClassName="h-full w-full rounded-full bg-yellow-500 flex items-center justify-center"
          labelClassName="text-white text-xs font-bold"
        />
      </div>
      <div className="hidden sm:block pr-1">
        <p className="text-sm font-semibold text-white leading-none">Shishimanu AI</p>
        <p className="mt-1 text-xs text-amber-100/65 leading-none">Ask your learning guide</p>
      </div>
    </motion.button>
  );
}

function DeveloperButton() {
  return (
    <motion.a
      href="https://kavya-resume-asmgunflk-kavya-jaiswals-projects.vercel.app/"
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.45, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="fixed bottom-5 left-5 z-[90] rounded-full border border-yellow-200/20 bg-black/65 px-5 py-3 text-sm font-semibold text-amber-50 shadow-[0_18px_50px_rgba(234,179,8,0.16)] backdrop-blur-xl transition-colors hover:bg-black/80 sm:bottom-6 sm:left-6"
    >
      About Developer
    </motion.a>
  );
}

function CoursesPage() {
  return (
    <Courses />
  );
}

function FeaturesPage() {
  return (
    <section className="relative overflow-hidden bg-[#050505] pt-8 pb-24">
      <div className="absolute inset-0 opacity-45">
        <div className="absolute left-20 top-12 h-72 w-72 rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-10 h-72 w-72 rounded-full bg-purple-600/15 blur-[120px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 backdrop-blur-md">
              <span className="text-xs font-medium uppercase tracking-wider text-indigo-200">
                Standalone Features Page
              </span>
            </div>
            <h1 className="mt-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
              Explore platform capabilities without homepage scrolling.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-indigo-100/65">
              Every core Edu-Architect feature now lives on its own dedicated page, so visitors can focus on product
              value, AI systems, and platform strengths in one clean place.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60">Highlights</p>
            <div className="mt-5 space-y-4 text-sm text-indigo-100/70">
              <p>AI personalization and adaptive learning support.</p>
              <p>Real-time feedback, mastery tracking, and guided progression.</p>
              <p>A cleaner experience that opens only when users choose `Features`.</p>
            </div>
          </div>
        </div>
      </div>
      <Features />
    </section>
  );
}

function CommunityPage() {
  return (
    <section className="relative overflow-hidden bg-[#050505] pt-8 pb-24">
      <div className="absolute inset-0 opacity-45">
        <div className="absolute right-16 top-10 h-72 w-72 rounded-full bg-emerald-500/18 blur-[120px]" />
        <div className="absolute bottom-6 left-16 h-72 w-72 rounded-full bg-indigo-500/14 blur-[120px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 backdrop-blur-md">
              <span className="text-xs font-medium uppercase tracking-wider text-emerald-200">
                Standalone Community Page
              </span>
            </div>
            <h1 className="mt-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
              Enter a dedicated learning community designed for collaboration.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-indigo-100/65">
              Instead of being buried in the homepage scroll, the community now has its own destination for learner
              rooms, live discussion, peer support, and shared study energy.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-200/60">Inside The Space</p>
            <div className="mt-5 space-y-4 text-sm text-indigo-100/70">
              <p>Topic channels for focused subject discussion.</p>
              <p>Voice rooms for guided live study sessions.</p>
              <p>A dedicated page experience when users choose `Community`.</p>
            </div>
          </div>
        </div>
      </div>
      <Community />
    </section>
  );
}

function ShishimanuPage() {
  const mouse = React.useRef<[number, number]>([0, 0]);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current = [
        (event.clientX / window.innerWidth) * 2 - 1,
        -(event.clientY / window.innerHeight) * 2 + 1
      ];
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="bg-[#050505] relative overflow-hidden pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
              <BrandLogo
                className="w-7 h-7 rounded-full overflow-hidden bg-indigo-600/10 border border-white/10 flex items-center justify-center shrink-0"
                imageClassName="w-full h-full object-contain p-0.5"
                fallbackClassName="w-full h-full rounded-full bg-indigo-600 flex items-center justify-center"
                labelClassName="text-white text-[10px] font-bold"
              />
              <span className="text-xs font-medium text-indigo-200 tracking-wider uppercase">Sentient Guidance Layer</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
              Shishimanu is the adaptive intelligence behind every path, prompt, and breakthrough.
            </h2>
            <p className="text-lg text-indigo-100/60 leading-relaxed mb-8 max-w-2xl">
              It studies learner behavior, identifies friction, restructures explanations, and builds personalized next
              steps in real time. Instead of searching for what to do next, learners can ask and receive an
              architected path instantly.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-3">Learns You</p>
                <p className="text-white font-semibold">Adapts pacing, depth, and explanation style dynamically.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-3">Builds Paths</p>
                <p className="text-white font-semibold">Turns goals into sequenced study arcs and project plans.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-3">Guides Live</p>
                <p className="text-white font-semibold">Offers instant help during doubt, blockers, and revision.</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 h-[520px] shadow-[0_0_80px_rgba(79,70,229,0.18)]">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10" />
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <Shishimanu mouse={mouse} />
            </Canvas>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-4">Capability</p>
            <h3 className="text-2xl font-bold text-white mb-4">Goal Decomposition</h3>
            <p className="text-indigo-100/60 leading-relaxed">
              Give Shishimanu a target like “become job-ready in frontend development” and it breaks the outcome into
              milestones, modules, practice, and review loops.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-4">Capability</p>
            <h3 className="text-2xl font-bold text-white mb-4">Context-Aware Support</h3>
            <p className="text-indigo-100/60 leading-relaxed">
              It responds based on learner intent, current struggles, and progress patterns, so every answer feels
              like part of an ongoing mentorship loop.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <p className="text-[10px] uppercase tracking-[0.2em] text-indigo-200/60 mb-4">Capability</p>
            <h3 className="text-2xl font-bold text-white mb-4">Progressive Mastery</h3>
            <p className="text-indigo-100/60 leading-relaxed">
              Concepts, assessments, and projects are continuously rebalanced so learners move from exposure to
              confidence with less wasted effort.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LoginGate({ onContinue }: { onContinue: (email: string) => void }) {
  const [email, setEmail] = useState('kavya..demo..email..bot@gmail.com');
  const [passcode, setPasscode] = useState('1212');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPasscode = passcode.trim();
    if (!trimmedEmail || !trimmedPasscode) return;

    if (trimmedPasscode !== '1212') {
      setErrorMessage('Incorrect passcode.');
      return;
    }

    setErrorMessage('');
    onContinue(trimmedEmail);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 opacity-80">
        <div className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-amber-300/16 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[12%] h-80 w-80 rounded-full bg-yellow-500/18 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_38%),linear-gradient(180deg,rgba(5,5,5,0.6),rgba(5,5,5,0.95))]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/6 px-4 py-3 backdrop-blur-xl">
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/20 p-2 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
                <img
                  src="/login-logo.png"
                  alt="Edu-Architect logo"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-amber-100/65">Edu-Architect Access</p>
                <p className="mt-1 text-sm text-white/70">Secure entry to your AI-guided study dashboard.</p>
              </div>
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-tight text-white md:text-7xl">
              Enter your learning space.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300/78">
              Sign in to access personalized study paths, course navigation, and a focused learning environment built around steady progress.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.24em] text-amber-100/60">Structured Learning</p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/88">
                  Open guided pathways designed to help learners move chapter by chapter with clarity.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.24em] text-amber-100/60">AI Guidance</p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/88">
                  Enter a workspace where Shishimanu can support planning, next steps, and revision.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-md">
                <p className="text-[10px] uppercase tracking-[0.24em] text-amber-100/60">Focused Access</p>
                <p className="mt-3 text-sm font-medium leading-relaxed text-white/88">
                  Keep the experience intentional with a simple, secure sign-in before entering the platform.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-[2rem] border border-white/10 bg-white/7 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.42)] backdrop-blur-2xl sm:p-8"
          >
            <div className="rounded-[1.5rem] border border-amber-200/10 bg-[linear-gradient(180deg,rgba(255,248,220,0.08),rgba(255,255,255,0.03))] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.32em] text-amber-100/60">Login</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Continue with email</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300/72">
                Use your email and passcode to unlock the homepage, courses, and AI-guided study flow.
              </p>

              <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/12 bg-black/30 px-5 py-4 text-base text-white outline-none transition-all placeholder:text-slate-400/60 focus:border-amber-200/40 focus:bg-black/40 focus:ring-2 focus:ring-amber-200/20"
                    required
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Passcode</span>
                  <input
                    type="password"
                    value={passcode}
                    onChange={(event) => {
                      setPasscode(event.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    placeholder="Enter passcode"
                    className="w-full rounded-2xl border border-white/12 bg-black/30 px-5 py-4 text-base text-white outline-none transition-all placeholder:text-slate-400/60 focus:border-amber-200/40 focus:bg-black/40 focus:ring-2 focus:ring-amber-200/20"
                    required
                  />
                </label>

                {errorMessage ? (
                  <p className="rounded-2xl border border-rose-300/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-100/90">
                    {errorMessage}
                  </p>
                ) : (
                  <p className="text-sm text-slate-300/62">Enter your access passcode to continue.</p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-2xl border border-yellow-200/35 bg-gradient-to-r from-[#f6d463] via-[#eebc39] to-[#c88c11] px-5 py-4 text-base font-semibold text-[#2a1800] shadow-[0_18px_50px_rgba(234,179,8,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:border-yellow-100/50 hover:from-[#f9de7c] hover:via-[#f2c94f] hover:to-[#d99b1c] hover:shadow-[0_22px_65px_rgba(245,199,74,0.34)]"
                >
                  Enter Edu-Architect
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const [route, setRoute] = useState<RouteKey>(() => normalizePathname(window.location.pathname));
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const showStandaloneHeader = true;
  const showFooter = route !== '/courses';
  const lockPageScroll = route === '/' || route === '/courses';
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!pendingSection) return;

    const scrollToSection = () => {
      const element = document.getElementById(pendingSection);
      if (!element) return;

      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingSection(null);
    };

    const frame = window.requestAnimationFrame(scrollToSection);
    return () => window.cancelAnimationFrame(frame);
  }, [pendingSection, route]);

  const activePage = useMemo(
    () => productPages.find((page) => page.path === route),
    [route]
  );

  const navigate = (path: string) => {
    const nextPath = normalizePathname(path);
    if (nextPath === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.pushState({}, '', nextPath);
    setRoute(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openShishimanu = () => {
    navigate('/shishimanu');
  };

  const handleContinueFromLogin = (_email: string) => {
    setIsAuthenticated(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#050505] font-sans selection:bg-amber-200/30 selection:text-amber-50">
        <LoginGate onContinue={handleContinueFromLogin} />
      </div>
    );
  }

  return (
    <div className={`bg-[#050505] min-h-screen font-sans selection:bg-indigo-500/30 selection:text-indigo-200 ${lockPageScroll ? 'overflow-hidden' : ''}`}>
      {/* Navigation */}
      {showStandaloneHeader ? (
        <nav className="fixed top-0 w-full z-50 px-6 py-4 flex items-center backdrop-blur-md bg-black/20 border-b border-white/5">
          <button
            className="flex items-center gap-2 text-white font-bold text-xl tracking-tighter cursor-pointer"
            onClick={() => navigate('/')}
          >
            <BrandLogo
              className="w-8 h-8 rounded-lg overflow-hidden bg-indigo-600/10 border border-white/10 flex items-center justify-center shrink-0"
              imageClassName="w-full h-full object-contain p-1"
              fallbackClassName="w-full h-full rounded-lg bg-indigo-600 flex items-center justify-center"
              labelClassName="text-white text-[10px] font-bold"
            />
            Edu-Architect
          </button>
        </nav>
      ) : null}

      {activePage ? (
        <>
          <main className={route === '/courses' ? 'pt-24 h-screen overflow-hidden' : showStandaloneHeader ? 'pt-32' : ''}>
            {activePage.component}
          </main>
          {showFooter ? <Footer navigate={navigate} /> : null}
        </>
      ) : (
        <>
          <main className="h-screen overflow-hidden">
            <Hero onNavigate={navigate} />
          </main>
        </>
      )}
      {!activePage ? <DeveloperButton /> : null}
      {!activePage || route === '/courses' ? <FloatingAIButton onClick={openShishimanu} /> : null}
    </div>
  );
}
