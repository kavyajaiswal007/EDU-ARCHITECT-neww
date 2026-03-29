import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Atom, BookOpen, ChevronRight, CircleAlert, Clock3, Route, Sigma, Sparkles, Target } from 'lucide-react';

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

const makeChapter = (
  title: string,
  difficulty: Chapter['difficulty'],
  duration: string,
  weightage: string,
  description: string,
  roadmap: string[],
  topics: string[],
  formulas: string[],
  commonMistakes: string[],
  importance: string
): Chapter => ({
  title,
  difficulty,
  duration,
  weightage,
  description,
  roadmap,
  topics,
  formulas,
  commonMistakes,
  importance
});

const courseFlow: SubjectFlow[] = [
  {
    grade: '11',
    subject: 'Physics',
    icon: Atom,
    accent: 'from-yellow-300 to-amber-500',
    chapters: [
      {
        title: 'Physics & Measurement',
        difficulty: 'Easy',
        duration: '5 Learning Blocks',
        weightage: '5-7% JEE weightage',
        description: 'Build units, dimensions, significant figures, and measurement accuracy before the mechanics chapters begin.',
        roadmap: ['SI Units', 'Dimensional Analysis', 'Significant Figures', 'Error Analysis', 'Instrument Reading'],
        topics: ['Physical Quantities', 'Derived Units', 'Absolute Error', 'Relative Error', 'Least Count'],
        formulas: ['% Error = (ΔA/A) × 100', 'Least Count = MSD - VSD'],
        commonMistakes: ['Mixing dimensions', 'Wrong rounding', 'Ignoring instrument least count'],
        importance: 'A very scoring opening chapter that supports every later numerical problem.'
      },
      {
        title: 'Vectors',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: 'Core mechanics tool',
        description: 'Learn vector addition, components, dot product, and cross product for motion and force analysis.',
        roadmap: ['Scalars vs Vectors', 'Component Form', 'Dot Product', 'Cross Product', 'Applications'],
        topics: ['Unit Vectors', 'Triangle Law', 'Resolution', 'Position Vector'],
        formulas: ['A·B = AB cosθ', '|A×B| = AB sinθ', '|A| = √(Ax² + Ay² + Az²)'],
        commonMistakes: ['Adding magnitudes only', 'Wrong angle use', 'Missing direction'],
        importance: 'A backbone chapter for mechanics, fields, and geometry-style physics reasoning.'
      },
      {
        title: 'Laws of Motion',
        difficulty: 'Hard',
        duration: '6 Learning Blocks',
        weightage: 'High mechanics impact',
        description: 'Master Newton’s laws, friction, tension, connected bodies, and free-body diagrams.',
        roadmap: ['Newton’s Laws', 'FBD Technique', 'Friction', 'Pulley Systems', 'Pseudo Force'],
        topics: ['Inertia', 'Static Friction', 'Kinetic Friction', 'Tension', 'Wedge Systems'],
        formulas: ['F = ma', 'fₛ ≤ μₛN', 'fₖ = μₖN'],
        commonMistakes: ['Wrong friction direction', 'Incomplete FBD', 'Incorrect frame selection'],
        importance: 'One of the highest-value problem-solving chapters in Class 11 Physics.'
      }
    ]
  },
  {
    grade: '11',
    subject: 'Chemistry',
    icon: Sparkles,
    accent: 'from-yellow-200 to-orange-400',
    chapters: [
      {
        title: 'Some Basic Concepts of Chemistry',
        difficulty: 'Easy',
        duration: '5 Learning Blocks',
        weightage: 'Mole concept base',
        description: 'Start chemistry with atoms, molecules, moles, stoichiometry, and concentration terms.',
        roadmap: ['Mole Concept', 'Molar Mass', 'Stoichiometry', 'Limiting Reagent', 'Concentration Terms'],
        topics: ['Atomic Mass', 'Empirical Formula', 'Molarity', 'Molality'],
        formulas: ['n = mass / molar mass', 'M = moles / volume (L)'],
        commonMistakes: ['Wrong molar mass', 'Mixing molarity and molality', 'Skipping limiting reagent'],
        importance: 'A must-master chapter because it powers most chemistry numericals.'
      },
      {
        title: 'Structure of Atom',
        difficulty: 'Medium',
        duration: '4 Learning Blocks',
        weightage: 'Theory + numericals',
        description: 'Understand atomic models, quantum numbers, orbitals, and electronic configuration.',
        roadmap: ['Atomic Models', 'Radiation', 'Quantum Numbers', 'Orbitals', 'Electronic Configuration'],
        topics: ['Bohr Model', 'de Broglie Relation', 'Aufbau Rule', 'Hund Rule'],
        formulas: ['Eₙ = -13.6Z²/n² eV', 'λ = h/mv'],
        commonMistakes: ['Wrong orbital filling', 'Confusing shell with subshell', 'Applying Bohr everywhere'],
        importance: 'This chapter supports bonding, periodicity, and advanced inorganic chemistry.'
      },
      {
        title: 'Chemical Bonding',
        difficulty: 'Hard',
        duration: '7 Learning Blocks',
        weightage: 'Very high',
        description: 'Study ionic and covalent bonding, molecular shapes, hybridization, and bond properties.',
        roadmap: ['Lewis Structures', 'Ionic Bonding', 'Covalent Bonding', 'VSEPR', 'Hybridization'],
        topics: ['Formal Charge', 'Bond Angle', 'Sigma and Pi Bond', 'Dipole Moment'],
        formulas: ['Formal charge = V - L - B/2', 'Bond order = (Nb - Na)/2'],
        commonMistakes: ['Wrong shape prediction', 'Ignoring lone-pair repulsion', 'Hybridization confusion'],
        importance: 'A system chapter that improves both inorganic and organic chemistry understanding.'
      }
    ]
  },
  {
    grade: '11',
    subject: 'Mathematics',
    icon: Sigma,
    accent: 'from-amber-300 to-yellow-500',
    chapters: [
      {
        title: 'Sets, Relations and Functions',
        difficulty: 'Easy',
        duration: '4 Learning Blocks',
        weightage: 'Scoring opener',
        description: 'Learn the language of sets, mappings, relations, and domain-range analysis.',
        roadmap: ['Set Basics', 'Operations', 'Relations', 'Functions', 'Composite Functions'],
        topics: ['Union', 'Intersection', 'One-One', 'Onto', 'Domain and Range'],
        formulas: ['n(A ∪ B) = n(A) + n(B) - n(A ∩ B)', '(f ○ g)(x) = f(g(x))'],
        commonMistakes: ['Function vs relation mix-up', 'Domain errors', 'Sign mistakes in identities'],
        importance: 'A chapter that strengthens logic and notation for all of mathematics.'
      },
      {
        title: 'Quadratic Equations',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: 'Algebra core',
        description: 'Build root analysis, discriminant intuition, and graph interpretation for quadratic expressions.',
        roadmap: ['Standard Form', 'Factorization', 'Discriminant', 'Nature of Roots', 'Applications'],
        topics: ['Root Relations', 'Sign of Quadratic', 'Graph View'],
        formulas: ['x = (-b ± √(b² - 4ac))/2a', 'α + β = -b/a', 'αβ = c/a'],
        commonMistakes: ['Discriminant sign error', 'Root relation mistakes', 'Ignoring interval checks'],
        importance: 'A repeatedly used chapter across algebra and coordinate geometry.'
      },
      {
        title: 'Trigonometric Functions',
        difficulty: 'Hard',
        duration: '7 Learning Blocks',
        weightage: 'High frequency',
        description: 'Master angle systems, identities, graphs, and general solutions in trigonometry.',
        roadmap: ['Angles', 'Basic Ratios', 'Identities', 'Graphs', 'General Solutions'],
        topics: ['Radian Measure', 'Compound Angles', 'Double Angle', 'Transformation Formulae'],
        formulas: ['sin²x + cos²x = 1', '1 + tan²x = sec²x', 'sin(A ± B) = sinA cosB ± cosA sinB'],
        commonMistakes: ['Wrong sign in quadrants', 'Identity manipulation errors', 'Forgetting periodicity'],
        importance: 'One of the most reused tools in the JEE mathematics journey.'
      }
    ]
  },
  {
    grade: '12',
    subject: 'Physics',
    icon: Atom,
    accent: 'from-yellow-300 to-orange-500',
    chapters: [
      {
        title: 'Electrostatics',
        difficulty: 'Medium',
        duration: '6 Learning Blocks',
        weightage: 'High scoring',
        description: 'Study electric field, force, potential, flux, and capacitors through core Class 12 electrostatics ideas.',
        roadmap: ['Coulomb Law', 'Field and Lines', 'Gauss Law', 'Potential', 'Capacitance'],
        topics: ['Dipole', 'Superposition', 'Equipotential Surfaces', 'Capacitor Combination'],
        formulas: ['F = kq₁q₂/r²', 'E = kq/r²', 'C = Q/V'],
        commonMistakes: ['Wrong vector handling', 'Incorrect sign in potential', 'Wrong Gaussian surface'],
        importance: 'A dependable scoring chapter in both school and entrance exams.'
      },
      {
        title: 'Current Electricity',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: 'Circuit numericals',
        description: 'Practice resistance, current, emf, circuit rules, and bridge-based current electricity problems.',
        roadmap: ['Ohm Law', 'Resistance', 'Series/Parallel', 'Kirchhoff Rules', 'Meter Bridge'],
        topics: ['Resistivity', 'Drift Velocity', 'Internal Resistance', 'Potentiometer'],
        formulas: ['V = IR', 'P = VI', 'R = ρl/A'],
        commonMistakes: ['Current direction error', 'EMF vs terminal voltage confusion', 'Loop sign mistakes'],
        importance: 'Essential for handling practical and network questions confidently.'
      },
      {
        title: 'Ray Optics',
        difficulty: 'Hard',
        duration: '6 Learning Blocks',
        weightage: 'Boards + JEE important',
        description: 'Cover reflection, refraction, mirrors, lenses, and optical instruments with sign conventions.',
        roadmap: ['Reflection', 'Refraction', 'TIR', 'Lens Formula', 'Instruments'],
        topics: ['Mirror Formula', 'Lens Maker Formula', 'Magnification', 'Microscope', 'Telescope'],
        formulas: ['1/f = 1/v - 1/u', 'm = v/u', 'μ = sin i/sin r'],
        commonMistakes: ['Wrong sign convention', 'Image distance confusion', 'Skipping ray diagram logic'],
        importance: 'An important chapter combining visual logic with highly standard formulas.'
      }
    ]
  },
  {
    grade: '12',
    subject: 'Chemistry',
    icon: Sparkles,
    accent: 'from-yellow-200 to-amber-500',
    chapters: [
      {
        title: 'Solid State',
        difficulty: 'Easy',
        duration: '4 Learning Blocks',
        weightage: 'Scoring formula chapter',
        description: 'Learn crystal lattices, unit cells, defects, and density relations in solid state chemistry.',
        roadmap: ['Crystal Lattice', 'Unit Cells', 'Packing', 'Density Formula', 'Defects'],
        topics: ['Coordination Number', 'Edge Length', 'Schottky Defect', 'Frenkel Defect'],
        formulas: ['Density = ZM / a³Nₐ', 'Packing efficiency (fcc) = 74%'],
        commonMistakes: ['Wrong unit cell counting', 'Incorrect edge-length relations', 'Defect mix-ups'],
        importance: 'A compact chapter with predictable exam questions.'
      },
      {
        title: 'Electrochemistry',
        difficulty: 'Medium',
        duration: '6 Learning Blocks',
        weightage: 'Numerical heavy',
        description: 'Understand galvanic cells, conductance, Nernst equation, and electrolytic behavior.',
        roadmap: ['Redox Review', 'Galvanic Cell', 'Electrode Potential', 'Nernst Equation', 'Conductance'],
        topics: ['Cell Notation', 'Salt Bridge', 'Molar Conductivity', 'Faraday Law'],
        formulas: ['E = E° - (0.0591/n)logQ', 'κ = Gl/A'],
        commonMistakes: ['Wrong cell sign', 'Ignoring concentration terms', 'Conductance vs conductivity confusion'],
        importance: 'A very high-value chapter because its numericals are pattern-based and repeatable.'
      },
      {
        title: 'Haloalkanes and Haloarenes',
        difficulty: 'Hard',
        duration: '6 Learning Blocks',
        weightage: 'Organic mechanism core',
        description: 'Build substitution, elimination, and reaction mechanism logic for halo compounds.',
        roadmap: ['Nomenclature', 'Preparation', 'SN1/SN2', 'Elimination', 'Aryl Halides'],
        topics: ['Leaving Group', 'Nucleophile', 'Reactivity Order', 'Benzyne'],
        formulas: ['Rate(SN1) ∝ [RX]', 'Rate(SN2) ∝ [RX][Nu⁻]'],
        commonMistakes: ['Wrong mechanism choice', 'Ignoring steric effects', 'Mixing alkyl and aryl cases'],
        importance: 'A crucial mechanism chapter that improves performance in the full organic block.'
      }
    ]
  },
  {
    grade: '12',
    subject: 'Mathematics',
    icon: Sigma,
    accent: 'from-amber-300 to-yellow-500',
    chapters: [
      {
        title: 'Relations and Functions',
        difficulty: 'Easy',
        duration: '4 Learning Blocks',
        weightage: 'Foundational refresh',
        description: 'Reinforce function behavior and inverse trigonometric ideas for the Class 12 calculus path.',
        roadmap: ['Function Review', 'Inverse Functions', 'Inverse Trigonometry', 'Domain and Range'],
        topics: ['One-One', 'Principal Value', 'Composite Function'],
        formulas: ['sin⁻¹x + cos⁻¹x = π/2', 'tan⁻¹x + cot⁻¹x = π/2'],
        commonMistakes: ['Wrong principal value', 'Domain mistakes', 'Inverse vs reciprocal confusion'],
        importance: 'This chapter strengthens function thinking before continuity and differentiation.'
      },
      {
        title: 'Matrices and Determinants',
        difficulty: 'Medium',
        duration: '5 Learning Blocks',
        weightage: 'Reliable direct questions',
        description: 'Build procedural fluency for determinants, inverse matrices, and linear equation solving.',
        roadmap: ['Matrix Basics', 'Operations', 'Determinants', 'Adjoint and Inverse', 'Linear Systems'],
        topics: ['Transpose', 'Singular Matrix', 'Cofactor', 'Cramer Rule'],
        formulas: ['A(adj A) = |A|I', 'A⁻¹ = adj A / |A|'],
        commonMistakes: ['Sign error in cofactors', 'Wrong matrix order', 'Inverse with zero determinant'],
        importance: 'A clean-scoring algebra chapter when steps are organized.'
      },
      {
        title: 'Applications of Derivatives',
        difficulty: 'Hard',
        duration: '7 Learning Blocks',
        weightage: 'Very high',
        description: 'Use derivatives for tangents, monotonicity, maxima-minima, and optimization.',
        roadmap: ['Rate of Change', 'Increasing/Decreasing', 'Tangents and Normals', 'Extrema', 'Optimization'],
        topics: ['Critical Point', 'First Derivative Test', 'Second Derivative Test'],
        formulas: ['Slope of tangent = dy/dx', 'Use d²y/dx² for extrema test'],
        commonMistakes: ['Skipping interval checks', 'Wrong derivative sign', 'Incomplete extrema verification'],
        importance: 'A premium chapter that is repeatedly tested in both direct and mixed calculus questions.'
      }
    ]
  }
];

