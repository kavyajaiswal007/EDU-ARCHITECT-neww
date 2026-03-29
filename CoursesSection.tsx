import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Atom, BookOpen, ChevronRight, CircleAlert, Clock3, GraduationCap, Route, Sigma, Sparkles, Target } from 'lucide-react';

type Chapter = {
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  duration: string;
  weightage: string;
  description: string;
  roadmap: string[];
  topics: string[];
  formulas: string[];
  commonMistakes: string[];
  importance: string;
};

type SubjectFlow = {
  grade: string;
  subject: string;
  icon: typeof Atom;
  accent: string;
  chapters: Chapter[];
};

const courseFlow: SubjectFlow[] = [
  {
    grade: '11',
    subject: 'Physics',
    icon: Atom,
    accent: 'from-indigo-500 to-purple-500',
    chapters: [
      {
        title: 'Physics & Measurement',
        difficulty: 'Easy',
        duration: '5 Learning Blocks',
        weightage: '5-7% JEE weightage',
        description:
          'Physics & Measurement is the gateway chapter of JEE Physics. It builds the language of units, dimensions, significant figures, and error analysis that supports every chapter that follows.',
        roadmap: [
          'Physical Quantities & SI Units',
          'Dimensional Analysis',
          'Significant Figures',
          'Errors in Measurement',
          'Instruments: Vernier Caliper & Screw Gauge'
        ],
        topics: [
          'Fundamental & Derived Quantities',
          'Dimensions of Physical Quantities',
          'Principle of Homogeneity',
          'Absolute, Relative & Percentage Error',
          'Propagation of Errors',
          'Least Count of Instruments'
        ],
        formulas: [
          '% Error = (ΔA/A) × 100',
          'If Z = A×B, then ΔZ/Z = ΔA/A + ΔB/B',
          'Least count = MSD − VSD'
        ],
        commonMistakes: [
          'Forgetting to square or cube dimensions in area and volume',
          'Adding quantities with different dimensions',
          'Confusing precision with accuracy'
        ],
        importance:
          'Always appears in JEE Main and is one of the cleanest scoring chapters if the measurement rules are drilled properly.'
      },
      {
        title: 'Vectors',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: 'Core mechanics tool',
        description:
          'Vectors are the mathematical backbone of physics. They power force analysis, velocity decomposition, torque, fields, and almost every multi-dimensional problem in the syllabus.',
        roadmap: [
          'Scalars vs Vectors',
          'Vector Addition Laws',
          'Resolution into Components',
          'Dot Product',
          'Cross Product'
        ],
        topics: [
          'Unit Vectors i, j, k',
          'Component Method of Addition',
          'Scalar Product & Properties',
          'Vector Product & Right-Hand Rule',
          'Position & Displacement Vectors'
        ],
        formulas: [
          'A·B = AB cosθ',
          '|A×B| = AB sinθ',
          'R² = A² + B² + 2AB cosθ',
          '|A| = √(Ax² + Ay² + Az²)'
        ],
        commonMistakes: [
          'Using magnitude addition instead of vector addition',
          'Confusing dot product output with cross product output',
          'Ignoring direction in component resolution'
        ],
        importance:
          'This is a system chapter. Once vectors are strong, mechanics and electromagnetism become far more manageable.'
      },
      {
        title: 'Motion in One Dimension',
        difficulty: 'Easy',
        duration: '5 Learning Blocks',
        weightage: '1-2 direct questions',
        description:
          'Motion in One Dimension introduces displacement, velocity, acceleration, free fall, and graph-based interpretation using the three standard equations of motion.',
        roadmap: [
          'Distance vs Displacement',
          'Speed vs Velocity',
          'Uniform & Non-uniform Acceleration',
          'Equations of Motion',
          's-t, v-t, a-t Graphs'
        ],
        topics: [
          'Average & Instantaneous Velocity',
          'Uniform Acceleration Equations',
          'Free Fall',
          'Relative Motion in 1D',
          'Reaction Time'
        ],
        formulas: [
          'v = u + at',
          's = ut + 1/2 at²',
          'v² = u² + 2as',
          'g = 9.8 m/s²'
        ],
        commonMistakes: [
          'Breaking sign convention between steps',
          'Confusing distance and displacement in free-fall problems',
          'Misreading slope and area from motion graphs'
        ],
        importance:
          'One of the highest ROI foundations in mechanics. Strong graphs and sign convention here save marks across later chapters.'
      },
      {
        title: 'Motion in Two Dimensions',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: '2-3 JEE questions',
        description:
          'This chapter extends kinematics into a plane, focusing on projectile motion, relative motion in 2D, and uniform circular motion using component-wise analysis.',
        roadmap: [
          '2D Kinematics Basics',
          'Projectile Motion',
          'Horizontal Projectile',
          'Uniform Circular Motion',
          'Relative Velocity in 2D'
        ],
        topics: [
          'Time of Flight, Range, Maximum Height',
          'Equation of Trajectory',
          'Centripetal Acceleration',
          'Banking of Roads',
          'River-Boat and Rain-Man Problems'
        ],
        formulas: [
          'R = u²sin2θ/g',
          'H = u²sin²θ/2g',
          'T = 2u sinθ/g',
          'a_c = v²/r = ω²r'
        ],
        commonMistakes: [
          'Not resolving initial velocity into x and y components',
          'Using the same equation across both axes',
          'Forgetting centripetal acceleration is always toward the center'
        ],
        importance:
          'Projectile motion is tested heavily every year and becomes much easier once the x-y independence idea is internalized.'
      },
      {
        title: 'Laws of Motion',
        difficulty: 'Hard',
        duration: '6 Learning Blocks',
        weightage: '15-20% mechanics influence',
        description:
          'Newton’s Laws of Motion sit at the core of classical mechanics. This is where free body diagrams, friction, pulleys, connected systems, and pseudo-force handling become essential.',
        roadmap: [
          'Newton’s Three Laws',
          'Free Body Diagram Technique',
          'Static & Kinetic Friction',
          'Connected Bodies & Pulleys',
          'Pseudo Force'
        ],
        topics: [
          'Inertia and Mass',
          'Normal Reaction and Tension',
          'Static & Kinetic Friction',
          'Angle of Friction',
          'Atwood Machine',
          'Wedge Problems'
        ],
        formulas: [
          'F = ma',
          'Impulse J = Δp',
          'f_s ≤ μ_s N',
          'f_k = μ_k N'
        ],
        commonMistakes: [
          'Drawing incomplete free body diagrams',
          'Assigning the wrong friction direction',
          'Using pseudo force in the wrong frame'
        ],
        importance:
          'Mastering FBDs here is one of the single biggest unlocks for JEE mechanics.'
      }
    ]
  }
];

