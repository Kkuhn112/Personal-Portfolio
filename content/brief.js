/* ============================================================
   BRIEF PORTFOLIO
   ------------------------------------------------------------
   The short export: three projects, with a paragraph each.
   This is the only file you need to edit to change it.

   To swap a project, change the "slug" to any folder name in
   /content. The title, kicker and cover image are read from that
   project's own project.js, so they never go out of sync.

   To reorder, move the blocks around.

   Each project answers the same four questions, in this order:
     why      why the project is worth your attention
     found    what the work actually turned up
     tools    what it taught you to use
     path     why it matters to where you are going

   Keep each one to a short paragraph. The point of this document
   is that it can be read in about two minutes.
   ============================================================ */
window.PORTFOLIO_BRIEF = {

  intro: "Three projects: a spacecraft structure carried from requirements to drawings, " +
         "production hardware built for a working factory floor, and a robot assembled and " +
         "programmed end to end. Full write-ups for these and the rest are at kestinkuhn.com.",

  projects: [
    {
      slug: "crius-cubesat",

      why: "A 3U spacecraft primary structure carried from the CubeSat Design Specification " +
           "through trade studies and detail design to static and dynamic analysis and drawings " +
           "a shop could cut. Designed to a 1.4 working factor of safety with a separate " +
           "simulation factor of 2, as a ground demonstrator with no flight qualification claimed.",

      found: "Analysis and machining review both changed the design. Threads moved off the thin " +
             "6061 panels and into custom nut plates, because a 2-56 screw in thin aluminum makes " +
             "a fastener-limited joint. The first pocketing pass removed material along the load " +
             "paths, and the static results showed where to put it back.",

      tools: "SolidWorks modeling with static and dynamic simulation across 20 to 2000 Hz, design " +
             "for manufacturing against 3-axis milling, and formal trade study method. Design " +
             "margin and model uncertainty are carried as separate numbers.",

      path: "Spacecraft structures are the work I want to do. The project set how I use analysis: " +
            "to drive design decisions, and to state which parts of a design are established and " +
            "which are still assumed."
    },

    {
      slug: "automated-cnc-part-extraction",

      why: "Hardware I designed, built and deployed on a live production floor. An operator " +
           "normally reaches into the turning center to clear every finished part before the next " +
           "cycle starts. This attachment does it automatically, inside the existing process.",

      found: "The constraints came from the machine and the environment: a tight work envelope, " +
             "repeatable gripping, and continuous cutting fluid, which drove the material to " +
             "chemical-resistant carbon fiber. It reduced idle time between parts and improved " +
             "production consistency.",

      tools: "CAD built around a measured machine envelope, material selection for a chemical " +
             "environment, and additive manufacturing used for production hardware.",

      path: "It is the clearest evidence I have of designing hardware that runs in production. " +
            "Manufacturing constraints now shape my design decisions from the start."
    },

    {
      slug: "parol6-robotic-arm",

      why: "A six-axis manipulator I kitted, assembled, calibrated, wired and commissioned, then " +
           "ran with motion software I wrote. One machine covering the mechanical, electrical and " +
           "software work.",

      found: "Reliable motion depended on printed-part tolerances, belt alignment, serviceable " +
             "joints, and getting the motors, drivers and reference switches into one coherent " +
             "control loop. The kinematics were the straightforward part.",

      tools: "Python, forward and inverse kinematics across six joints, Cartesian motion control, " +
             "a serial interface to the motion controller, stepper drives and pneumatic actuation.",

      path: "Spacecraft mechanisms combine mechanical, electrical and software design. Building " +
            "all three on one machine showed where those boundaries cause problems."
    }
  ]
};