const gradeCards = [
  { grade: '11', label: 'Foundation Flow', status: 'Active' },
  { grade: '12', label: 'Advanced Flow', status: 'Active' }
];

const subjectOptions = [
  { subject: 'Physics', status: 'Active' },
  { subject: 'Chemistry', status: 'Active' },
  { subject: 'Mathematics', status: 'Active' }
];

const additionalChaptersByTrack: Record<string, Chapter[]> = {
  '11-Physics': [
    makeChapter(
      'Work, Energy and Power',
      'Medium',
      '5 Learning Blocks',
      'High-value mechanics',
      'Understand work-energy theorem, conservative forces, and power in one of the core mechanics chapters.',
      ['Work by Constant Force', 'Variable Force', 'Kinetic Energy', 'Potential Energy', 'Power'],
      ['Work-Energy Theorem', 'Spring Energy', 'Conservative Force'],
      ['W = Fs cosθ', 'K = 1/2 mv²', 'P = dW/dt'],
      ['Wrong sign for work', 'Confusing force and energy', 'Ignoring path dependence'],
      'This chapter frequently appears in JEE and simplifies many later mechanics questions.'
    ),
    makeChapter(
      'Rotational Motion',
      'Hard',
      '7 Learning Blocks',
      'Advanced mechanics',
      'Learn torque, angular momentum, rolling motion, and rotational dynamics together.',
      ['Angular Kinematics', 'Torque', 'Moment of Inertia', 'Angular Momentum', 'Rolling Motion'],
      ['Radius of Gyration', 'Parallel Axis Theorem', 'Rolling Constraints'],
      ['τ = Iα', 'L = Iω', 'K = 1/2 Iω²'],
      ['Wrong axis choice', 'Mixing translational and rotational terms', 'Forgetting rolling condition'],
      'A premium chapter for advanced mechanics and conceptual problem solving.'
    )
  ],
  '11-Chemistry': [
    makeChapter(
      'Thermodynamics',
      'Medium',
      '6 Learning Blocks',
      'Physical chemistry core',
      'Study system, surroundings, enthalpy, internal energy, and Hess law for energy-based chemistry problems.',
      ['System and Surroundings', 'First Law', 'Enthalpy Change', 'Hess Law', 'Spontaneity Basics'],
      ['State Functions', 'Heat Capacity', 'Exothermic vs Endothermic'],
      ['ΔU = q + w', 'ΔH = ΔU + ΔnRT', 'q = mcΔT'],
      ['Wrong sign convention', 'Mixing heat and work', 'Confusing state and path functions'],
      'Thermodynamics strengthens both conceptual chemistry and recurring numerical problems.'
    ),
    makeChapter(
      'Equilibrium',
      'Hard',
      '7 Learning Blocks',
      'Very high',
      'Cover chemical and ionic equilibrium, Le Chatelier principle, pH, and buffer-based reasoning.',
      ['Law of Mass Action', 'Kc and Kp', 'Le Chatelier Principle', 'Acids and Bases', 'Buffer Solutions'],
      ['Ionic Product', 'pH Scale', 'Hydrolysis', 'Common Ion Effect'],
      ['Kp = Kc(RT)^Δn', 'pH = -log[H+]', 'Kw = [H+][OH-]'],
      ['Wrong ICE table setup', 'Log mistakes', 'Mixing strong and weak electrolyte behavior'],
      'One of the most important physical chemistry chapters for both direct and mixed questions.'
    )
  ],
  '11-Mathematics': [
    makeChapter(
      'Sequence and Series',
      'Medium',
      '5 Learning Blocks',
      'Algebra staple',
      'Build AP, GP, and summation techniques used repeatedly in JEE mathematics.',
      ['Arithmetic Progression', 'Geometric Progression', 'Series Sums', 'Special Means'],
      ['nth Term', 'Sum to n Terms', 'Infinite GP'],
      ['Sn(AP) = n/2[2a + (n-1)d]', 'Sn(GP) = a(r^n - 1)/(r - 1)'],
      ['Term-vs-sum confusion', 'Wrong GP ratio sign', 'Infinite GP validity mistakes'],
      'A frequent scoring chapter and a base for algebraic fluency.'
    ),
    makeChapter(
      'Straight Lines',
      'Medium',
      '5 Learning Blocks',
      'Coordinate foundation',
      'Study slope, intercept forms, distance, and angle between lines for coordinate geometry.',
      ['Slope Basics', 'Equation Forms', 'Distance Formula', 'Angle Between Lines'],
      ['Two-Point Form', 'Normal Form', 'Parallel and Perpendicular Lines'],
      ['m = tanθ', 'Distance = |ax1 + by1 + c|/√(a² + b²)'],
      ['Wrong slope sign', 'Mixing equation forms', 'Distance formula denominator errors'],
      'A highly reusable chapter across coordinate geometry.'
    )
  ],
  '12-Physics': [
    makeChapter(
      'Magnetism and Matter',
      'Medium',
      '5 Learning Blocks',
      'Frequent theory + numericals',
      'Study magnetic fields, magnetic dipole behavior, and earth magnetism concepts.',
      ['Bar Magnet Basics', 'Magnetic Field Lines', 'Dipole in Field', 'Earth Magnetism'],
      ['Magnetic Moment', 'Torque on Dipole', 'Magnetic Elements'],
      ['τ = MB sinθ', 'U = -MB cosθ'],
      ['Field direction mistakes', 'Confusing electric and magnetic dipoles', 'Unit errors'],
      'A compact Class 12 unit with a good scoring pattern.'
    ),
    makeChapter(
      'Wave Optics',
      'Hard',
      '6 Learning Blocks',
      'Concept-heavy',
      'Learn interference, diffraction, polarization, and optical wave behavior.',
      ['Huygens Principle', 'Interference', 'YDSE', 'Diffraction', 'Polarization'],
      ['Coherent Sources', 'Fringe Width', 'Path Difference'],
      ['β = λD/d', 'Condition for maxima: Δx = nλ'],
      ['Wrong path difference sign', 'Mixing intensity with amplitude', 'Skipping condition checks'],
      'An important concept chapter for advanced optics understanding.'
    )
  ],
  '12-Chemistry': [
    makeChapter(
      'Solutions',
      'Easy',
      '4 Learning Blocks',
      'Boards + JEE useful',
      'Understand concentration terms, Raoult law, vapor pressure, and colligative properties.',
      ['Concentration Terms', 'Raoult Law', 'Ideal and Non-Ideal Solutions', 'Colligative Properties'],
      ['Mole Fraction', 'Elevation in Boiling Point', 'Depression in Freezing Point'],
      ['ΔTb = Kb m', 'ΔTf = Kf m', 'π = CRT'],
      ['Wrong concentration units', 'Van’t Hoff factor mistakes', 'Mole fraction errors'],
      'A formula-friendly chapter with reliable board and entrance weightage.'
    ),
    makeChapter(
      'Aldehydes, Ketones and Carboxylic Acids',
      'Hard',
      '7 Learning Blocks',
      'Organic core',
      'Study preparation, properties, and named reactions of carbonyl compounds and acids.',
      ['Nomenclature', 'Preparation', 'Reactivity of Carbonyls', 'Named Reactions', 'Acid Derivatives'],
      ['Nucleophilic Addition', 'Oxidation and Reduction', 'Acidity Trends'],
      ['Tollens and Fehling Reaction Conditions'],
      ['Wrong reagent use', 'Product prediction errors', 'Ignoring acidity order'],
      'A very important organic chemistry chapter with repeated mechanism-based questions.'
    )
  ],
  '12-Mathematics': [
    makeChapter(
      'Integrals',
      'Hard',
      '7 Learning Blocks',
      'High calculus value',
      'Build indefinite integration techniques and pattern recognition for calculus problems.',
      ['Basic Integrals', 'Substitution', 'Partial Fractions', 'By Parts', 'Special Forms'],
      ['Standard Results', 'Trig Substitution', 'Reduction Ideas'],
      ['∫1/x dx = ln|x| + C', '∫e^x dx = e^x + C'],
      ['Wrong substitution', 'Missing constant of integration', 'Sign errors in trig forms'],
      'A central chapter for both direct questions and differential equation setup.'
    ),
    makeChapter(
      'Probability',
      'Medium',
      '5 Learning Blocks',
      'Scoring finish',
      'Learn conditional probability, Bayes theorem, and event reasoning with clean structured methods.',
      ['Event Review', 'Conditional Probability', 'Independent Events', 'Bayes Theorem'],
      ['Sample Space', 'Complementary Events', 'Multiplication Rule'],
      ['P(A|B) = P(A∩B)/P(B)', 'P(A∪B) = P(A) + P(B) - P(A∩B)'],
      ['Wrong denominator choice', 'Confusing independence with mutual exclusivity', 'Missed event cases'],
      'A reliable scoring chapter when event definition is clear.'
    )
  ]
};

