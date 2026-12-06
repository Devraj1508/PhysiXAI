
const physicsChapters = [
  {
    id: 1,
    title: "Units, Dimensions and Measurement",
    category: "Classical Mechanics",
    concepts: ["SI units", "Dimensional analysis", "Measurement errors"],
    engine: "math",
    recognition: ["units", "dimensions", "measurement"]
  },
  {
    id: 2,
    title: "Vectors and Coordinate Systems",
    category: "Classical Mechanics",
    concepts: ["Vector addition", "Components", "Coordinate systems"],
    engine: "vector",
    recognition: ["vectors", "coordinates", "components"]
  },
  {
    id: 3,
    title: "Kinematics: Linear Motion",
    category: "Classical Mechanics",
    concepts: ["Displacement", "Velocity", "Acceleration"],
    engine: "kinematics",
    recognition: ["linear motion", "velocity", "acceleration"]
  },
  {
    id: 4,
    title: "Kinematics: 2D and Projectile Motion",
    category: "Classical Mechanics",
    concepts: ["Projectile trajectory", "Launch angle", "Range"],
    engine: "projectile",
    recognition: ["projectile", "trajectory", "launch angle"]
  },
  {
    id: 5,
    title: "Newton's Laws of Motion",
    category: "Classical Mechanics",
    concepts: ["Force", "Mass", "Acceleration", "Free body diagrams"],
    engine: "rigid-body",
    recognition: ["newton laws", "force", "free body diagram"]
  },
  {
    id: 6,
    title: "Friction and Contact Mechanics",
    category: "Classical Mechanics",
    concepts: ["Static friction", "Kinetic friction", "Normal force"],
    engine: "rigid-body",
    recognition: ["friction", "inclined plane", "normal force"]
  },
  {
    id: 7,
    title: "Work, Energy and Power",
    category: "Classical Mechanics",
    concepts: ["Kinetic energy", "Potential energy", "Work", "Power"],
    engine: "energy",
    recognition: ["work", "energy", "power"]
  },
  {
    id: 8,
    title: "Momentum, Impulse and Collisions",
    category: "Classical Mechanics",
    concepts: ["Momentum", "Impulse", "Elastic collision"],
    engine: "collision",
    recognition: ["momentum", "impulse", "collision"]
  },
  {
    id: 9,
    title: "Circular Motion",
    category: "Classical Mechanics",
    concepts: ["Centripetal acceleration", "Angular velocity"],
    engine: "circular-motion",
    recognition: ["circular motion", "centripetal"]
  },
  {
    id: 10,
    title: "Rotational Dynamics",
    category: "Classical Mechanics",
    concepts: ["Moment of inertia", "Angular acceleration"],
    engine: "rotational",
    recognition: ["rotation", "moment of inertia"]
  },
  {
    id: 11,
    title: "Torque, Angular Momentum and Gyroscopes",
    category: "Classical Mechanics",
    concepts: ["Torque", "Angular momentum", "Precession"],
    engine: "rotational",
    recognition: ["torque", "angular momentum", "gyroscope"]
  },
  {
    id: 12,
    title: "Gravitation and Orbital Mechanics",
    category: "Classical Mechanics",
    concepts: ["Gravity", "Orbits", "Escape velocity"],
    engine: "orbital",
    recognition: ["gravitation", "orbit", "escape velocity"]
  },
  {
    id: 13,
    title: "Oscillations and Simple Harmonic Motion",
    category: "Classical Mechanics",
    concepts: ["SHM", "Period", "Amplitude", "Phase"],
    engine: "oscillation",
    recognition: ["oscillation", "simple harmonic motion"]
  },
  {
    id: 14,
    title: "Coupled Oscillators and Resonance",
    category: "Classical Mechanics",
    concepts: ["Coupled motion", "Resonance", "Damping"],
    engine: "oscillation",
    recognition: ["resonance", "coupled oscillators", "damping"]
  },
  {
    id: 15,
    title: "Elasticity and Mechanical Properties of Materials",
    category: "Classical Mechanics",
    concepts: ["Stress", "Strain", "Young's modulus"],
    engine: "deformation",
    recognition: ["elasticity", "stress", "strain"]
  },
  {
    id: 16,
    title: "Fluid Statics and Pressure",
    category: "Fluid Mechanics",
    concepts: ["Pressure", "Buoyancy", "Hydrostatic equilibrium"],
    engine: "fluid",
    recognition: ["fluid statics", "pressure", "buoyancy"]
  },
  {
    id: 17,
    title: "Fluid Dynamics and Bernoulli's Principle",
    category: "Fluid Mechanics",
    concepts: ["Flow velocity", "Continuity", "Bernoulli equation"],
    engine: "fluid",
    recognition: ["fluid dynamics", "bernoulli", "flow"]
  },
  {
    id: 18,
    title: "Viscosity, Drag and Turbulence",
    category: "Fluid Mechanics",
    concepts: ["Viscosity", "Drag", "Reynolds number"],
    engine: "fluid",
    recognition: ["viscosity", "drag", "turbulence"]
  },
  {
    id: 19,
    title: "Surface Tension and Capillarity",
    category: "Fluid Mechanics",
    concepts: ["Surface tension", "Capillary rise", "Contact angle"],
    engine: "fluid",
    recognition: ["surface tension", "capillarity"]
  },
  {
    id: 20,
    title: "Temperature, Heat and Calorimetry",
    category: "Thermal Physics",
    concepts: ["Temperature", "Specific heat", "Heat capacity"],
    engine: "thermal",
    recognition: ["temperature", "heat", "calorimetry"]
  },
  {
    id: 21,
    title: "Thermal Expansion and Heat Transfer",
    category: "Thermal Physics",
    concepts: ["Conduction", "Convection", "Radiation"],
    engine: "thermal",
    recognition: ["thermal expansion", "heat transfer"]
  },
  {
    id: 22,
    title: "Kinetic Theory of Gases",
    category: "Thermal Physics",
    concepts: ["Molecular motion", "Gas pressure", "Mean kinetic energy"],
    engine: "molecular",
    recognition: ["kinetic theory", "gas molecules"]
  },
  {
    id: 23,
    title: "Thermodynamics and Laws of Thermodynamics",
    category: "Thermal Physics",
    concepts: ["First law", "Second law", "Thermodynamic processes"],
    engine: "thermodynamics",
    recognition: ["thermodynamics", "first law", "second law"]
  },
  {
    id: 24,
    title: "Entropy and Statistical Mechanics",
    category: "Thermal Physics",
    concepts: ["Entropy", "Microstates", "Probability"],
    engine: "statistical",
    recognition: ["entropy", "statistical mechanics"]
  },
  {
    id: 25,
    title: "Heat Engines, Refrigeration and Energy Conversion",
    category: "Thermal Physics",
    concepts: ["Carnot cycle", "Efficiency", "Refrigeration"],
    engine: "thermodynamics",
    recognition: ["heat engine", "carnot", "refrigerator"]
  },
  {
    id: 26,
    title: "Wave Motion and Wave Equation",
    category: "Waves and Optics",
    concepts: ["Wave speed", "Frequency", "Wavelength"],
    engine: "wave",
    recognition: ["wave motion", "wave equation"]
  },
  {
    id: 27,
    title: "Sound Waves and Acoustics",
    category: "Waves and Optics",
    concepts: ["Sound propagation", "Intensity", "Doppler effect"],
    engine: "acoustic",
    recognition: ["sound", "acoustics", "doppler"]
  },
  {
    id: 28,
    title: "Superposition, Interference and Beats",
    category: "Waves and Optics",
    concepts: ["Superposition", "Interference", "Beats"],
    engine: "wave",
    recognition: ["interference", "superposition", "beats"]
  },
  {
    id: 29,
    title: "Standing Waves and Resonance",
    category: "Waves and Optics",
    concepts: ["Nodes", "Antinodes", "Resonant frequencies"],
    engine: "wave",
    recognition: ["standing waves", "nodes", "antinodes"]
  },
  {
    id: 30,
    title: "Geometrical Optics",
    category: "Waves and Optics",
    concepts: ["Reflection", "Refraction", "Lenses", "Mirrors"],
    engine: "ray-optics",
    recognition: ["ray optics", "lens", "mirror", "refraction"]
  },
  {
    id: 31,
    title: "Physical Optics and Diffraction",
    category: "Waves and Optics",
    concepts: ["Diffraction", "Young's experiment", "Fringes"],
    engine: "wave-optics",
    recognition: ["diffraction", "young experiment"]
  },
  {
    id: 32,
    title: "Polarization and Optical Phenomena",
    category: "Waves and Optics",
    concepts: ["Polarization", "Brewster angle", "Malus law"],
    engine: "wave-optics",
    recognition: ["polarization", "brewster", "malus law"]
  },
  {
    id: 33,
    title: "Lasers, Fiber Optics and Photonics",
    category: "Waves and Optics",
    concepts: ["Laser emission", "Optical fibers", "Total internal reflection"],
    engine: "optics",
    recognition: ["laser", "fiber optics", "photonics"]
  },
  {
    id: 34,
    title: "Electric Charge and Electrostatics",
    category: "Electromagnetism",
    concepts: ["Coulomb's law", "Electric field", "Charge distribution"],
    engine: "electrostatic",
    recognition: ["electric charge", "electrostatics", "coulomb"]
  },
  {
    id: 35,
    title: "Electric Potential and Capacitance",
    category: "Electromagnetism",
    concepts: ["Potential", "Voltage", "Capacitors"],
    engine: "electrostatic",
    recognition: ["electric potential", "capacitance"]
  },
  {
    id: 36,
    title: "Current Electricity and Circuit Analysis",
    category: "Electromagnetism",
    concepts: ["Ohm's law", "Kirchhoff laws", "Resistance"],
    engine: "circuit",
    recognition: ["current", "circuit", "kirchhoff", "ohm"]
  },
  {
    id: 37,
    title: "Magnetic Fields and Magnetic Forces",
    category: "Electromagnetism",
    concepts: ["Lorentz force", "Magnetic field", "Charged particles"],
    engine: "magnetic",
    recognition: ["magnetic field", "lorentz force"]
  },
  {
    id: 38,
    title: "Electromagnetic Induction",
    category: "Electromagnetism",
    concepts: ["Faraday's law", "Lenz's law", "Inductance"],
    engine: "electromagnetic",
    recognition: ["induction", "faraday", "lenz"]
  },
  {
    id: 39,
    title: "AC Circuits and Electrical Resonance",
    category: "Electromagnetism",
    concepts: ["AC voltage", "Reactance", "RLC circuits"],
    engine: "circuit",
    recognition: ["ac circuit", "rlc", "electrical resonance"]
  },
  {
    id: 40,
    title: "Maxwell's Equations and Electromagnetic Waves",
    category: "Electromagnetism",
    concepts: ["Maxwell equations", "EM waves", "Field propagation"],
    engine: "field",
    recognition: ["maxwell", "electromagnetic waves"]
  },
  {
    id: 41,
    title: "Special Relativity",
    category: "Modern Physics",
    concepts: ["Time dilation", "Length contraction", "Relativity"],
    engine: "relativity",
    recognition: ["special relativity", "time dilation"]
  },
  {
    id: 42,
    title: "General Relativity and Gravitation",
    category: "Modern Physics",
    concepts: ["Spacetime curvature", "Geodesics", "Gravitational lensing"],
    engine: "relativity",
    recognition: ["general relativity", "spacetime"]
  },
  {
    id: 43,
    title: "Quantum Mechanics: Foundations",
    category: "Modern Physics",
    concepts: ["Wave function", "Schrodinger equation", "Measurement"],
    engine: "quantum",
    recognition: ["quantum mechanics", "wave function"]
  },
  {
    id: 44,
    title: "Quantum Systems, Tunneling and Entanglement",
    category: "Modern Physics",
    concepts: ["Quantum tunneling", "Entanglement", "Superposition"],
    engine: "quantum",
    recognition: ["tunneling", "entanglement", "superposition"]
  },
  {
    id: 45,
    title: "Atomic Physics",
    category: "Modern Physics",
    concepts: ["Atomic spectra", "Energy levels", "Bohr model"],
    engine: "atomic",
    recognition: ["atomic physics", "spectra", "bohr model"]
  },
  {
    id: 46,
    title: "Nuclear Physics and Radioactivity",
    category: "Modern Physics",
    concepts: ["Radioactive decay", "Nuclear binding", "Half-life"],
    engine: "nuclear",
    recognition: ["nuclear physics", "radioactivity", "half life"]
  },
  {
    id: 47,
    title: "Particle Physics and Standard Model",
    category: "Modern Physics",
    concepts: ["Fundamental particles", "Interactions", "Standard Model"],
    engine: "particle",
    recognition: ["particle physics", "standard model"]
  },
  {
    id: 48,
    title: "Solid-State Physics and Semiconductors",
    category: "Modern Physics",
    concepts: ["Band theory", "Semiconductors", "Conductivity"],
    engine: "solid-state",
    recognition: ["solid state", "semiconductor", "band theory"]
  },
  {
    id: 49,
    title: "Plasma Physics",
    category: "Advanced Physics",
    concepts: ["Ionization", "Debye shielding", "Plasma waves"],
    engine: "plasma",
    recognition: ["plasma physics", "ionization"]
  },
  {
    id: 50,
    title: "Astrophysics and Cosmology",
    category: "Advanced Physics",
    concepts: ["Stars", "Galaxies", "Cosmic expansion"],
    engine: "astro",
    recognition: ["astrophysics", "cosmology", "galaxies"]
  }
];

export default physicsChapters;
