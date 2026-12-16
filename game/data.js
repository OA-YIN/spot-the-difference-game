"use strict";
/* ============================================================
   Level + difficulty data for Spot the Difference.
   Difference coordinates live in the shared 800x600 SVG
   viewBox space; r is the tap-target radius before the
   difficulty radius scale is applied. Every level has
   exactly nine differences, mirrored by scenes.js.
   ============================================================ */

const VIEW_W = 800, VIEW_H = 600;

const LEVELS = [
  {
    id: "cafe", name: "Cozy Café", tagline: "Level 1 · Gentle warm-up",
    challengeSeconds: 180,
    diffs: [
      { x: 150, y: 112, r: 50, desc: "The left hanging lamp is lit in A but dark in B" },
      { x: 255, y: 175, r: 46, desc: "A bird sits outside the window in A only" },
      { x: 485, y: 145, r: 64, desc: "The board says MENU in A and CAKE in B" },
      { x: 678, y: 125, r: 56, desc: "The wall clock shows a different time" },
      { x: 98,  y: 355, r: 50, desc: "The plant has pink flowers in A only" },
      { x: 360, y: 428, r: 44, desc: "The cup on the table changes colour" },
      { x: 622, y: 472, r: 60, desc: "A cat naps on the chair in A only" },
      { x: 321, y: 82,  r: 38, desc: "One bunting flag changes colour" },
      { x: 269, y: 425, r: 40, desc: "The book on the table changes colour" }
    ]
  },
  {
    id: "harbor", name: "Seaside Harbor", tagline: "Level 2 · A salty breeze",
    challengeSeconds: 165,
    diffs: [
      { x: 185, y: 115, r: 48, desc: "An extra seagull flies in A" },
      { x: 468, y: 205, r: 42, desc: "The flag on the mast changes colour" },
      { x: 395, y: 330, r: 68, desc: "The sail stripes change colour" },
      { x: 678, y: 175, r: 50, desc: "The lighthouse lamp is lit in A only" },
      { x: 155, y: 455, r: 64, desc: "The beach umbrella changes colour" },
      { x: 605, y: 515, r: 44, desc: "The bucket changes colour" },
      { x: 320, y: 535, r: 48, desc: "A crab visits the sand in A only" },
      { x: 486, y: 542, r: 38, desc: "The beach ball changes colour" },
      { x: 742, y: 512, r: 38, desc: "A starfish rests on the sand in A only" }
    ]
  },
  {
    id: "market", name: "Night Market", tagline: "Level 3 · Lantern light",
    challengeSeconds: 150,
    diffs: [
      { x: 128, y: 145, r: 56, desc: "The big lantern changes colour" },
      { x: 685, y: 90,  r: 52, desc: "The moon is full in A and crescent in B" },
      { x: 400, y: 225, r: 66, desc: "The stall sign changes its dish" },
      { x: 545, y: 150, r: 42, desc: "One string-light bulb is missing in B" },
      { x: 225, y: 320, r: 50, desc: "The balloon changes colour" },
      { x: 365, y: 475, r: 50, desc: "The bowl steams in A and has chillies in B" },
      { x: 630, y: 505, r: 58, desc: "A cat sits by the crates in A only" },
      { x: 140, y: 268, r: 52, desc: "The left stall awning changes colour" },
      { x: 688, y: 392, r: 46, desc: "The fruit in the crate changes" }
    ]
  },
  {
    id: "garden", name: "Sunny Garden", tagline: "Level 4 · Sharp eyes only",
    challengeSeconds: 135,
    diffs: [
      { x: 180, y: 120, r: 52, desc: "A kite flies in A only" },
      { x: 620, y: 150, r: 44, desc: "The butterfly changes colour" },
      { x: 300, y: 212, r: 48, desc: "The birdhouse roof changes colour" },
      { x: 560, y: 238, r: 58, desc: "Extra apples ripen on the tree in A" },
      { x: 120, y: 332, r: 52, desc: "The sunflower faces a different way" },
      { x: 722, y: 342, r: 48, desc: "A bee circles the hive in A only" },
      { x: 180, y: 502, r: 50, desc: "The watering can changes colour" },
      { x: 430, y: 522, r: 50, desc: "A frog sits on the lily pad in A only" },
      { x: 650, y: 452, r: 56, desc: "The bench cushion changes colour" }
    ]
  }
];

const DIFFICULTY = {
  relaxed:   { hints: 5, radiusScale: 1.25, countdown: false, timeBonusPerSec: 0 },
  normal:    { hints: 3, radiusScale: 1.0,  countdown: false, timeBonusPerSec: 1 },
  challenge: { hints: 2, radiusScale: 0.8,  countdown: true,  timeBonusPerSec: 2 }
};

const SCORING = {
  perFind: 100,
  streakStep: 10,
  mistake: -15,
  hint: -30
};