const expandedCourseFlow = courseFlow.map((flow) => ({
  ...flow,
  chapters: [...flow.chapters, ...(additionalChaptersByTrack[`${flow.grade}-${flow.subject}`] ?? [])]
}));

export const Courses = () => {
  const [activeGrade, setActiveGrade] = useState('11');
  const [activeSubject, setActiveSubject] = useState('Physics');
  const [isPlannerCollapsed, setIsPlannerCollapsed] = useState(false);
  const subject = useMemo(
    () => expandedCourseFlow.find((item) => item.grade === activeGrade && item.subject === activeSubject) ?? expandedCourseFlow[0],
    [activeGrade, activeSubject]
  );
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  useEffect(() => {
    setActiveChapterIndex(0);
  }, [activeGrade, activeSubject]);

  const chapter = subject.chapters[activeChapterIndex] ?? subject.chapters[0];
  const SubjectIcon = subject.icon;

  return (
    <section className="relative h-full overflow-hidden bg-[#050505] py-6">
      <div className="mx-auto flex h-full max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className={`grid min-h-0 flex-1 gap-6 overflow-hidden ${isPlannerCollapsed ? 'xl:grid-cols-[1fr]' : 'xl:grid-cols-[0.95fr_1.35fr]'}`}>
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
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-yellow-200/25 bg-yellow-500/10 text-amber-100 transition-all hover:border-yellow-200/45 hover:bg-yellow-500/18 hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-8 space-y-6">
                <div>
                  <div className="grid grid-cols-2 gap-3">
                    {gradeCards.map((gradeCard) => {
                      const isActive = gradeCard.grade === activeGrade;
                      return (
                        <label
                          key={gradeCard.grade}
                          className={`cursor-pointer rounded-2xl border px-4 py-5 transition-all ${
                            isActive ? 'border-yellow-200/40 bg-yellow-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <input
                            type="radio"
                            name="class-flow"
                            value={gradeCard.grade}
                            checked={isActive}
                            onChange={() => setActiveGrade(gradeCard.grade)}
                            className="sr-only"
                          />
                          <div className="flex items-start gap-3">
                            <div className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border ${isActive ? 'border-yellow-300' : 'border-white/20'}`}>
                              <div className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-yellow-300' : 'bg-transparent'}`} />
                            </div>
                            <div>
                              <p className="font-semibold text-white">Class {gradeCard.grade}</p>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-3 gap-3">
                    {subjectOptions.map((option) => {
                      const isActive = option.subject === activeSubject;
                      return (
                        <label
                          key={option.subject}
                          className={`cursor-pointer rounded-2xl border px-3 py-4 transition-all ${
                            isActive ? 'border-yellow-200/40 bg-yellow-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <input type="radio" name="subject-track" value={option.subject} checked={isActive} onChange={() => setActiveSubject(option.subject)} className="sr-only" />
                          <div className="flex items-center gap-3">
                            <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${isActive ? 'border-yellow-300' : 'border-white/20'}`}>
                              <div className={`h-2 w-2 rounded-full ${isActive ? 'bg-yellow-300' : 'bg-transparent'}`} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold leading-none text-white sm:text-base">{option.subject}</p>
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
                      className={`group block w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                        isActive ? 'border-yellow-200/40 bg-yellow-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'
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
                        <div className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full border ${isActive ? 'border-yellow-300' : 'border-white/20'}`}>
                          <div className={`h-2.5 w-2.5 rounded-full ${isActive ? 'bg-yellow-300' : 'bg-transparent'}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <p className="font-semibold text-white">{item.title}</p>
                              <p className="mt-1 text-xs text-amber-50/45">{item.duration}</p>
                            </div>
                            <span className={`text-[11px] uppercase tracking-[0.18em] ${isActive ? 'text-yellow-300' : 'text-amber-50/30'}`}>{index + 1}</span>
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
                className="fixed left-5 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-yellow-200/25 bg-black/70 text-amber-100 shadow-[0_12px_30px_rgba(234,179,8,0.24)] backdrop-blur-xl transition-all hover:border-yellow-200/40 hover:bg-black/85 hover:text-white"
              >
                <ChevronRight className="h-5 w-5 rotate-180" />
              </button>
            ) : null}

            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-200/20 bg-yellow-500/10 px-4 py-2 backdrop-blur-md">
                  <SubjectIcon className="h-4 w-4 text-yellow-300" />
                  <span className="text-xs font-medium uppercase tracking-wider text-amber-100">{subject.subject} Flow</span>
                </div>
                <h3 className="mb-2 text-2xl font-bold tracking-tight text-white md:text-3xl">{chapter.title}</h3>
                <p className="max-w-3xl text-sm leading-relaxed text-amber-50/65 md:text-base">{chapter.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-amber-100/50">Difficulty</p>
                  <p className="font-semibold text-white">{chapter.difficulty}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-amber-100/50">Duration</p>
                  <p className="font-semibold text-white">{chapter.duration}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-amber-100/50">Importance</p>
                  <p className="font-semibold text-white">{chapter.weightage}</p>
                </div>
              </div>
            </div>

            <div className="mb-5 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.75rem] border border-white/10 bg-[#0b0b0f] p-5">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-500/10">
                    <Route className="h-5 w-5 text-yellow-300" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-amber-100/50">Roadmap</p>
                    <h4 className="text-xl font-bold text-white">Chapter Flow</h4>
                  </div>
                </div>
                <div className="space-y-4">
                  {chapter.roadmap.map((step, index) => (
                    <div key={step} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-500 text-sm font-bold text-[#2a1800]">{index + 1}</div>
                        {index !== chapter.roadmap.length - 1 ? <div className="mt-2 min-h-6 w-px flex-1 bg-gradient-to-b from-yellow-400/50 to-transparent" /> : null}
                      </div>
                      <div className="pt-1">
                        <p className="font-medium text-white">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-[#0b0b0f] p-5">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-500/10">
                    <Clock3 className="h-5 w-5 text-yellow-300" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-amber-100/50">Exam Lens</p>
                    <h4 className="text-xl font-bold text-white">Why It Matters</h4>
                  </div>
                </div>
                <p className="leading-relaxed text-amber-50/65">{chapter.importance}</p>
                <div className="mt-6 rounded-2xl border border-yellow-200/20 bg-yellow-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <Target className="mt-0.5 h-5 w-5 text-yellow-300" />
                    <div>
                      <p className="mb-1 font-semibold text-white">Recommended Flow</p>
                      <p className="text-sm text-amber-50/55">Finish the roadmap in order, then revise formulas, then solve concept and application questions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="mb-5 flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-yellow-300" />
                  <h4 className="text-lg font-bold text-white">Core Topics</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {chapter.topics.map((topic) => (
                    <span key={topic} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-amber-50/75">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="mb-5 flex items-center gap-3">
                  <Sigma className="h-5 w-5 text-yellow-300" />
                  <h4 className="text-lg font-bold text-white">Key Formulas</h4>
                </div>
                <div className="space-y-3">
                  {chapter.formulas.map((formula) => (
                    <div key={formula} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-amber-50/75">
                      {formula}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <div className="mb-5 flex items-center gap-3">
                  <CircleAlert className="h-5 w-5 text-orange-300" />
                  <h4 className="text-lg font-bold text-white">Common Mistakes</h4>
                </div>
                <div className="space-y-3">
                  {chapter.commonMistakes.map((mistake) => (
                    <div key={mistake} className="rounded-xl border border-orange-500/10 bg-orange-500/5 px-4 py-3 text-sm text-amber-50/70">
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
