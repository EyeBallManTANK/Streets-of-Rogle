/*
Streets of Wordle Character.js


id: name but without spaces
name: name but actually
image: the image of the character
endurance: ?/4
speed: ?/4
melee: ?/4
firearms: ?/4
Playable: if character is actually playable (true/false)
SuperSpecial: If character requires super special mutator (true/false)

EXTRA INFO
traits: ingame traits they have
bio: in game bio
mayorDialog: if they are a special case and deserve different dialog than basic otherwise left blank

Sorted By:
  Starter
  Unlockable
  DLC
  NPC

*/

const CHARACTERS = [

// Starter

  {
    id: "doctor",
    name: "Doctor",
    image: "doctor.png",
    endurance: 2,
    speed: 2,
    melee: 1,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Pacifist", "Medical Professional"],
    bio: "A sworn pacifist armed with a Chloroform Hankie and Tranquilizer Gun. Can knock out targets silently from behind and patch up allies for free.",
    mayorDialog: ""
  },
  {
    id: "gangster-crepe",
    name: "Gangster (Crepe)",
    image: "gangster-crepe.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Blahd Basher", "Team Building Expert"],
    bio: "Blue-clad street enforcer locked in an endless turf war with the Blahds. Fellow Crepes will gladly follow you into battle for free.",
    mayorDialog: ""
  },
  {
    id: "hacker",
    name: "Hacker",
    image: "hacker.png",
    endurance: 1,
    speed: 3,
    melee: 1,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Tech Expert"],
    bio: "Fragile in a fistfight, lethal with a laptop. Remotely hijacks computers, turrets, safes, and TVs from across the room.",
    mayorDialog: ""
  },
  {
    id: "slum-dweller",
    name: "Slum Dweller",
    image: "slum-dweller.png",
    endurance: 2,
    speed: 2,
    melee: 1,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["None"],
    bio: "A scrappy underdog with no starting traits and nowhere to go but up. Master the fundamentals—and survive long enough to go Upper-Crusty.",
    mayorDialog: ""
  },
  {
    id: "soldier",
    name: "Soldier",
    image: "soldier.png",
    endurance: 2,
    speed: 2,
    melee: 3,
    firearms: 4,
    playable: true,
    superSpecial: false,
    traits: ["Modern Warfarer"],
    bio: "Heavy-hitting Resistance trooper packing a Machinegun, grenades, and mines. Runs out of combat to regenerate health like an action hero.",
    mayorDialog: ""
  },
  {
    id: "thief",
    name: "Thief",
    image: "thief.png",
    endurance: 1,
    speed: 4,
    melee: 2,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Honor Among Thieves", "Slippery Target", "Suspicious"],
    bio: "Fleet-footed burglar built for sneaking, pickpocketing, and disappearing through windows before anyone notices their safe is empty.",
    mayorDialog: ""
  },

