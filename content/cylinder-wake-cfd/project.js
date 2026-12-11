/* ============================================================
   PROJECT: Cylinder Wake CFD
   ------------------------------------------------------------
   HOW TO EDIT:
   - Change any text between the quotes below.
   - Figure "src" names are files in THIS folder. A figure whose
     file is missing hides itself.
   - A figure can be a video. Give "src" a list so it plays in
     every browser:  { src: ["x.webm", "x.mp4"], caption: "..." }

   Numbers on this page come from the course report and the
   case-summary data behind it. Do not change them without the
   source in front of you.
   ============================================================ */
window.Portfolio = window.Portfolio || {};
window.Portfolio["cylinder-wake-cfd"] = {

  title:   "Cylinder Wake CFD",
  kicker:  "Computational Fluid Dynamics",
  featured: false,

  blurb:   "A sweep of 24 ANSYS Fluent simulations of flow past a cylinder, tracking where the wake separates, where it starts shedding, and where a steady solver stops telling the truth.",

  tagline: "Twenty-four cases from Reynolds 0.1 to 100, run to find the two points where the flow changes character.",

  cover:   "wake-re100.jpg",
  hero:    "wake-re100.jpg",
  coverVideo: ["sweep-hover.webm", "sweep-hover.mp4"],

  tags:    ["CFD", "ANSYS Fluent", "Fluid Mechanics", "Analysis"],

  spec: [
    ["Course",   "MECH 3021, Fluid Mechanics, CU Denver"],
    ["Team",     "Joshua Herbert and Kestin Kuhn, Dr. Linyue Gao instructing"],
    ["Software", "ANSYS Fluent 2026R1, 2D laminar"],
    ["Geometry", "1 m cylinder, 8 m upstream, 20 m downstream"],
    ["Sweep",    "24 cases, Reynolds 0.1 to 100"],
    ["Solvers",  "Steady and transient, paired at Re 1, 20, 100"]
  ],

  links: [
    { label: "GitHub", href: "" }
  ],

  sections: [
    {
      id: "overview",
      heading: "Overview",
      body: [
        "Flow past a cylinder changes character twice as speed increases. It stays attached at low Reynolds number, separates into a pair of standing vortices, then begins shedding them alternately. This project ran the whole range in ANSYS Fluent to find where those two transitions happen and to compare the answer against published values.",
        "Twenty-four two-dimensional cases were simulated from Reynolds 0.1 to 100 on identical geometry and mesh, with only the inlet velocity changed. Five of them were also run on both a steady and a transient solver to see where the choice of solver starts to matter."
      ],
      figures: [
        { src: "wake-re100.jpg", caption: "Re = 100. Tracers over a speed field, showing the alternating wake once shedding is established." }
      ]
    },

    {
      id: "setup",
      heading: "Model Setup",
      body: [
        "A 1 metre cylinder sits in air at 1.225 kg/m3. The domain gives the wake room to develop without the outlet interfering: the cylinder centre is 8 m from the velocity inlet and 20 m from the pressure outlet, with 7.5 m of clearance above and below. The cylinder wall is no-slip and the upper and lower bounds are symmetry planes.",
        "The mesh is unstructured and refined close to the cylinder, where the boundary layer and the separation point need the resolution. Inlet velocity was set per case from the target Reynolds number."
      ],
      figures: [
        { src: "domain.png", caption: "The simulation domain. Velocity inlet at the left, pressure outlet at the right." },
        { src: "mesh.png", caption: "The mesh around the cylinder, refined where the boundary layer separates." }
      ]
    },

    {
      id: "regimes",
      heading: "Three Flow Regimes",
      body: [
        "The three reported cases bracket the behaviour. Each is the final frame of its simulation, with tracers drawn over a speed field normalised by the inlet velocity."
      ],
      figures: [
        { src: "wake-re1.jpg",  caption: "Re = 1. The flow stays attached around the full circumference, with almost no disturbance behind the cylinder." },
        { src: "wake-re20.jpg", caption: "Re = 20. The boundary layer separates into a pair of standing counter-rotating vortices that stay attached to the body." }
      ]
    },

    {
      id: "results",
      heading: "Results",
      body: [
        "Mean drag falls steeply across the sweep, from 123.58 at Re = 0.1 to 1.426 at Re = 100. Lift stays near zero while the flow is symmetric and only becomes significant once shedding starts."
      ],
      table: {
        head: ["Case", "Re", "Solver", "Mean Cd", "Mean Cl", "Wake behaviour"],
        rows: [
          ["1", "1",   "Steady",    "14.191", "0.00644",   "Attached"],
          ["2", "20",  "Steady",    "2.234",  "-0.000526", "Standing vortices"],
          ["3", "20",  "Transient", "2.235",  "-0.000528", "Standing vortices"],
          ["4", "100", "Steady",    "1.370",  "-0.0034",   "Static shed vortex, discarded"],
          ["5", "100", "Transient", "1.426",  "0.000353",  "Periodic shedding"]
        ]
      },
      figures: [
        { src: "drag-vs-re.jpg", caption: "Mean drag coefficient across the sweep. It falls continuously with no step at either transition." },
        { src: "lift-amplitude-vs-re.jpg", caption: "Lift half-range. Flat and near zero until Re = 45, then climbing once shedding begins." }
      ]
    },

    {
      id: "transitions",
      heading: "Where the Flow Changes",
      body: [
        "The two transitions were located by reading the sweep, not by assuming them. Recirculation first appears in the visualisations at Re = 15, with the measured wake length growing from 0.223 diameters at Re = 10 to 2.452 at Re = 45.",
        "Shedding onset is sharper. The lift half-range is 0.000546 at Re = 45 and 0.0612 at Re = 50, two orders of magnitude apart, which places the critical Reynolds number between the two. Rajani puts it at 48 to 49, inside that interval. The sweep spacing is what limits the precision here, and closing it would take more cases between 45 and 50."
      ],
      figures: [
        { src: "recirculation-vs-re.jpg", caption: "Recirculation length behind the cylinder, in diameters, over the range where the wake is steady." },
        { src: "strouhal-vs-re.jpg", caption: "Strouhal number once shedding begins, rising from 0.132 at Re = 50 to 0.170 at Re = 100." }
      ]
    },

    {
      id: "solver",
      heading: "Where the Steady Solver Fails",
      body: [
        "Pairing solvers on the same case showed exactly where a steady solution stops being valid. At Re = 1 and Re = 20 the two agree to three decimal places, because the real flow settles to something steady and the steady solver is a cheaper route to the same answer.",
        "At Re = 100 it breaks. The real flow never settles, so forcing a steady solution produces a frozen wake whose vortices sit in place and never convect downstream. The residuals say the same thing: the steady run finished with a maximum residual of 0.618 against the transient run's 5.3e-6, and a mass imbalance two orders of magnitude worse. That case was discarded.",
        "The cost of the transient solver is time. Cases without vortices converged in about 3000 iterations, while Re = 20 took 12000 and Re = 100 took 17500."
      ],
      figures: [
        { src: "wake-re100-steady.jpg", caption: "Re = 100 on the steady solver. The shed vortices are locked in place and do not travel with the flow, which is why this case was not used." }
      ]
    },

    {
      id: "runtime",
      heading: "Making the Sweep Affordable",
      body: [
        "At these Reynolds numbers the inlet velocity is on the order of 1e-3 m/s, so physical time to develop a wake is long and a fixed small time step makes each case expensive. Testing 0.01, 10 and 50 second steps showed the results held at the larger steps once the wake had formed.",
        "The sweep therefore runs at 0.01 s until a wake develops and 50 s thereafter. That took individual cases from several hours to under ten minutes, which is what made 24 of them possible inside a student licence limited to four cores and one instance at a time."
      ]
    },

    {
      id: "outcome",
      heading: "Outcome",
      body: [
        "The simulated regimes match the published description of laminar cylinder flow: attached below about Re = 5, a steady recirculating wake through the middle of the range, and periodic shedding above the high forties. The measured shedding onset between Re = 45 and 50 agrees with Rajani's computed 48 to 49.",
        "My contribution to this was the simulation work and the analysis of where the solvers diverge. The result I use elsewhere is narrower than the fluid mechanics: a steady solver is a legitimate shortcut right up until the physics stops being steady, and the residuals tell you when that happened."
      ]
    }
  ]
};
