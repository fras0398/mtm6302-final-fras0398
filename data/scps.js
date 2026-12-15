/* ==========================================================================
   data/scps.js
   all 11 scp entries built directly from lucas's second document
   security clearance levels match the client brief without any changes
   ========================================================================== */

const SCP_DATABASE = [
  {
    id: "SCP-1025",
    number: "1025",
    nickname: "Encyclopedia of Common Diseases",
    objectClass: "Safe",
    minClearance: 1,
    isVisualHazard: false,
    imageUrl: "assets/scp-1025.svg",
    imageAlt: "Schematic of SCP-1025, a closed hardcover encyclopedia stored in a containment safe",
    imageCaption: "Hardcover Containment Volume",
    shortSummary: "Hardcover book inducing symptoms of any disease read inside its pages.",
    desktopSummary: "Hardcover book containing entries on common Earth diseases; reading an entry causes the reader to develop that disease within hours.",
    description: "SCP-1025 is a Safe-class SCP that resembles a hardcover book. Inside the book is every sort of common disease native to Earth. Upon reading about a certain disease, the subject experiences symptoms of that exact disease several hours after reading.",
    additionalNotes: [
      "Kept locked inside a password-protected containment safe when not part of an authorized test.",
      "Do not open the book or glance at any words inside its pages outside a valid test."
    ],
    restrictedDetails: {
      requiredLevel: 2,
      text: "Symptoms manifest even if the reader believes the book is fictional. Recovery staff must keep the cover pressed shut and avoid glancing at open pages."
    },
    safetyPlan: [
      "Do NOT open the book, and if SCP-1025 is currently open, close the book immediately without reading any part of it.",
      "If SCP-1025 has been brought out of its safe and is not being used in a valid test, report the incident right away.",
      "Stay stationed beside the book until it is retrieved by security personnel."
    ],
    recontainment: {
      canScientistRecontain: true,
      statusBadge: "SCIENTIST RE-CONTAINMENT AUTHORIZED",
      steps: [
        "Do not look at any of the words inside the book.",
        "Close the book completely.",
        "Place the book inside its designated containment safe.",
        "Lock the safe door using the authorized password."
      ],
      warningMessage: ""
    }
  },
  {
    id: "SCP-999",
    number: "999",
    nickname: "The Tickle Monster",
    objectClass: "Safe",
    minClearance: 1,
    isVisualHazard: false,
    imageUrl: "assets/scp-999.svg",
    imageAlt: "Schematic of SCP-999, a large translucent orange slime organism",
    imageCaption: "Amorphous Orange Slime Entity",
    shortSummary: "Docile orange slime blob that heals injuries and roams freely.",
    desktopSummary: "Sentient, affectionate mass of orange slime permitted to roam the facility; heals physical injuries on contact and must be sheltered during emergencies.",
    description: "SCP-999 is a Safe-class SCP that resembles a large blob of orange slime. It is a sentient being that heals physical injuries when approached with an injury, is adored by most staff, and is allowed to freely roam the facility.",
    additionalNotes: [
      "If you see SCP-999 roaming the facility under normal conditions, you are permitted to go up and interact with it.",
      "Should an emergency occur, SCP-999 must be returned to its chamber for its own safety."
    ],
    restrictedDetails: {
      requiredLevel: 2,
      text: "During site-wide breaches, SCP-999 must be secured inside its pen so its curiosity does not draw it toward active Keter containment zones."
    },
    safetyPlan: [
      "Do NOT use weapons or force; SCP-999 is docile and safe to approach.",
      "Should an emergency occur while SCP-999 is roaming, return it to its chamber for its own safety.",
      "Secure SCP-999's chamber door and proceed to the nearest personnel shelter."
    ],
    recontainment: {
      canScientistRecontain: true,
      statusBadge: "SCIENTIST RE-CONTAINMENT AUTHORIZED",
      steps: [
        "Collect approved food or sweets from the nearest supply or break station.",
        "Use the food to calmly lure SCP-999 back toward its containment chamber.",
        "Place the food inside the chamber and close the containment door once SCP-999 enters."
      ],
      warningMessage: ""
    }
  },
  {
    id: "SCP-087",
    number: "087",
    nickname: "The Stairwell",
    objectClass: "Euclid",
    minClearance: 2,
    isVisualHazard: false,
    imageUrl: "assets/scp-087.svg",
    imageAlt: "Schematic of SCP-087, an unlit concrete stairwell with a floating white face in the darkness",
    imageCaption: "Unlit Concrete Stairwell",
    shortSummary: "Unlit endless concrete stairwell housing a lethal floating face entity.",
    desktopSummary: "Ordinary concrete stairwell with a top door that locks behind entrants; unlit and seemingly endless, housing a floating white mask that terminates observers.",
    description: "SCP-087 is a Euclid-class SCP that resembles an ordinary concrete stairwell with a door at the top of it. Upon entering through the door, the door shuts behind you, leaving you forced to descend this dark stairwell, which by all accounts goes on forever.",
    additionalNotes: [
      "The stairwell has no lights, so a flashlight is provided when conducting authorized testing.",
      "After descending a few flights of stairs, a floating white mask resembling a human face appears staring back from the darkness; upon seeing this mask, the mask terminates the individual.",
      "SCP-087 cannot breach containment."
    ],
    restrictedDetails: {
      requiredLevel: 3,
      text: "Even high-intensity flashlights fail to illuminate more than 1.5 flights ahead inside SCP-087. Never enter without formal testing clearance and tethered communications."
    },
    safetyPlan: [
      "NOTE: SCP-087 is a fixed stairwell and cannot breach containment.",
      "Do NOT open or enter the top door of SCP-087 without authorized testing clearance and a flashlight.",
      "If the stairwell door is found unlocked or propped open, step back immediately and report it to Security.",
      "Never look at or approach the floating white mask inside the darkness."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "NON-BREACHING ANOMALY — NO RE-CONTAINMENT REQUIRED",
      steps: [],
      warningMessage: "SCP-087 cannot breach containment. Do NOT enter the stairwell. If the top access door is unlocked, report it to Security immediately."
    }
  },
  {
    id: "SCP-330",
    number: "330",
    nickname: "Take Only Two",
    objectClass: "Safe",
    minClearance: 2,
    isVisualHazard: false,
    imageUrl: "assets/scp-330.svg",
    imageAlt: "Schematic of SCP-330, a stainless-steel bowl of wrapped candies with a 'take no more than two please!!' note",
    imageCaption: "Stainless-Steel Candy Bowl",
    shortSummary: "Candy bowl that severs hands at the wrists if more than two are taken.",
    desktopSummary: "Stainless-steel bowl full of wrapped candy labelled 'take no more than two please!!' Taking 3 or more candies within 24 hours severs the taker's hands at the wrists.",
    description: "SCP-330 is a Safe-class SCP that takes the form of a stainless-steel bowl full of a varying amount of wrapped candy. On the front of the bowl is a note that reads 'take no more than two please!!' Taking 1 or 2 candies causes no harm, but taking 3 or more candies within a 24-hour period severs the person's hands at the wrists by an unknown force.",
    additionalNotes: [
      "The 2-candy limit applies across a rolling 24-hour period.",
      "Never touch the stainless-steel bowl itself and never reach your hand inside the bowl."
    ],
    restrictedDetails: {
      requiredLevel: 3,
      text: "The 24-hour counter tracks each person individually regardless of gloves, tongs, or indirect handling tools."
    },
    safetyPlan: [
      "NEVER touch the stainless-steel bowl and NEVER reach your hand inside the bowl.",
      "Never take or handle more than 2 candies within a 24-hour period.",
      "If you see any candy from SCP-330's chamber outside the chamber that is not being used for a cross-test, report it immediately.",
      "Stay by the stray candy until Security arrives to claim it."
    ],
    recontainment: {
      canScientistRecontain: true,
      statusBadge: "CONDITIONAL TEST SPILL PROCEDURE (AT YOUR OWN RISK)",
      steps: [
        "If stray candy is found outside the chamber outside a valid test, do NOT pick it up—report it and guard it until Security arrives.",
        "If you are running a test and several pieces of SCP-330 spill out of the bowl, you may replace the candies, however you do so at your own risk (do not exceed 2 candies per 24 hours).",
        "NEVER touch the bowl, and NEVER reach your hand inside the bowl."
      ],
      warningMessage: ""
    }
  },
  {
    id: "SCP-008",
    number: "008",
    nickname: "The Zombie Plague",
    objectClass: "Euclid",
    minClearance: 3,
    isVisualHazard: false,
    imageUrl: "assets/scp-008.svg",
    imageAlt: "Biohazard symbol representing SCP-008 infectious virus containment",
    imageCaption: "Biohazard Pathogen Containment",
    shortSummary: "Lethal infectious virus causing motor loss, organ failure, and reanimation.",
    desktopSummary: "Contagious virus causing flu-like symptoms and poor motor skills 3 hours after infection, followed by organ failure and fluid-borne reanimation.",
    description: "SCP-008 is a Euclid-class SCP that takes the form of a virus. Three hours after a person is infected, symptoms kick in—most visibly poor bodily motor skills and flu-like symptoms—before the body shuts down internally due to organ failure.",
    additionalNotes: [
      "Infected victims eventually become an instance of SCP-008 and spread the virus through any and all bodily fluids.",
      "If you come into contact with an instance of SCP-008, do NOT exit the shelter when the all-clear is given—wait inside for a Hazmat team to assess you."
    ],
    restrictedDetails: {
      requiredLevel: 4,
      text: "Any breach in Sector 008 triggers automatic positive-pressure airlock seals. Exposed staff must undergo mandatory Hazmat quarantine evaluation."
    },
    safetyPlan: [
      "If SCP-008 breaches containment and you are near 008's chamber or have seen an instance of 008, move quickly to the nearest shelter.",
      "Report any sighting of an SCP-008 instance to Security immediately and avoid all bodily fluids.",
      "If you come into contact with an instance of 008, proceed to the nearest shelter as per protocol and report your contact.",
      "If exposed, do NOT exit the shelter when the all-clear is given—wait inside for a Hazmat team to assess whether you have been infected."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (HAZMAT / MTF)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-008. Specialist Hazmat and MTF containment teams are required."
    }
  },
  {
    id: "SCP-035",
    number: "035",
    nickname: "The Possessive Mask",
    objectClass: "Keter",
    minClearance: 3,
    isVisualHazard: false,
    imageUrl: "assets/scp-035.svg",
    imageAlt: "Schematic of SCP-035, a porcelain comedy-tragedy mask secreting black liquid",
    imageCaption: "Porcelain Comedy/Tragedy Mask",
    shortSummary: "Sentient porcelain mask secreting black liquid with mind control.",
    desktopSummary: "Old porcelain mask that shifts between comedy and tragedy expressions while seeping black liquid; causes rapid host decay and controls nearby minds.",
    description: "SCP-035 is a Keter-class SCP that takes the form of an old porcelain mask capable of changing between a mask of comedy and a mask of tragedy. It is sentient but cannot move on its own besides its facial expressions, and an unknown black liquid constantly seeps out of its eyes and mouth.",
    additionalNotes: [
      "When SCP-035 changes its state, all visual records—including images, videos, and even illustrations of 035—change with it.",
      "The body of anyone who wears this mask decays at an incredibly fast rate.",
      "SCP-035 can control the mind of anyone it comes in contact with, even if the subject is a small distance away."
    ],
    restrictedDetails: {
      requiredLevel: 4,
      text: "Keep SCP-035 sealed inside its reinforced glass box at all times outside supervised testing with at least two armed guards present."
    },
    safetyPlan: [
      "If SCP-035 has breached containment and you are near 035's chamber, vacate the area or seek shelter immediately.",
      "If you see SCP-035, do NOT approach—head straight to the nearest shelter and report the sighting.",
      "Never touch the mask or the unknown black liquid seeping from its eyes and mouth.",
      "Report to guards immediately if you feel any urge to put the mask on."
    ],
    recontainment: {
      canScientistRecontain: true,
      statusBadge: "SCIENTIST RE-CONTAINMENT AUTHORIZED (2 GUARDS REQUIRED)",
      steps: [
        "Step 1: Make sure at least 2 guards watch you re-contain the SCP.",
        "Step 2: Wear protective gloves; do not touch any part of the mask or the black liquid with your skin.",
        "Step 3: Place the mask in its glass box and seal the door.",
        "Step 4: Leave the room. Report to the guards anytime if you feel the urge to put the mask on and they will come to assist."
      ],
      warningMessage: ""
    }
  },
  {
    id: "SCP-049",
    number: "049",
    nickname: "The Plague Doctor",
    objectClass: "Euclid",
    minClearance: 4,
    isVisualHazard: false,
    imageUrl: "assets/scp-049.svg",
    imageAlt: "Schematic of SCP-049, a humanoid entity resembling a medieval plague doctor",
    imageCaption: "Medieval Plague Doctor Entity",
    shortSummary: "Humanoid in medieval plague doctor attire seeking to 'cure' the Pestilence.",
    desktopSummary: "Humanoid resembling a medieval plague doctor on a mission to cure the 'Pestilence'; his lethal 'cure' kills victims and reanimates them as 049-2 instances.",
    description: "SCP-049 is a Euclid-class SCP that resembles a medieval plague doctor. He claims he is on a constant mission to cure the world of a disease known as the 'Pestilence.' While there are no known symptoms of the Pestilence, operating on a victim always results in death, after which 049 can reanimate patients as servants known as 049-2 instances.",
    additionalNotes: [
      "SCP-049 is generally passive, however if he sees that someone has the Pestilence he will refuse re-containment in order to cure the patient.",
      "In most cases SCP-049 will not pay you any attention if you remain calm and show zero signs of illness."
    ],
    restrictedDetails: {
      requiredLevel: 5,
      text: "Any respiratory or flu-like symptoms can trigger SCP-049's surgical compulsion. Reanimated 049-2 instances must be neutralized by Security before containment teams approach."
    },
    safetyPlan: [
      "If you see SCP-049, do NOT panic; in most cases 049 will not pay you any attention.",
      "Do NOT show any signs of disease, as SCP-049 may mistake that for the Pestilence.",
      "Calmly make your way to the nearest shelter and do NOT open the shelter door until notified to do so.",
      "Notify Security departments immediately on SCP-049's exact location."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (SECURITY / MTF)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-049. Notify Security departments immediately."
    }
  },
  {
    id: "SCP-096",
    number: "096",
    nickname: "The Shy Guy",
    objectClass: "Euclid",
    minClearance: 4,
    isVisualHazard: true,
    imageUrl: null,
    imageAlt: "Visual hazard suppressed — SCP-096 face imagery is blocked to prevent lethal rage response",
    imageCaption: "IMAGE SUPPRESSED: VISUAL HAZARD",
    shortSummary: "Humanoid entity that enters an unstoppable lethal rage if its face is viewed.",
    desktopSummary: "Humanoid kept in a 5m x 5m x 5m windowless box; viewing its face directly or in an image enrages it until the viewer (096-1) is terminated.",
    description: "SCP-096 is a Euclid-class SCP that resembles a humanoid. If any person views 096's face or an image of 096's face, 096 becomes enraged and will not calm down until that person—declared 096-1—is terminated, whether by 096 or otherwise.",
    additionalNotes: [
      "Kept in a 5m-5m-5m box with no windows to prevent anyone from accidentally seeing its face.",
      "Personnel conducting a test on SCP-096 must wear scrambler goggles at all times, which distort and erase 096's face from view so as not to enrage it.",
      "If you are not near SCP-096 in any way during a breach, you may proceed with testing however stay informed of 096's activity."
    ],
    restrictedDetails: {
      requiredLevel: 5,
      text: "SCP-096 runs at extreme speeds toward 096-1 targets. Never stand in open corridors during an active breach."
    },
    safetyPlan: [
      "Do NOT under any circumstances see SCP-096's face or any image of its face.",
      "If you are in the vicinity of SCP-096, get to the closest wall that is on a corner and face it; do NOT turn around until MTF gives the all-clear.",
      "Do NOT stand in an open area, as SCP-096 can run at incredibly fast speeds and accidentally run into you.",
      "If you hear 096 near you, report it immediately; if you reach a shelter, stay inside until MTF gives the all-clear (if you are nowhere near 096, you may continue testing while staying informed of its activity)."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (MTF SCRAMBLER UNIT)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-096. Mobile Task Force (MTF) with scrambler goggles is required."
    }
  },
  {
    id: "SCP-106",
    number: "106",
    nickname: "The Old Man",
    objectClass: "Keter",
    minClearance: 5,
    isVisualHazard: false,
    imageUrl: "assets/scp-106.svg",
    imageAlt: "Schematic of SCP-106 magnetically levitated containment chamber",
    imageCaption: "Magnetically Levitated Chamber",
    shortSummary: "Pitch-black WWI corpse entity that phases through floors into its pocket dimension.",
    desktopSummary: "Pitch-black World War 1 corpse entity kept in a magnetically levitated chamber; touching the ground allows it to teleport to the 106 dimension and breach.",
    description: "SCP-106 is a Keter-class SCP that resembles a pitch-black World War 1 corpse. Its chamber must be levitated using magnets at all times, because when 106 comes in contact with the ground, it can teleport to the 106 dimension and breach containment.",
    additionalNotes: [
      "If a person interacts with SCP-106, they have a high likelihood of being pushed into the 106 dimension.",
      "Accounts of the 106 dimension vary depending on the report, but most describe a shadowy wasteland filled with black rock.",
      "There is a small chance of freedom from the 106 dimension, however the odds are slim; exiting the 106 dimension puts you in a random location within the facility."
    ],
    restrictedDetails: {
      requiredLevel: 5,
      text: "Ensure magnetic suspension generators remain on redundant backup power at all times to prevent floor contact."
    },
    safetyPlan: [
      "If SCP-106 breaches containment, find shelter immediately.",
      "Once inside a shelter, stay well away from any windows the shelter door might have.",
      "If you see SCP-106, immediately run in the opposite direction and avoid all physical contact.",
      "Once you have reached safety, report SCP-106's location to Security immediately."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (MTF / MAGNETIC CONTAINMENT)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-106. Specialized MTF response is mandatory."
    }
  },
  {
    id: "SCP-610",
    number: "610",
    nickname: "The Flesh That Hates",
    objectClass: "Keter",
    minClearance: 5,
    isVisualHazard: false,
    imageUrl: "assets/scp-610.svg",
    imageAlt: "Schematic of SCP-610 cryogenic bio-containment mass",
    imageCaption: "Cryogenic Bio-Containment Cell",
    shortSummary: "Infectious biological flesh mass kept cryogenically frozen.",
    desktopSummary: "Biological organism resembling a large pile of flesh that infects any organism or environment it touches; kept cryogenically frozen in its cell.",
    description: "SCP-610 is a Keter-class SCP that resembles a large pile of flesh. It is a biological organism that infects any other biological organism it comes in contact with, as well as the surrounding environment, causing infected victims to eventually become part of 610.",
    additionalNotes: [
      "SCP-610 is extremely dangerous and can only be tested on by the highest-ranking members of the Foundation.",
      "Kept cryogenically frozen in its containment cell to prevent any of it from breaching containment."
    ],
    restrictedDetails: {
      requiredLevel: 5,
      text: "Any personnel with suspected skin or environmental exposure must remain isolated outside shared shelters for Hazmat thermal inspection."
    },
    safetyPlan: [
      "If you are running a test and SCP-610 breaches containment, terminate the test immediately and make your way to the nearest shelter.",
      "If you are not near its containment cell, quickly move to the nearest shelter and wait for the Site Director to give the all-clear.",
      "If you see SCP-610, report it immediately; inside a shelter, do NOT open the door for anyone—let the Hazmat crew come to you to check for infection.",
      "CRITICAL: If you have touched any small amount of SCP-610—or if you see 610 and cannot find immediate shelter—do NOT seek shelter."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (HAZMAT / CRYOGENIC MTF)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-610. Sealed Hazmat and cryogenic MTF units are required."
    }
  },
  {
    id: "SCP-076-2",
    number: "076-2",
    nickname: "Able",
    objectClass: "Keter",
    minClearance: 5,
    isVisualHazard: false,
    imageUrl: "assets/scp-076-2.svg",
    imageAlt: "Schematic of SCP-076-1 stone cube containment and bladed weapon warning",
    imageCaption: "Stone Cube SCP-076-1 / Combat Entity",
    shortSummary: "Hyper-aggressive humanoid demi-god wielding a large sword.",
    desktopSummary: "Aggressive humanoid demi-god contained inside stone cube SCP-076-1; withstands .50-calibre bullets, moves at extreme speeds, and wields a large sword.",
    description: "SCP-076-2 is a Keter-class SCP that resembles a humanoid and is by all definitions a demi-god. It is contained within a stone cube known as SCP-076-1, which studies show has existed on Earth for at least 10,000 years.",
    additionalNotes: [
      "Incredibly aggressive toward humans and requires a high rank to test on.",
      "Can tank many bullets shot from a .50-calibre gun, moves at incredibly fast speeds, and wields a large sword as a weapon."
    ],
    restrictedDetails: {
      requiredLevel: 5,
      text: "Standard small-arms fire is ineffective against SCP-076-2. Evacuate immediately and stay silent if hiding nearby."
    },
    safetyPlan: [
      "If you are running a test and SCP-076-2 breaches, terminate the test immediately and make your way to the nearest shelter.",
      "If you are not near 076's chamber, find shelter as soon as possible and stay away from any windows the shelter has.",
      "If you are near 076's chamber when it breaches, run as fast as possible to the nearest shelter—or if no shelter is available, find a place to hide.",
      "If you see SCP-076-2, do NOT make a sound; once you believe 076-2 is out of earshot, report its location to Security."
    ],
    recontainment: {
      canScientistRecontain: false,
      statusBadge: "SPECIALIST TEAM REQUIRED (HEAVY MTF COMBAT UNIT)",
      steps: [],
      warningMessage: "Do NOT under any circumstances attempt to re-contain SCP-076-2. Heavy MTF combat intervention is required."
    }
  }
];