// UNLOCKABLE

  {
    id: "assassin",
    name: "Assassin",
    image: "assassin.png",
    endurance: 1,
    speed: 4,
    melee: 1,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Camouflage", "Backstabber"],
    bio: "Glass-cannon infiltrator who vanishes with Camouflage and ends fights in one clean knife strike from behind.",
    mayorDialog: ""
  },
  {
    id: "bartender",
    name: "Bartender",
    image: "bartender.png",
    endurance: 3,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Charismatic", "Serve Drinks", "Team Building Expert"],
    bio: "Everyone loves the bartender. Hands out cocktails to turn hostile locals friendly and keeps a trusty Shotgun behind the bar.",
    mayorDialog: ""
  },
  {
    id: "cannibal",
    name: "Cannibal",
    image: "cannibal.png",
    endurance: 2,
    speed: 2,
    melee: 3,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Strict Cannibal", "Cannibalize"],
    bio: "Regenerates health by dining on fallen foes instead of regular food. Surprisingly polite company as long as no one watches you eat.",
    mayorDialog: ""
  },
  {
    id: "comedian",
    name: "Comedian",
    image: "comedian.png",
    endurance: 1,
    speed: 2,
    melee: 2,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Joke", "Charismatic"],
    bio: "Armed with a killer tight five. A good joke wins loyal crowds; a bad one starts a barroom brawl.",
    mayorDialog: ""
  },
  {
    id: "cop",
    name: "Cop",
    image: "cop.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["The Law"],
    bio: "Beat officer sworn to uphold the peace—or bend it. Handcuffs rule-breakers with ease, though arresting innocents costs XP.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... if a cop can even eat them without breaking department policy."
  },
  {
    id: "firefighter",
    name: "Firefighter",
    image: "firefighter.png",
    endurance: 3,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Team Building Expert", "Fireproof Skin"],
    bio: "Blazes through hazards with a heavy Fire Axe and pressurized Water Cannon that blasts away flames and enemies alike.",
    mayorDialog: ""
  },
  {
    id: "gangster-blahd",
    name: "Gangster (Blahd)",
    image: "gangster-blahd.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Crepe Crusher", "Team Building Expert"],
    bio: "Red-clad rival to the Crepes. Recruits fellow Blahds to back you up and earns extra XP for cleaning out blue territory.",
    mayorDialog: ""
  },
  {
    id: "gorilla",
    name: "Gorilla",
    image: "gorilla.png",
    endurance: 4,
    speed: 4,
    melee: 4,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Vocally Challenged", "Primal Lunge"],
    bio: "Escaped lab primate with terrifying speed and bone-crushing fists. Terrible with guns and words—great at smashing scientists.",
    mayorDialog: ""
  },
  {
    id: "investment-banker",
    name: "Investment Banker",
    image: "investment-banker.png",
    endurance: 2,
    speed: 3,
    melee: 3,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Addict", "Drug-a-lug", "Longer Status Effects", "Shrewd Negotiator"],
    bio: "High-rolling finance bro swimming in cash and chasing the next fix. Needs regular doses to avoid brutal withdrawal crashes.",
    mayorDialog: ""
  },
  {
    id: "jock",
    name: "Jock",
    image: "jock.png",
    endurance: 4,
    speed: 3,
    melee: 4,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Computer Illiterate", "Loud"],
    bio: "All brawn, zero subtlety. Charges straight through walls and crowds like a linebacker—just don't ask them to operate a computer.",
    mayorDialog: ""
  },
  {
    id: "mobster",
    name: "Mobster",
    image: "mobster.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Friend of the Family", "Team Building Expert"],
    bio: "Smooth-talking syndicate operator who shakes down shopkeepers for protection money and rallies fellow wiseguys on demand.",
    mayorDialog: ""
  },
  {
    id: "robot",
    name: "Robot",
    image: "robot.png",
    endurance: 3,
    speed: 4,
    melee: 4,
    firearms: 4,
    playable: true,
    superSpecial: false,
    traits: ["Electronic", "Rechargeable", "Power Sap"],
    bio: "Overclocked automaton that saps electronics to stay alive. Speed, Melee, and Firearms are Rechargeable—normalized here at full charge (4).",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... assuming a robot can even eat them."
  },
  {
    id: "scientist",
    name: "Scientist",
    image: "scientist.png",
    endurance: 1,
    speed: 2,
    melee: 1,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Tech Expert"],
    bio: "Chaos in a lab coat. Carries a Research Gun, Shrink Ray, and Freeze Ray to turn every mission into a wildly unethical experiment.",
    mayorDialog: ""
  },
  {
    id: "shapeshifter",
    name: "Shapeshifter",
    image: "shapeshifter.png",
    endurance: 1,
    speed: 4,
    melee: 1,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Possess", "Wanted", "Diminutive", "Antisocial"],
    bio: "A pink, body-snatching menace hated on sight in its true form. Slip inside an unsuspecting NPC to borrow their identity and gear.",
    mayorDialog: ""
  },
  {
    id: "shopkeeper",
    name: "Shopkeeper",
    image: "shopkeeper.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 4,
    playable: true,
    superSpecial: false,
    traits: ["None"],
    bio: "Sharp-shooting merchant who knows the price of everything—and isn't afraid to drop a Shotgun round on sticky-fingered browsers.",
    mayorDialog: ""
  },
  {
    id: "slavemaster",
    name: "Slavemaster",
    image: "slavemaster.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Enslave", "Ideological Clash", "Team Building Expert", "Poor Hand-Eye Coordination"],
    bio: "Cruel hustler wielding explosive Slave Helmets to build an unwilling squad. Most citizens despise them on principle.",
    mayorDialog: ""
  },
  {
    id: "vampire",
    name: "Vampire",
    image: "vampire.png",
    endurance: 2,
    speed: 4,
    melee: 3,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Bite", "Jugularious", "Camera Shy", "Cologne", "Werewolf A-were-ness"],
    bio: "Fast, stylish creature of the night who drinks necks to recover health and slips past security cameras unseen.",
    mayorDialog: ""
  },
  {
    id: "werewolf",
    name: "Werewolf",
    image: "werewolf.png",
    endurance: 1,
    speed: 1,
    melee: 1,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Werewolf Transformation", "Antisocial", "Sucker", "Skinny Nerdlinger", "Ham Sandwich"],
    bio: "Meek in human form—normalized here to its 1/1/1/1 baseline—until the moon-fueled rage unleashes a blistering, claw-swiping beast.",
    mayorDialog: ""
  },
  {
    id: "wrestler",
    name: "Wrestler",
    image: "wrestler.png",
    endurance: 4,
    speed: 1,
    melee: 4,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Tank-Like", "Loud", "Computer Illiterate"],
    bio: "Slow, loud ring champion built like a brick wall. Tosses enemies and furniture across rooms with sheer grappling power.",
    mayorDialog: ""
  },
  {
    id: "zombie",
    name: "Zombie",
    image: "zombie.png",
    endurance: 1,
    speed: 1,
    melee: 3,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Zombiism", "Army of Five", "Fair Game", "Vocally Challenged"],
    bio: "Shambling undead outbreak starter. Spreads infection with Zombie Phlegm to overwhelm entire districts with a groaning horde.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... honestly, as long as it doesn't eat us, I guess."
  },


