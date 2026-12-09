/* ============================================================
   PROJECT: Computer Vision Tracking Turret
   ------------------------------------------------------------
   HOW TO EDIT:
   - Change any text between the quotes below.
   - "cover", "hero" and figure "src" are file names in THIS folder.
   - A figure whose file is missing hides itself.

   VIDEO FIGURES. A figure can be a video. Give "src" a list so the
   clip plays in every browser:
      { src: ["name.webm", "name.mp4"], caption: "..." }

   LIVE 3D MODEL. The Assembly section shows TurretASM.glb from this
   folder. To update it, export the assembly as GLB and run it through
   the same compression used here, then save it over that file:
      gltf-transform dedup   in.glb  a.glb
      gltf-transform weld    a.glb   b.glb
      gltf-transform resize  b.glb   c.glb --width 128 --height 128
      gltf-transform webp    c.glb   d.glb
      gltf-transform quantize d.glb  e.glb
      gltf-transform meshopt  e.glb  TurretASM.glb
   The SolidWorks export is about 39 MB, almost all of it surface-finish
   normal maps that are invisible at this size. The steps above bring it
   under 2 MB with every triangle intact.
   ============================================================ */
window.Portfolio = window.Portfolio || {};
window.Portfolio["computer-vision-turret"] = {

  title:   "Computer Vision Tracking Turret",
  kicker:  "Mechatronics and Controls",
  featured: false,

  blurb:   "A 3D printed two-axis turret that finds a yellow balloon with a webcam, tracks it under closed-loop control, and points a laser at it.",

  tagline: "A geared yaw stage, a servo pitch axis, and a vision loop that keeps a moving target centered.",

  cover:   "turret-cover.jpg",
  hero:    "turret-built.jpg",
  coverVideo: ["turret-hover.webm", "turret-hover.mp4"],

  tags:    ["Mechatronics", "Controls", "Computer Vision", "3D Printing"],

  spec: [
    ["Type",     "Two-axis tracking turret"],
    ["Team",     "Caitlin Fields and Kestin Kuhn"],
    ["Context",  "Circuits final project"],
    ["Yaw",      "Stepper through a 30:70 gear reduction"],
    ["Pitch",    "Servo on a bearing-supported trunnion"],
    ["Vision",   "Logitech C920, Processing Video Library"],
    ["Control",  "PD, proportional and derivative terms"],
    ["Status",   "Built and demonstrated"]
  ],

  links: [
    { label: "GitHub", href: "" }
  ],

  sections: [
    {
      id: "overview",
      heading: "Overview",
      body: [
        "The turret locates a yellow balloon with a webcam, drives two axes to put the target in the center of frame, and fires a laser pointer at it. The structure is entirely 3D printed, and the drive, sensing and control were built around parts available for a circuits course.",
        "A webcam feeds a Processing sketch that finds the balloon in the image. Processing sends the tracking error over serial to an Arduino, which drives a stepper for yaw and a servo for pitch. A second servo actuates the laser."
      ],
      figures: [
        { src: "turret-render-front.jpg", caption: "The CAD assembly from the front. The webcam, two ultrasonic sensors and the laser sit on the pitch head." },
        { src: "turret-render-side.jpg", caption: "From the side, showing the pitch trunnion and the yaw ring gear beneath it." }
      ]
    },

    {
      id: "assembly",
      heading: "Assembly",
      body: [
        "The model below is the CAD assembly. Drag to rotate it."
      ],
      model: {
        src: "TurretASM.glb",
        caption: "The turret assembly. Drag to rotate, click and scroll to zoom."
      }
    },

    {
      id: "mechanical",
      heading: "Mechanical Design",
      body: [
        "Yaw is driven by a stepper through a 30:70 gear reduction, which multiplies the stepper's torque and divides its step angle, so the pointing resolution is finer than the motor alone would give. The Arduino converts a commanded rotation into stepper revolutions using that ratio.",
        "Pitch runs on a servo mounted to a trunnion that rides on a bearing. The bearing carries the weight of the head, so the servo only has to supply torque to move it and holds no static load through its gear train."
      ],
      list: [
        "Every structural part printed, including the ring gear and the pinion.",
        "Bearing between the pitch head and the base so the servo bears no weight.",
        "Clearance holes designed into the base and the trunnion to route wiring internally.",
        "Hardware travel limits set in firmware so neither axis drives into its own structure."
      ],
      figures: [
        { src: ["turret-assembly.webm", "turret-assembly.mp4"], caption: "The assembly, showing the pitch trunnion and the yaw ring gear." },
        { src: ["turret-exploded.webm", "turret-exploded.mp4"], caption: "Exploded view of the printed parts, motors and sensor mounts." }
      ]
    },

    {
      id: "hardware",
      heading: "Hardware",
      body: [
        "Each component has one job, and the Arduino coordinates them."
      ],
      table: {
        head: ["Component", "Function"],
        rows: [
          ["Logitech C920 webcam", "Image feed used to locate the balloon"],
          ["Stepper motor and driver", "Yaw, driven as a two-phase bipolar motor"],
          ["Servo motor 1", "Pitch"],
          ["Servo motor 2", "Actuates the laser pointer"],
          ["Ultrasonic sensor", "Distance to the target"],
          ["Arduino", "Motor control, limits, sensor reads, serial link to Processing"]
        ]
      },
      figures: [
        { src: "wiring-diagram.jpg", caption: "Hardware layout. The Arduino drives the stepper driver and both servos and reads the ultrasonic sensor." }
      ]
    },

    {
      id: "vision",
      heading: "Finding the Balloon",
      body: [
        "Detection runs in Processing using its video library. The balloon is found by color, with no trained model involved. The sketch isolates yellow pixels in the frame, takes the centroid of that region as the target, and measures how far it sits from the center of the image. That offset is the error the controller works on.",
        "When no target is in frame, the turret runs a spiral search, sweeping outward across its travel until yellow appears, then handing over to the tracking loop."
      ]
    },

    {
      id: "control",
      heading: "Control Loop",
      body: [
        "Tracking uses a PD controller. The proportional term sets how hard the correction is applied for a given error, and the derivative term responds to how fast the error is changing, which damps the overshoot and oscillation that proportional control alone produces on a geared axis.",
        "The integral term was left out. Without it there is no accumulation of steady-state error, which keeps the loop simple and avoids wind-up while the turret is slewing across its travel to reacquire a target."
      ]
    },

    {
      id: "problems",
      heading: "Problems Found",
      body: [
        "Three issues came out of building and running it."
      ],
      list: [
        "The servo horn collided with the floor at the end of pitch travel, which set a limit on how far the head could tilt down.",
        "The drive gear slipped on the stepper shaft under load until the fit was corrected.",
        "Routing the wiring through the printed clearance holes was tight, and the harness had to be run before the head was closed up."
      ]
    },

    {
      id: "result",
      heading: "Result",
      body: [
        "The turret tracks a moving balloon and holds it near the center of frame, and the laser points where the camera is looking. It was built and demonstrated as a two-person circuits final project, covering the printed mechanical design, the motor and sensor wiring, and the vision and control software."
      ]
    }
  ]
};