const gradeCards = [
  { grade: '11', label: 'Foundation Flow', status: 'Active' },
  { grade: '12', label: 'Advanced Flow', status: 'Coming Soon' }
];

const subjectOptions = [
  { subject: 'Physics', status: 'Active' },
  { subject: 'Chemistry', status: 'Coming Soon' },
  { subject: 'Mathematics', status: 'Coming Soon' }
];

export const Courses = () => {
  const [activeGrade, setActiveGrade] = useState('11');
  const [activeSubject, setActiveSubject] = useState('Physics');
  const [isPlannerCollapsed, setIsPlannerCollapsed] = useState(false);
  const subject = useMemo(
    () => courseFlow.find((item) => item.grade === activeGrade && item.subject === activeSubject) ?? courseFlow[0],
    [activeGrade, activeSubject]
  );
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const chapter = subject.chapters[activeChapterIndex] ?? subject.chapters[0];
  const SubjectIcon = subject.icon;

  return (
    <section className="relative h-full overflow-hidden bg-[#050505] py-6">
      <div className="flex h-full max-w-7xl mx-auto flex-col px-4 sm:px-6 lg:px-8">
        <div className={`grid flex-1 min-h-0 gap-6 overflow-hidden ${isPlannerCollapsed ? 'xl:grid-cols-[1fr]' : 'xl:grid-cols-[0.95fr_1.35fr]'}`}>
          {!isPlannerCollapsed ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="min-h-0 overflow-y-auto rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-5 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setIsPlannerCollapsed(true)}
                  aria-label="Collapse planner"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-indigo-500/25 bg-indigo-500/10 text-indigo-100 transition-all hover:border-indigo-400/40 hover:bg-indigo-500/18 hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    {gradeCards.map((gradeCard) => {
                      const isActive = gradeCard.grade === activeGrade;
                      const isDisabled = gradeCard.status !== 'Active';

                      return (
                        <label
                          key={gradeCard.grade}
                          className={`rounded-2xl border px-4 py-4 transition-all ${
                            isActive ? 'border-indigo-500/40 bg-indigo-500/10' : 'border-white/10 bg-white/5'
                          } ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/10'}`}
                        >
                          <input
                            type="radio"
                            name="class-flow"
                            value={gradeCard.grade}
                            checked={isActive}
                            disabled={isDisabled}
                            onChange={() => {
                              setActiveGrade(gradeCard.grade);
                              setActiveSubject('Physics');
                              setActiveChapterIndex(0);
                            }}
                            className="sr-only"
                          />
                          <div className="flex items-start gap-3">
                            <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center ${
                              isActive ? 'border-indigo-400' : 'border-white/20'
                            }`}>
                              <div className={`w-2.5 h-2.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-transparent'}`} />
                            </div>
                            <div>
                              <p className="text-white font-semibold">Class {gradeCard.grade}</p>
                              <p className="text-xs text-indigo-100/45 mt-1">{gradeCard.label}</p>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-2 gap-3">
                    {subjectOptions.map((option) => {
                      const isActive = option.subject === activeSubject;
                      const isDisabled = option.status !== 'Active';

                      return (
                        <label
                          key={option.subject}
                          className={`rounded-2xl border px-4 py-4 transition-all ${
                            isActive ? 'border-indigo-500/40 bg-indigo-500/10' : 'border-white/10 bg-white/5'
                          } ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:bg-white/10'}`}
                        >
                          <input
                            type="radio"
                            name="subject-track"
                            value={option.subject}
                            checked={isActive}
                            disabled={isDisabled}
                            onChange={() => {
                              setActiveSubject(option.subject);
                              setActiveChapterIndex(0);
                            }}
                            className="sr-only"
                          />
                          <div className="flex items-start gap-3">
                            <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center ${
                              isActive ? 'border-indigo-400' : 'border-white/20'
                            }`}>
                              <div className={`w-2.5 h-2.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-transparent'}`} />
                            </div>
                            <div>
                              <p className="text-white font-semibold">{option.subject}</p>
                              <p className="text-xs text-indigo-100/45 mt-1">
                                {option.status === 'Active' ? `Active syllabus flow for Class ${subject.grade}` : option.status}
                              </p>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {subject.chapters.map((item, index) => {
                  const isActive = index === activeChapterIndex;
                  return (
                    <label
                      key={item.title}
                      className={`group w-full rounded-2xl border p-4 text-left transition-all ${
                        isActive
                          ? 'border-indigo-500/40 bg-indigo-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="chapter-sequence"
                          checked={isActive}
                          onChange={() => setActiveChapterIndex(index)}
                          className="sr-only"
                        />
                        <div className={`mt-1 w-5 h-5 rounded-full border flex items-center justify-center ${
                          isActive ? 'border-indigo-400' : 'border-white/20'
                        }`}>
                          <div className={`w-2.5 h-2.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-transparent'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="text-white font-semibold transition-colors">
                                {item.title}
                              </p>
                              <p className="text-xs text-indigo-100/45 mt-1">{item.duration}</p>
                            </div>
                            <span className={`text-[11px] uppercase tracking-[0.18em] ${isActive ? 'text-indigo-300' : 'text-indigo-100/30'}`}>
                              {index + 1}
                            </span>
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </motion.div>
          ) : null}

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="min-h-0 overflow-y-auto rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            {isPlannerCollapsed ? (
              <button
                type="button"
                onClick={() => setIsPlannerCollapsed(false)}
                aria-label="Open planner"
                className="fixed left-5 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-indigo-500/25 bg-black/70 text-indigo-100 shadow-[0_12px_30px_rgba(79,70,229,0.24)] backdrop-blur-xl transition-all hover:border-indigo-400/40 hover:bg-black/85 hover:text-white"
              >
                <ChevronRight className="h-5 w-5 rotate-180" />
              </button>
            ) : null}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 backdrop-blur-md mb-4">
                  <Sparkles className="w-4 h-4 text-indigo-300" />
                  <span className="text-xs font-medium text-indigo-200 tracking-wider uppercase">{subject.subject} Flow</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">{chapter.title}</h3>
                <p className="text-sm md:text-base text-indigo-100/60 leading-relaxed max-w-3xl">{chapter.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-indigo-200/50 mb-1">Difficulty</p>
                  <p className="text-white font-semibold">{chapter.difficulty}</p>
                </div>
                <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-indigo-200/50 mb-1">Duration</p>
                  <p className="text-white font-semibold">{chapter.duration}</p>
                </div>
                <div className="px-4 py-3 rounded-2xl border border-white/10 bg-white/5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-indigo-200/50 mb-1">Importance</p>
                  <p className="text-white font-semibold">{chapter.weightage}</p>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-5 mb-5">
              <div className="rounded-[1.75rem] border border-white/10 bg-[#0b0b0f] p-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
                    <Route className="w-5 h-5 text-indigo-300" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-indigo-200/50">Roadmap</p>
                    <h4 className="text-xl font-bold text-white">Chapter Flow</h4>
                  </div>
                </div>

                <div className="space-y-4">
                  {chapter.roadmap.map((step, index) => (
                    <div key={step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        {index !== chapter.roadmap.length - 1 ? (
                          <div className="w-px flex-1 min-h-6 bg-gradient-to-b from-indigo-500/50 to-transparent mt-2" />
                        ) : null}
                      </div>
                      <div className="pt-1">
                        <p className="text-white font-medium">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-[#0b0b0f] p-5">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
                    <Clock3 className="w-5 h-5 text-yellow-300" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-indigo-200/50">Exam Lens</p>
                    <h4 className="text-xl font-bold text-white">Why It Matters</h4>
                  </div>
                </div>

                <p className="text-indigo-100/60 leading-relaxed">{chapter.importance}</p>

                <div className="mt-6 p-4 rounded-2xl border border-indigo-500/20 bg-indigo-500/5">
                  <div className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-indigo-300 mt-0.5" />
                    <div>
                      <p className="text-white font-semibold mb-1">Recommended Flow</p>
                      <p className="text-sm text-indigo-100/55">
                        Finish the roadmap in order, then drill formulas, then solve graph and application questions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 mb-5">
                  <BookOpen className="w-5 h-5 text-indigo-300" />
                  <h4 className="text-lg font-bold text-white">Core Topics</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {chapter.topics.map((topic) => (
                    <span key={topic} className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-indigo-100/70">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 mb-5">
                  <Sigma className="w-5 h-5 text-emerald-300" />
                  <h4 className="text-lg font-bold text-white">Key Formulas</h4>
                </div>
                <div className="space-y-3">
                  {chapter.formulas.map((formula) => (
                    <div key={formula} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-indigo-100/75">
                      {formula}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 mb-5">
                  <CircleAlert className="w-5 h-5 text-orange-300" />
                  <h4 className="text-lg font-bold text-white">Common Mistakes</h4>
                </div>
                <div className="space-y-3">
                  {chapter.commonMistakes.map((mistake) => (
                    <div key={mistake} className="rounded-xl border border-orange-500/10 bg-orange-500/5 px-4 py-3 text-sm text-indigo-100/70">
                      {mistake}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