// DLC

  {
    id: "alien",
    name: "Alien",
    image: "alien.png",
    endurance: 3,
    speed: 3,
    melee: 1,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Vocally Challenged", "Slippery Target", "Fireproof Skin", "Mind Control"],
    bio: "Extraterrestrial puppeteer whose Near-Harmless combat stats (normalized to 1/1) rarely matter when you can mind-control everyone else.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... if it even knows what a bacon cheeseburger is."
  },
  {
    id: "bouncer",
    name: "Bouncer",
    image: "bouncer.png",
    endurance: 4,
    speed: 2,
    melee: 3,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Bodyguard", "Tank-Like", "No In-Fighting", "Disturbing Facial Expressions"],
    bio: "Stoic club muscle tasked with keeping a touring Musician alive across every floor—knocking heads with fists and ground stomps.",
    mayorDialog: ""
  },
  {
    id: "courier",
    name: "Courier",
    image: "courier.png",
    endurance: 2,
    speed: 4,
    melee: 2,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Roller Skates", "Delivery App"],
    bio: "High-velocity parcel runner carving corners against the clock. Roller Skates movement speed is normalized to 4 on the clue scale.",
    mayorDialog: ""
  },
  {
    id: "demolitionist",
    name: "Demolitionist",
    image: "demolitionist.png",
    endurance: 2,
    speed: 2,
    melee: 2,
    firearms: 2,
    playable: true,
    superSpecial: false,
    traits: ["Blaster Survivor", "Master of Disaster", "Tech Expert"],
    bio: "Balanced explosives enthusiast armed with a Bomb Processor and Remote Trigger. Turns stubborn walls—and entire buildings—into rubble.",
    mayorDialog: ""
  },
  {
    id: "goon",
    name: "Goon",
    image: "goon.png",
    endurance: 2,
    speed: 2,
    melee: 3,
    firearms: 3,
    playable: true,
    superSpecial: false,
    traits: ["Wrong Building", "No In-Fighting"],
    bio: "Hired building guard paid to stand by the door and throw out trespassers. Tougher than he looks and loyal to the paycheck.",
    mayorDialog: ""
  },
  {
    id: "mech-pilot",
    name: "Mech Pilot",
    image: "mech-pilot.png",
    endurance: 1,
    speed: 4,
    melee: 1,
    firearms: 1,
    playable: true,
    superSpecial: false,
    traits: ["Ride Mech", "Bulky (in Mech)"],
    bio: "Uses on-foot baseline stats (1/4/1/1) here—fragile outside the cockpit, devastating once buckled into a laser-armed mini-mech.",
    mayorDialog: ""
  },

// SUPER SPECIAL

  {
    id: "supercop",
    name: "Supercop",
    image: "supercop.png",
    endurance: 4,
    speed: 3,
    melee: 3,
    firearms: 4,
    playable: true,
    superSpecial: true,
    traits: ["The Law", "Super Special: No Innocent-Arrest Penalty"],
    bio: "Heavily armored riot enforcer unlocked by finishing the Cop's Big Quest. Starts from 1-1 only with the Super Special Abilities mutator.",
    mayorDialog: ""
  },
  {
    id: "supergoon",
    name: "Supergoon",
    image: "supergoon.png",
    endurance: 3,
    speed: 3,
    melee: 3,
    firearms: 4,
    playable: true,
    superSpecial: true,
    traits: ["Wrong Building", "No In-Fighting", "Super Special: Upgraded Goon"],
    bio: "Elite Uptown security variant unlocked via the Goon's Big Quest. Selectable from 1-1 only with the Super Special Abilities mutator.",
    mayorDialog: ""
  },
  {
    id: "upper-cruster",
    name: "Upper-Cruster",
    image: "upper-cruster.png",
    endurance: 3,
    speed: 3,
    melee: 1,
    firearms: 1,
    playable: true,
    superSpecial: true,
    traits: ["Upper-Crusty", "Super Studious", "Jack of Extra Trades", "Potential To Not Suck"],
    bio: "Pampered elite unlocked via the Slum Dweller's Big Quest. Protected by Supercops—playable from 1-1 with the Super Special Abilities mutator.",
    mayorDialog: ""
  },

// NPC

  {
    id: "butler-bot",
    name: "Butler Bot",
    image: "butler-bot.png",
    endurance: 4,
    speed: 4,
    melee: 1,
    firearms: 1,
    playable: false,
    superSpecial: false,
    traits: ["Tank-Like", "Electronic", "Invincible"],
    bio: "Unkillable War Zone janitor bot that tidies up chaos without blinking. Internal Endurance of 91 is capped to 4 on the clue scale.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... if a butler bot can even eat them."
  },
  {
    id: "clerk",
    name: "Clerk",
    image: "clerk.png",
    endurance: 1,
    speed: 2,
    melee: 1,
    firearms: 3,
    playable: false,
    superSpecial: false,
    traits: ["None"],
    bio: "Green-uniformed desk worker running banks, hotels, and clinics across the city. Polite until you step behind the counter.",
    mayorDialog: ""
  },
  {
    id: "cop-bot",
    name: "Cop Bot",
    image: "cop-bot.png",
    endurance: 1,
    speed: 1,
    melee: 3,
    firearms: 4,
    playable: false,
    superSpecial: false,
    traits: ["The Law", "Electronic"],
    bio: "Automated patrol unit enforcing city law with ruthless accuracy and zero sense of humor. Vulnerable to hackers and EMPs.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... assuming a cop bot can even eat them without short-circuiting."
  },
  {
    id: "drug-dealer",
    name: "Drug Dealer",
    image: "drug-dealer.png",
    endurance: 2,
    speed: 4,
    melee: 2,
    firearms: 2,
    playable: false,
    superSpecial: false,
    traits: ["Drug-a-lug"],
    bio: "Blue-hoodied street vendor peddling questionable syringes and pills. Quick to flee—or inject themselves with something wild—in a fight.",
    mayorDialog: ""
  },
  {
    id: "ghost",
    name: "Ghost",
    image: "ghost.png",
    endurance: 1,
    speed: 1,
    melee: 3,
    firearms: 1,
    playable: false,
    superSpecial: false,
    traits: ["Intangible"],
    bio: "Haunting cemetery spirit that drifts right through solid walls. Standard weapons pass straight through it—bring a Ghost Gibber.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... if it can even eat a bacon cheeseburger without it falling right through."
  },
  {
    id: "killer-robot",
    name: "Killer Robot",
    image: "killer-robot.png",
    endurance: 4,
    speed: 4,
    melee: 4,
    firearms: 4,
    playable: false,
    superSpecial: false,
    traits: ["Tank-Like", "Electronic", "Disaster Boss"],
    bio: "Towering disaster menace packing a rocket launcher and 1,000 HP. Internal ratings of 91 are capped to 4 on the clue scale.",
    mayorDialog: "Hopefully they don't get corrupted by bacon cheeseburgers... if a killer robot can even eat them. Mostly hoping it stops firing rockets."
  },
  {
    id: "mayor",
    name: "Mayor",
    image: "mayor.png",
    endurance: 4,
    speed: 3,
    melee: 1,
    firearms: 1,
    playable: false,
    superSpecial: false,
    traits: ["Upper-Crusty"],
    bio: "Corrupt ruler of the city holed up in Mayor Village behind armies of Supercops. Swipe the Mayor's Hat—or win the election—to end the run.",
    mayorDialog: "Wait... the Mayor was already corrupted by bacon cheeseburgers! I guess we just hope he doesn't get corrupted again?"
  },
  {
    id: "musician",
    name: "Musician",
    image: "musician.png",
    endurance: 2,
    speed: 3,
    melee: 1,
    firearms: 2,
    playable: false,
    superSpecial: false,
    traits: ["Team Building Expert"],
    bio: "Club-hopping performer carrying a guitar case and a crowd of fans. Often protected by a very stressed-out Bouncer.",
    mayorDialog: ""
  },
  {
    id: "office-drone",
    name: "Office Drone",
    image: "office-drone.png",
    endurance: 1,
    speed: 2,
    melee: 1,
    firearms: 3,
    playable: false,
    superSpecial: false,
    traits: ["Team Building Expert"],
    bio: "Tired corporate worker shuffling between cubicles and coffee machines. Remarkably open to bribes involving cigarettes during elections.",
    mayorDialog: ""
  },
  {
    id: "resistance-leader",
    name: "Resistance Leader",
    image: "resistance-leader.png",
    endurance: 2,
    speed: 3,
    melee: 1,
    firearms: 2,
    playable: false,
    superSpecial: false,
    traits: ["None"],
    bio: "Coordinator of the underground rebellion at the Home Base. Always ready to brief the next agent heading down into the Slums.",
    mayorDialog: ""
  },
  {
    id: "slave",
    name: "Slave",
    image: "slave.png",
    endurance: 3,
    speed: 3,
    melee: 1,
    firearms: 2,
    playable: false,
    superSpecial: false,
    traits: ["Team Building Expert"],
    bio: "Captive fitted with an explosive collar by a Slavemaster. Freeing them removes the threat—and usually wins you a grateful ally.",
    mayorDialog: ""
  },
  {
    id: "worker",
    name: "Worker",
    image: "worker.png",
    endurance: 2,
    speed: 2,
    melee: 3,
    firearms: 1,
    playable: false,
    superSpecial: false,
    traits: ["None"],
    bio: "Hard-hatted Industrial laborer who swings a mean wrench and keeps generators humming—until the Resistance breaks in.",
    mayorDialog: ""
  }
];
