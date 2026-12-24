// Streets of Wordle MAIN app.js
// by: Tate Lawson

(() => {
  "use strict";

  // just cookies
  const COOKIE_KEYS = {
    today: "SOWordle_today",
    stats: "SOWordle_stats",
    bests: "SOWordle_bests",
    discovered: "SOWordle_discovered",
    seenHelp: "SOWordle_seenHelp"
  };

  //If they don't have a specified dialog
  const DEFAULT_MAYOR_DIALOG =
    "Hopefully they don't get corrupted by bacon cheeseburgers like the last one...";

  // max guesses... duh
  const MAX_GUESSES = 6;

  // Day #1 epoch (YYYY, monthIndex 0–11, day) in local time.
  const EPOCH_LOCAL = { year: 2026, month: 11, day: 20 }; // 2026-12-20

  // the 7 main levels
  const FLOOR_LEVELS = {
    0: "Hideout",
    1: "Slums",
    2: "Industrial",
    3: "Park",
    4: "Downtown",
    5: "Uptown",
    6: "Mayor Village"
  };

  // Timings in ms for animations
  const STAT_REVEAL_MS = 240;
  const SECTION_GAP_MS = 320;
  const AFTER_ODOMETER_HOLD_MS = 650;

  // Colors for placeholders if PNG sprites are missing
  const AVATAR_PALETTES = [
    { bg: "#16243b", accent: "#38b6ff" },
    { bg: "#33141f", accent: "#ff3b9a" },
    { bg: "#2e240c", accent: "#ffd43b" },
    { bg: "#102b19", accent: "#39e75f" },
    { bg: "#281738", accent: "#c77dff" },
    { bg: "#2e1a10", accent: "#ff922b" }
  ];

  //turns each character into its id, and then the everything
  const CHARACTER_BY_ID = new Map(CHARACTERS.map((c) => [c.id, c]));

  //Sorts the characters into alphabetical order to show
  const SORTED_ROSTER = [...CHARACTERS].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  //State a big local collection for all sorts of information
  const state = {
    dateKey: "",
    puzzleNumber: 1,
    isTestRun: false, // True after clicking "Play Again" (won't affect streaks) for testing only
    target: null,
    today: {
      dateKey: "",
      guesses: [], // [{ id, level, floor, code, zone }]
      won: false,
      lost: false
    },
    stats: {
      played: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastWinDate: "",
      lastLossDate: ""
    },
    selectedId: null,
    isAnimating: false,
    revealTimers: [],
    endingTimers: [],
    countdownTimerId: null,
    toastTimerId: null,
    bests: {},
    discovered: new Set()
  };

  //gets every element from the html to be used in this
  const dom = {
    selectScreen: document.getElementById("select-screen"),
    hideoutBgImg: document.getElementById("hideout-bg-img"),
    statusBanner: document.getElementById("status-banner"),

    // Left pink box
    stEndurance: document.getElementById("st-endurance"),
    stSpeed: document.getElementById("st-speed"),
    stMelee: document.getElementById("st-melee"),
    stFirearms: document.getElementById("st-firearms"),
    stPlayable: document.getElementById("st-playable"),
    stSuper: document.getElementById("st-super"),
    leftTraits: document.getElementById("left-traits"),
    leftBio: document.getElementById("left-bio"),
    floorOdometer: document.getElementById("floor-odometer"),
    floorOdometerNum: document.getElementById("floor-odometer-num"),
    floorOdometerZone: document.getElementById("floor-odometer-zone"),
    floorBest: document.getElementById("floor-best"),

    // Center portrait, blue box, and buttons
    previewPortrait: document.getElementById("preview-portrait"),
    previewName: document.getElementById("preview-name"),
    rosterGrid: document.getElementById("roster-grid"),
    btnGuessSelected: document.getElementById("btn-guess-selected"),
    btnGuessRandom: document.getElementById("btn-guess-random"),
    // btnPlayAgain: document.getElementById("btn-play-again"), // Disabled for main game (testing only)
    btnCopyResults: document.getElementById("btn-copy-results"),
    victoryStrip: document.getElementById("victory-strip"),
    victoryStripMeta: document.getElementById("victory-strip-meta"),
    mayorEndurance: document.getElementById("mayor-endurance"),
    mayorSpeed: document.getElementById("mayor-speed"),
    mayorMelee: document.getElementById("mayor-melee"),
    mayorFirearms: document.getElementById("mayor-firearms"),
    mayorPlayable: document.getElementById("mayor-playable"),
    mayorSuper: document.getElementById("mayor-super"),
    mmayorEndurance: document.getElementById("mmayor-endurance"),
    mmayorSpeed: document.getElementById("mmayor-speed"),
    mmayorMelee: document.getElementById("mmayor-melee"),
    mmayorFirearms: document.getElementById("mmayor-firearms"),
    mmayorPlayable: document.getElementById("mmayor-playable"),
    mmayorSuper: document.getElementById("mmayor-super"),
    mstEndurance: document.getElementById("mst-endurance"),
    mstSpeed: document.getElementById("mst-speed"),
    mstMelee: document.getElementById("mst-melee"),
    mstFirearms: document.getElementById("mst-firearms"),
    mstPlayable: document.getElementById("mst-playable"),
    mstSuper: document.getElementById("mst-super"),

    // Yellow and orange Box
    guessesBody: document.getElementById("guesses-body"),
    guessesEmpty: document.getElementById("guesses-empty"),
    metaStreak: document.getElementById("meta-streak"),
    metaMaxStreak: document.getElementById("meta-max-streak"),
    metaDate: document.getElementById("meta-date"),
    metaCountdown: document.getElementById("meta-countdown"),

    //toast and victory
    toast: document.getElementById("toast"),
    victoryStripTitle: document.getElementById("victory-strip-title"),

    // Ending overlay
    endingOverlay: document.getElementById("ending-overlay"),
    endingStage: document.getElementById("ending-stage"),
    endingPortraitWrap: document.getElementById("ending-portrait-wrap"),
    endingPortrait: document.getElementById("ending-portrait"),
    endingMayorHat: document.getElementById("ending-mayor-hat"),
    endingHeadline: document.getElementById("ending-headline"),
    endingSubline: document.getElementById("ending-subline"),
    endingMissed: document.getElementById("ending-missed"),
    endingResultBox: document.getElementById("ending-result-box"),
    endingResultTitle: document.getElementById("ending-result-title"),
    endingResultMeta: document.getElementById("ending-result-meta"),
    btnEndingCopy: document.getElementById("btn-ending-copy"),
    btnEndingClose: document.getElementById("btn-ending-close"),
    // btnEndingPlayAgain: document.getElementById("btn-ending-play-again"), // Disabled for main game (testing only)
    infoPanel: document.getElementById("info-panel"),
    infoPortrait: document.getElementById("info-portrait"),
    btnInfoClose: document.getElementById("btn-info-close"),
    mobileCharStats: document.getElementById("mobile-char-stats"),

    // Header icons & overlays
    btnHelp: document.getElementById("btn-help"),
    helpOverlay: document.getElementById("help-overlay"),
    btnHelpClose: document.getElementById("btn-help-close"),
    btnHelpGotIt: document.getElementById("btn-help-got-it"),
    btnGuessesToggle: document.getElementById("btn-guesses-toggle"),
    guessesToggleBadge: document.getElementById("guesses-toggle-badge"),
    rightCol: document.getElementById("right-col"),
    guessesPanel: document.getElementById("guesses-panel"),
    btnGuessesClose: document.getElementById("btn-guesses-close"),
    guessesTitle: document.getElementById("guesses-title")
  };

  //Gets local date and returns in correct format
  function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  //Gets ysterdays datae "key"
  function getYesterdayKey(dateKey) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    date.setDate(date.getDate() - 1);
    return getLocalDateKey(date);
  }

  //gets today puzzle number using date
  function getPuzzleNumber(dateKey) {
    const [y, m, d] = dateKey.split("-").map(Number);
    const current = new Date(y, m - 1, d);
    const epoch = new Date(EPOCH_LOCAL.year, EPOCH_LOCAL.month, EPOCH_LOCAL.day);
    const diffDays = Math.round((current - epoch) / 86400000);
    return Math.max(1, diffDays + 1);
  }

  //Hast String helper function for getDailyMayor
  function hashString(input) {
    let hash = 2166136261;
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  //Gets todays Mayor
  function getDailyMayor(dateKey) {
    const seed = hashString(`streets-of-rogue-wordle:${dateKey}`);
    return CHARACTERS[seed % CHARACTERS.length];
  }

  //Gets Next Mayor attempt countdown
  function formatTimeToMidnight() {
    const now = new Date();
    const midnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0, 0, 0, 0
    );
    const totalSec = Math.max(0, Math.floor((midnight - now) / 1000));
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  }

  // Reads cookies from client
  function readCookieJson(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  // Writes cookies to client
  function writeCookieJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage failures (e.g., restricted private mode).
    }
  }

  // Gets local stats from cookies and puts them into appropiate spots
  function loadStats() {
    const saved = readCookieJson(COOKIE_KEYS.stats);
    if (!saved || typeof saved !== "object") {
      return {
        played: 0,
        wins: 0,
        currentStreak: 0,
        maxStreak: 0,
        lastWinDate: "",
        lastLossDate: ""
      };
    }
    return {
      played: Number(saved.played) || 0,
      wins: Number(saved.wins) || 0,
      currentStreak: Number(saved.currentStreak) || 0,
      maxStreak: Number(saved.maxStreak) || 0,
      lastWinDate: typeof saved.lastWinDate === "string" ? saved.lastWinDate : "",
      lastLossDate: typeof saved.lastLossDate === "string" ? saved.lastLossDate : ""
    };
  }

  // Gets todays info based on cookies
  function loadTodayState(dateKey) {
    const saved = readCookieJson(COOKIE_KEYS.today);
    if (!saved || saved.dateKey !== dateKey || !Array.isArray(saved.guesses)) {
      return { dateKey, guesses: [], won: false, lost: false };
    }
    const validGuesses = saved.guesses.filter(
      (entry) => entry && CHARACTER_BY_ID.has(entry.id)
    );
    const won = Boolean(saved.won);
    return {
      dateKey,
      guesses: validGuesses,
      won,
      lost: Boolean(saved.lost) || (!won && validGuesses.length >= MAX_GUESSES)
    };
  }

  //Writes the cookies for todays state
  function saveTodayState() {
    if (state.isTestRun) return;
    writeCookieJson(COOKIE_KEYS.today, state.today);
  }

  //Writes win cookies
  function recordWinStats() {
    if (state.isTestRun) return;
    if (state.stats.lastWinDate === state.dateKey) return;

    const continuesStreak = state.stats.lastWinDate === getYesterdayKey(state.dateKey);
    state.stats.played += 1;
    state.stats.wins += 1;
    state.stats.currentStreak = continuesStreak ? state.stats.currentStreak + 1 : 1;
    state.stats.maxStreak = Math.max(state.stats.maxStreak, state.stats.currentStreak);
    state.stats.lastWinDate = state.dateKey;

    writeCookieJson(COOKIE_KEYS.stats, state.stats);
  }

  //helper function to see if a character has been guessed
  function getGuessedIdSet() {
    return new Set(state.today.guesses.map((g) => g.id));
  }

  //helper function Gets the actuall id of the guess
  function getGuessEntryById(id) {
    return state.today.guesses.find((g) => g.id === id) || null;
  }

  // Loads characters information if they have been guessed from the cookies
  function loadDiscovered() {
    const saved = readCookieJson(COOKIE_KEYS.discovered);
    const set = new Set();
    if (Array.isArray(saved)) {
      saved.forEach((id) => {
        if (CHARACTER_BY_ID.has(id)) set.add(id);
      });
    }
    // Seed from existing bests & today's guesses so already-guessed characters stay unlocked
    Object.keys(state.bests).forEach((id) => {
      if (CHARACTER_BY_ID.has(id)) set.add(id);
    });
    state.today.guesses.forEach((entry) => {
      if (entry && CHARACTER_BY_ID.has(entry.id)) set.add(entry.id);
    });
    return set;
  }

  //gets the dialog for the mayor
  function getMayorDialog(character) {
    const custom =
      character && typeof character.mayorDialog === "string"
        ? character.mayorDialog.trim()
        : "";
    return custom || DEFAULT_MAYOR_DIALOG;
  }

  //checks if they have lost or won
  function isGameOver() {
    return state.today.won || state.today.lost;
  }

  // evalues guess and put corispoding arrow and colored square emoji
  function evaluateGuess(guess, target) {
    const numericClue = (key, label) => {
      const value = guess[key];
      const goal = target[key];
      const match = value === goal;
      const arrow = match ? "" : goal > value ? "↑" : "↓";
      const emoji = match ? "🟩" : "🟥";
      return { key, label, fullText: `${value}/4`, match, arrow, emoji };
    };

    const boolClue = (key, label) => {
      const value = guess[key];
      const match = value === target[key];
      const text = value ? "Yes" : "No";
      return { key, label, fullText: text, match, arrow: "", emoji: match ? "🟩" : "🟥" };
    };

    const clues = [
      numericClue("endurance", "Endurance"),
      numericClue("speed", "Speed"),
      numericClue("melee", "Melee"),
      numericClue("firearms", "Firearms"),
      boolClue("playable", "Playable"),
      boolClue("superSpecial", "Super Special Ability")
    ];

    const byKey = Object.fromEntries(clues.map((c) => [c.key, c]));
    const matchCount = clues.filter((c) => c.match).length;
    const isExactTarget = guess.id === target.id;

    return { clues, byKey, matchCount, isExactTarget };
  }

  //helper function that rolls to see what level and floor the level they reached will get
  function rollFloorBadge(matchCount, isExactTarget) {
    if (isExactTarget) {
      return { level: 6, floor: 1, code: "6-1", zone: FLOOR_LEVELS[6] };
    }
    if (matchCount === 6) {
      return { level: 5, floor: 3, code: "5-3", zone: FLOOR_LEVELS[5] };
    }
    if (matchCount === 0) {
      return { level: 0, floor: 0, code: "0-0", zone: FLOOR_LEVELS[0] };
    }

    const level = matchCount;
    const maxFloor = level === 5 ? 2 : 3;
    const floor = Math.floor(Math.random() * maxFloor) + 1;

    return {
      level,
      floor,
      code: `${level}-${floor}`,
      zone: FLOOR_LEVELS[level]
    };
  }

  //helper function to build the copy paste share text
  function buildShareText() {
    const total = state.today.guesses.length;
    const label = state.isTestRun
      ? "Streets Of Rogle (Test Run)"
      : `Streets Of Rogle #${state.puzzleNumber} (${state.dateKey})`;
    const rows = state.today.guesses.map((entry) => {
      const char = CHARACTER_BY_ID.get(entry.id);
      const { clues } = evaluateGuess(char, state.target);
      return `${clues.map((c) => c.emoji).join(" ")}  ${entry.code}`;
    });

    return [
      label,
      state.today.won
    ? `Found the next Mayor in ${total}/${MAX_GUESSES}`
    : `Failed (${total}/${MAX_GUESSES})`,
      "",
      ...rows,
      "",
      'Can you find the next mayor?',
      'https://streetsofrogle.org/'
    ].join("\n");
  }

  //Another helper to get the Intials of the character incase PNGs don't load
  function getInitials(name) {
    const parts = name.replace(/[()]/g, " ").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  //Creates a element that just shows the chracters initals incase PNGs don't load
  function createFallbackElement(character, size = "sm") {
    const palette = AVATAR_PALETTES[hashString(character.id) % AVATAR_PALETTES.length];
    const box = document.createElement("div");
    box.className = `sprite-fallback sprite-fallback--${size}`;
    box.style.setProperty("--avatar-bg", palette.bg);
    box.style.setProperty("--avatar-accent", palette.accent);

    const initials = document.createElement("span");
    initials.className = "sprite-fallback__initials";
    initials.textContent = getInitials(character.name);
    box.appendChild(initials);

    if (size === "lg") {
      const tag = document.createElement("span");
      tag.className = "sprite-fallback__tag";
      tag.textContent = "NO PNG";
      box.appendChild(tag);
    }

    return box;
  }

  //  Creates the portrait with their PNG
  function createPortraitElement(character, size = "sm") {
    const img = document.createElement("img");
    img.className = "sprite-img";
    img.alt = character.name;
    img.loading = "lazy";

    img.addEventListener(
      "error",
      () => {
        if (img.parentElement) {
          img.replaceWith(createFallbackElement(character, size));
        }
      },
      { once: true }
    );

    img.src = `assets/characters/${character.image}`;
    return img;
  }

  // loads the background
  function initHideoutBackdrop() {
    const bgImg = dom.hideoutBgImg;
    if (!bgImg) return;
    if (bgImg.complete) {
      if (bgImg.naturalWidth > 0) bgImg.classList.add("is-loaded");
      else bgImg.remove();
      return;
    }
    bgImg.addEventListener("load", () => bgImg.classList.add("is-loaded"), { once: true });
    bgImg.addEventListener("error", () => bgImg.remove(), { once: true });
  }

  //renders the next mayor box
  function renderMayorBox() {
  const found = {};
  state.today.guesses.forEach((entry) => {
    const char = CHARACTER_BY_ID.get(entry.id);
    const { clues } = evaluateGuess(char, state.target);
    clues.forEach((c) => {
      if (c.match) found[c.key] = c.fullText;
    });
  });

  const pairs = [
    ["endurance", dom.mayorEndurance],
    ["speed", dom.mayorSpeed],
    ["melee", dom.mayorMelee],
    ["firearms", dom.mayorFirearms],
    ["playable", dom.mayorPlayable],
    ["superSpecial", dom.mayorSuper],
    ["endurance", dom.mmayorEndurance],
    ["speed", dom.mmayorSpeed],
    ["melee", dom.mmayorMelee],
    ["firearms", dom.mmayorFirearms],
    ["playable", dom.mmayorPlayable],
    ["superSpecial", dom.mmayorSuper]
  ];

  pairs.forEach(([key, el]) => {
    if (!el) return;
    el.textContent = found[key] || "?";
    el.classList.toggle("is-found", Boolean(found[key]));
  });
}


  //sets the corrisponding stats based of dom
  function getStatDomPairs() {
    return [
      ["endurance", dom.stEndurance],
      ["speed", dom.stSpeed],
      ["melee", dom.stMelee],
      ["firearms", dom.stFirearms],
      ["playable", dom.stPlayable],
      ["superSpecial", dom.stSuper]
    ];
  }

  //sets the mobile top current-character stats box DOM pairs
  function getMobileStatDomPairs() {
    return [
      ["endurance", dom.mstEndurance],
      ["speed", dom.mstSpeed],
      ["melee", dom.mstMelee],
      ["firearms", dom.mstFirearms],
      ["playable", dom.mstPlayable],
      ["superSpecial", dom.mstSuper]
    ];
  }

  //renders compact stat value in the mobile top stats box
  function renderMobileStatValue(el, clue, isUnlocked) {
    if (!el) return;
    el.innerHTML = "";
    if (!isUnlocked) {
      el.classList.add("stat-val--locked");
      el.textContent = "?";
      return;
    }
    el.classList.remove("stat-val--locked");
    const textSpan = document.createElement("span");
    textSpan.textContent = clue.fullText;
    const box = document.createElement("span");
    box.className = `match-box match-box--mini ${clue.match ? "match-box--green" : "match-box--red"}`;
    box.textContent = clue.match ? "✓" : clue.arrow || "✕";
    el.append(textSpan, box);
  }

  //renders stat value in pruple box based on if it is unlocked or not
  function renderStatValue(el, clue, isUnlocked, { animate = false } = {}) {
    el.innerHTML = "";
    el.classList.remove("reveal-pop");

    if (!isUnlocked) {
      el.classList.add("stat-val--locked");
      el.textContent = "?";
      return;
    }

    el.classList.remove("stat-val--locked");

    const textSpan = document.createElement("span");
    textSpan.textContent = clue.fullText;

    const box = document.createElement("span");
    box.className = `match-box ${clue.match ? "match-box--green" : "match-box--red"}`;
    box.textContent = clue.match ? "✓" : clue.arrow || "✕";
    box.title = clue.match
      ? "Exact match!"
      : clue.arrow === "↑"
        ? "Target is higher"
        : clue.arrow === "↓"
          ? "Target is lower"
          : "Does not match target";

    el.append(textSpan, box);

    if (animate) {
      void el.offsetWidth; // Restart keyframe animation cleanly
      el.classList.add("reveal-pop");
    }
  }

  // loops over all six clues to lock them all to "?"
  function resetLeftPanelToLocked() {
    getStatDomPairs().forEach(([, el]) => renderStatValue(el, null, false));
    getMobileStatDomPairs().forEach(([, el]) => renderMobileStatValue(el, null, false));

    dom.leftTraits.classList.remove("reveal-pop");
    dom.leftTraits.innerHTML = '<p class="locked-text">?</p>';

    dom.leftBio.classList.remove("reveal-pop");
    dom.leftBio.classList.add("locked-text");
    dom.leftBio.textContent = "?";

    dom.floorOdometer.classList.remove("is-landed");
    dom.floorOdometerNum.className = "floor-odometer__num locked-text";
    dom.floorOdometerNum.textContent = "?";
    dom.floorOdometerZone.className = "floor-odometer__zone";
    dom.floorOdometerZone.textContent = "";
  }

  // Goes through all traits and does the reveal animation
  function revealTraitsBlock(character, { animate = false } = {}) {
    dom.leftTraits.innerHTML = "";
    character.traits.forEach((trait) => {
      const p = document.createElement("p");
      p.className = "trait-name";
      p.textContent = trait;
      dom.leftTraits.appendChild(p);
    });
    if (animate) {
      dom.leftTraits.classList.remove("reveal-pop");
      void dom.leftTraits.offsetWidth;
      dom.leftTraits.classList.add("reveal-pop");
    }
  }

  //just a helper function to revel bio block
  function revealBioBlock(character, { animate = false } = {}) {
    dom.leftBio.classList.remove("locked-text");
    dom.leftBio.textContent = character.bio;
    if (animate) {
      dom.leftBio.classList.remove("reveal-pop");
      void dom.leftBio.offsetWidth;
      dom.leftBio.classList.add("reveal-pop");
    }
  }

  // sets the floor meter to what it was without running the animation
  function setFloorOdometerStatic(entry) {
    const isWin = entry.level === 6;
    dom.floorOdometer.classList.remove("is-landed");
    dom.floorOdometerNum.className = `floor-odometer__num${isWin ? " is-win" : ""}`;
    dom.floorOdometerNum.textContent = entry.code;
    dom.floorOdometerZone.className = `floor-odometer__zone${isWin ? " is-win" : ""}`;
    dom.floorOdometerZone.textContent = entry.zone;
  }

  //helper to detect mobile overlay layout
  function isMobileViewport() {
    return window.matchMedia("(max-width: 720px)").matches;
  }

  //helper to detect when Last Guesses lives in the top-right icon overlay
  function isGuessesOverlayViewport() {
    return window.matchMedia("(max-width: 1120px)").matches;
  }

  function openHelpOverlay() {
    if (!dom.helpOverlay) return;
    dom.helpOverlay.classList.remove("hidden");
  }

  function closeHelpOverlay() {
    if (!dom.helpOverlay) return;
    dom.helpOverlay.classList.add("hidden");
    try {
      localStorage.setItem(COOKIE_KEYS.seenHelp, "1");
    } catch {
      // Ignore storage failures.
    }
  }

  function openInfoOverlay() {
    if (!dom.infoPanel || !isMobileViewport()) return;
    closeGuessesOverlay();
    dom.infoPanel.classList.add("is-mobile-open");
  }

  function closeInfoOverlay() {
    if (!dom.infoPanel) return;
    dom.infoPanel.classList.remove("is-mobile-open");
  }

  function openGuessesOverlay() {
    if (!dom.rightCol || !isGuessesOverlayViewport()) return;
    closeInfoOverlay();
    dom.rightCol.classList.add("is-mobile-open");
  }

  function closeGuessesOverlay() {
    if (!dom.rightCol) return;
    dom.rightCol.classList.remove("is-mobile-open");
  }

  function renderInfoPortrait(character) {
    if (!dom.infoPortrait) return;
    dom.infoPortrait.innerHTML = "";
    if (character) {
      dom.infoPortrait.appendChild(createPortraitElement(character, "lg"));
    }
  }

  //renders left pink panel
  function renderLeftPanel() {
    const character = state.selectedId ? CHARACTER_BY_ID.get(state.selectedId) : null;
    const entry = character ? getGuessEntryById(character.id) : null;
    const isDiscovered = character ? state.discovered.has(character.id) : false;

    renderCharacterBest(character ? character.id : null);
    renderInfoPortrait(character);

    if (!character) {
      resetLeftPanelToLocked();
      return;
    }

    if (!entry) {
      resetLeftPanelToLocked();
      if (isDiscovered) {
        revealTraitsBlock(character);
        revealBioBlock(character);
      }
      return;
    }

    const { byKey } = evaluateGuess(character, state.target);
    getStatDomPairs().forEach(([key, el]) => renderStatValue(el, byKey[key], true));
    getMobileStatDomPairs().forEach(([key, el]) => renderMobileStatValue(el, byKey[key], true));
    revealTraitsBlock(character);
    revealBioBlock(character);
    setFloorOdometerStatic(entry);
  }

  // Renders characters best floor
  function renderCharacterBest(charId) {
  const best = charId ? state.bests[charId] : null;
  dom.floorBest.textContent = best
    ? `Farthest Reached: ${best.code} ${best.zone}`
    : "Farthest Reached: —";
  }

  // a helper function to keep reveal animations on time
  function queueRevealTimer(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    state.revealTimers.push(id);
  }

  //helper function to remove timers
  function clearRevealTimers() {
    state.revealTimers.forEach((id) => window.clearTimeout(id));
    state.revealTimers = [];
  }

  //has the animation start from 0-0 then go to 1-1
  function buildFloorSequence(targetLevel, targetFloor) {
    if (targetLevel === 0) return ["0-0"];

    const seq = ["0-0"];
    for (let l = 1; l <= targetLevel; l++) {
      const maxFloor = l === targetLevel ? targetFloor : 3;
      for (let f = 1; f <= maxFloor; f++) {
        seq.push(`${l}-${f}`);
      }
    }
    return seq;
  }

  // An animation that makes the floor counter look like a analog drum counter
  function animateFloorOdometer(entry, onDone) {
    const sequence = buildFloorSequence(entry.level, entry.floor);
    const totalSteps = sequence.length - 1;
    let elapsed = 0;

    dom.floorOdometer.classList.remove("is-landed");
    dom.floorOdometerNum.className = "floor-odometer__num";
    dom.floorOdometerZone.className = "floor-odometer__zone";
    dom.floorOdometerZone.textContent = "Climbing...";

    sequence.forEach((code, idx) => {
      // Ease-out delay curve: fast (~55ms) at start, slowing up to ~310ms near end
      if (idx > 0) {
        const progress = totalSteps > 0 ? idx / totalSteps : 1;
        const stepDelay = Math.round(55 + Math.pow(progress, 2.2) * 255);
        elapsed += stepDelay;
      }

      queueRevealTimer(() => {
        dom.floorOdometerNum.textContent = code;
        dom.floorOdometerNum.classList.remove("analog-tick");
        void dom.floorOdometerNum.offsetWidth;
        dom.floorOdometerNum.classList.add("analog-tick");

        const isFinal = idx === sequence.length - 1;
        if (isFinal) {
          const isWin = entry.level === 6;
          dom.floorOdometer.classList.add("is-landed");
          dom.floorOdometerNum.className = `floor-odometer__num${isWin ? " is-win" : ""}`;
          dom.floorOdometerZone.className = `floor-odometer__zone${isWin ? " is-win" : ""}`;
          dom.floorOdometerZone.textContent = entry.zone;

          queueRevealTimer(onDone, AFTER_ODOMETER_HOLD_MS);
        }
      }, elapsed);
    });
  }

  // a helper method to clear ending timers
  function clearEndingTimers() {
    state.endingTimers.forEach((id) => window.clearTimeout(id));
    state.endingTimers = [];
  }

  // A helper method to queue ending timers
  function queueEndingTimer(fn, delayMs) {
    const id = window.setTimeout(fn, delayMs);
    state.endingTimers.push(id);
  }

  // a helper hide ending overlay
  function hideEndingOverlay() {
    clearEndingTimers();
    dom.endingOverlay.classList.add("hidden");
    dom.endingOverlay.classList.remove("is-win", "is-loss", "is-mayor-target");
    dom.selectScreen.classList.remove("is-ending");
    dom.endingPortraitWrap.classList.remove("is-sliding");
    dom.endingMayorHat.classList.add("hidden");
    dom.endingMayorHat.classList.remove("is-dropping");
    dom.endingMissed.classList.add("hidden");
  }

  //Shows the ending overlay with the animation
  function showEndingOverlay({ animate = true } = {}) {
    if (!isGameOver()) return;
    clearEndingTimers();

    const won = state.today.won;
    const used = state.today.guesses.length;
    const target = state.target;
    const mayorChar = CHARACTER_BY_ID.get("mayor") || target;
    const displayChar = won ? target : mayorChar;

    // Measure the big preview portrait position BEFORE graying out
    const srcRect = dom.previewPortrait.getBoundingClientRect();

    dom.endingOverlay.classList.remove("hidden", "is-win", "is-loss", "is-mayor-target");
    dom.endingOverlay.classList.add(won ? "is-win" : "is-loss");
    if (won && target.id === "mayor") {
      dom.endingOverlay.classList.add("is-mayor-target");
    }

    dom.selectScreen.classList.add("is-ending");

    // Populate portrait
    dom.endingPortrait.innerHTML = "";
    dom.endingPortrait.appendChild(createPortraitElement(displayChar, "lg"));

    // Populate text & result box
    if (won) {
      dom.endingHeadline.textContent = `${target.name} has become the new mayor!`;
      dom.endingSubline.textContent = `*${getMayorDialog(target)}`;
      dom.endingMissed.classList.add("hidden");
      dom.endingMissed.textContent = "";

      dom.endingResultBox.classList.add("sor-panel--green");
      dom.endingResultBox.classList.remove("sor-panel--red");
      dom.endingResultTitle.textContent = "6-1 MAYOR VILLAGE · RUN COMPLETE!";
      dom.endingResultMeta.textContent = `${used}/${MAX_GUESSES} ${
        used === 1 ? "guess" : "guesses"
      }`;
    } else {
      dom.endingHeadline.textContent = "The Mayor stays another day...";
      dom.endingSubline.textContent =
        "*Still corrupted by bacon cheeseburgers. Better luck next run!";
      dom.endingMissed.classList.remove("hidden");
      dom.endingMissed.textContent = `${target.name} could have been the new mayor!`;

      dom.endingResultBox.classList.remove("sor-panel--green");
      dom.endingResultBox.classList.add("sor-panel--red");
      dom.endingResultTitle.textContent = "RUN FAILED";
      dom.endingResultMeta.textContent = `${used}/${MAX_GUESSES} guesses`;
    }

    dom.btnEndingCopy.textContent = dom.btnCopyResults.textContent;

    const revealItems = [
      dom.endingHeadline,
      dom.endingSubline,
      dom.endingMissed,
      dom.endingResultBox,
      dom.btnEndingClose.parentElement // was dom.btnEndingPlayAgain.parentElement (testing only)
    ];

    // Reset animation classes
    dom.endingPortraitWrap.classList.remove("is-sliding");
    dom.endingMayorHat.classList.add("hidden");
    dom.endingMayorHat.classList.remove("is-dropping");

    if (!animate) {
      revealItems.forEach((el) => {
        el.classList.remove("ending-reveal-item");
        el.classList.add("is-shown");
      });
      if (won) {
        dom.endingMayorHat.classList.remove("hidden");
      }
      return;
    }

    // Prepare staggered fade-in
    revealItems.forEach((el) => {
      el.classList.add("ending-reveal-item");
      el.classList.remove("is-shown");
    });

    // Compute delta from the preview portrait to the ending portrait spot
    const dstRect = dom.endingPortraitWrap.getBoundingClientRect();
    const fromX = Math.round(srcRect.left + srcRect.width / 2 - (dstRect.left + dstRect.width / 2));
    const fromY = Math.round(srcRect.top + srcRect.height / 2 - (dstRect.top + dstRect.height / 2));
    const fromScale = srcRect.width && dstRect.width ? (srcRect.width / dstRect.width).toFixed(2) : "0.86";

    dom.endingPortraitWrap.style.setProperty("--from-x", `${fromX}px`);
    dom.endingPortraitWrap.style.setProperty("--from-y", `${fromY}px`);
    dom.endingPortraitWrap.style.setProperty("--from-scale", fromScale);
    void dom.endingPortraitWrap.offsetWidth;
    dom.endingPortraitWrap.classList.add("is-sliding");

    let t = 740;
    if (won) {
      queueEndingTimer(() => {
        dom.endingMayorHat.classList.remove("hidden");
        void dom.endingMayorHat.offsetWidth;
        dom.endingMayorHat.classList.add("is-dropping");
      }, t);
      t += 520;
    }

    queueEndingTimer(() => dom.endingHeadline.classList.add("is-shown"), t);
    t += 320;
    queueEndingTimer(() => dom.endingSubline.classList.add("is-shown"), t);
    if (!won) {
      t += 260;
      queueEndingTimer(() => dom.endingMissed.classList.add("is-shown"), t);
    }
    t += 320;
    queueEndingTimer(() => dom.endingResultBox.classList.add("is-shown"), t);
    t += 240;
    queueEndingTimer(() => dom.btnEndingClose.parentElement.classList.add("is-shown"), t); // was dom.btnEndingPlayAgain.parentElement (testing only)
  }

  // just grays everything out to make the animation pop and checks if they won or lost
  function runSubmissionReveal(character, entry, isWin) {
    clearRevealTimers();
    state.isAnimating = true;
    dom.selectScreen.classList.add("is-revealing");
    resetLeftPanelToLocked();
    renderPortraitAndControls();

    // On mobile, pop the pink stats box open as an overlay.
    // On tablet layouts, scroll the stats panel into view so the animation is visible.
    if (isMobileViewport()) {
      renderInfoPortrait(character);
      openInfoOverlay();
    } else if (dom.infoPanel && window.matchMedia("(max-width: 1120px)").matches) {
      dom.infoPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const { byKey } = evaluateGuess(character, state.target);
    const statPairs = getStatDomPairs();
    let t = 180;

    // 1. Reveal each stat row one-by-one
    const mobileStatMap = Object.fromEntries(getMobileStatDomPairs());
    statPairs.forEach(([key, el]) => {
      queueRevealTimer(() => {
        renderStatValue(el, byKey[key], true, { animate: true });
        renderMobileStatValue(mobileStatMap[key], byKey[key], true);
      }, t);
      t += STAT_REVEAL_MS;
    });

    // 2. Reveal Traits
    t += SECTION_GAP_MS - STAT_REVEAL_MS;
    queueRevealTimer(() => {
      revealTraitsBlock(character, { animate: true });
    }, t);

    // 3. Reveal Bio
    t += SECTION_GAP_MS;
    queueRevealTimer(() => {
      revealBioBlock(character, { animate: true });
    }, t);

    // 4. Analog-style Floor Odometer (1-0 -> ... -> rolled floor)
    t += SECTION_GAP_MS;
    queueRevealTimer(() => {
      animateFloorOdometer(entry, () => {
        dom.selectScreen.classList.remove("is-revealing");
        state.isAnimating = false;

        renderRosterGrid();
        renderGuessesTable();
        renderStreakPanel();
        renderPortraitAndControls();
        renderMayorBox();
        renderCharacterBest(character.id);

        if (isWin) {
          closeInfoOverlay();
          showToast("6-1 MAYOR VILLAGE! YOU WIN!");
          showEndingOverlay({ animate: true });
        } else if (state.today.lost) {
          closeInfoOverlay();
          showToast("OUT OF GUESSES! RUN FAILED!");
          showEndingOverlay({ animate: true });
        }
      });
    }, t);
  }

  //does exactly that, renders the portrait and controls
  function renderPortraitAndControls() {
    const character = state.selectedId ? CHARACTER_BY_ID.get(state.selectedId) : null;
    const isGuessed = character ? getGuessedIdSet().has(character.id) : false;

    dom.previewPortrait.innerHTML = "";
    if (character) {
      dom.previewPortrait.appendChild(createPortraitElement(character, "lg"));
      dom.previewName.textContent = character.name;
    } else {
      dom.previewName.textContent = "Select One";
    }

    dom.btnGuessSelected.disabled =
      isGameOver() || state.isAnimating || !character || isGuessed;
    dom.btnGuessRandom.disabled = isGameOver() || state.isAnimating;

    dom.victoryStrip.classList.toggle("hidden", !isGameOver() || state.isAnimating);
    dom.victoryStrip.classList.toggle("sor-panel--green", state.today.won);
    dom.victoryStrip.classList.toggle("sor-panel--red", state.today.lost);

    const used = state.today.guesses.length;
    if (dom.guessesTitle) {
      dom.guessesTitle.textContent = `- LAST GUESSES (${used}/${MAX_GUESSES}) -`;
    }
    if (dom.guessesToggleBadge) {
      dom.guessesToggleBadge.textContent = `${used}/${MAX_GUESSES}`;
    }

    if (state.today.won) {
      dom.victoryStripTitle.textContent = "6-1 MAYOR VILLAGE · RUN COMPLETE!";
      dom.victoryStripMeta.textContent = `${used}/${MAX_GUESSES} ${
        used === 1 ? "guess" : "guesses"
      }`;
      dom.statusBanner.textContent = `Cleared! ${state.target.name} reached at 6-1 Mayor Village.`;
    } else if (state.today.lost) {
      dom.victoryStripTitle.textContent = "RUN FAILED";
      dom.victoryStripMeta.textContent = `${used}/${MAX_GUESSES} guesses`;
      dom.statusBanner.textContent = `Out of guesses! Target was ${state.target.name}.`;
    } else if (state.isTestRun) {
      dom.statusBanner.textContent = "Test Run (streak untouched)";
    } else {
      dom.statusBanner.textContent = "Select a character to guess today's target.";
    }
  }

  // renders the character grid and fills the grid based on several criteria, such as if it was guessed or selected
  function renderRosterGrid() {
    const guessedIds = getGuessedIdSet();
    dom.rosterGrid.innerHTML = "";

    const fragment = document.createDocumentFragment();
    SORTED_ROSTER.forEach((char) => {
      const isGuessed = guessedIds.has(char.id);
      const isSelected = state.selectedId === char.id;

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "char-tile";
      tile.dataset.charId = char.id;
      tile.title = isGuessed ? `${char.name} (guessed — click to view stats)` : char.name;
      tile.setAttribute("role", "option");
      tile.setAttribute("aria-selected", String(isSelected));
      tile.setAttribute("aria-label", char.name);
      if (isGuessed) tile.classList.add("is-guessed");
      if (isSelected) tile.classList.add("is-selected");

      if (isGuessed) {
        const check = document.createElement("span");
        check.className = "char-tile__check";
        check.textContent = "✓";
        tile.appendChild(check);
      }

      tile.appendChild(createPortraitElement(char, "sm"));
      tile.addEventListener("click", () => {
        if (state.isAnimating) return;
        selectCharacter(char.id);
      });
      fragment.appendChild(tile);
    });

    dom.rosterGrid.appendChild(fragment);
  }

  // changes the selected character and refreshes everything accordingly
  function selectCharacter(charId, { scrollIntoView = false } = {}) {
    state.selectedId = charId;

    dom.rosterGrid.querySelectorAll(".char-tile").forEach((tile) => {
      const isSelected = tile.dataset.charId === charId;
      tile.classList.toggle("is-selected", isSelected);
      tile.setAttribute("aria-selected", String(isSelected));
      if (isSelected && scrollIntoView) {
        tile.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    renderPortraitAndControls();
    renderLeftPanel();
  }

  //Builds the yellow box last guesses box
  function createGuessEntryElement(entry) {
    const character = CHARACTER_BY_ID.get(entry.id);
    const { clues } = evaluateGuess(character, state.target);

    const wrapper = document.createElement("div");
    wrapper.className = "guess-entry";
    wrapper.title = `Click to inspect ${character.name}'s full stats`;
    wrapper.addEventListener("click", () => {
      if (state.isAnimating) return;
      selectCharacter(character.id, { scrollIntoView: true });
      if (isGuessesOverlayViewport()) {
        closeGuessesOverlay();
      }
      if (isMobileViewport()) {
        openInfoOverlay();
      }
    });

    const head = document.createElement("div");
    head.className = "guess-entry__name";
    const nameEl = document.createElement("span");
    nameEl.textContent = character.name;
    const zoneEl = document.createElement("span");
    zoneEl.className = "guess-entry__zone";
    zoneEl.textContent = entry.zone;
    head.append(nameEl, zoneEl);

    const row = document.createElement("div");
    row.className = "g-row";

    clues.forEach((clue) => {
      const cell = document.createElement("div");
      cell.className = `g-cell ${clue.match ? "is-match" : "is-miss"}`;
      cell.title = `${clue.label}: ${clue.match ? "Exact match" : clue.arrow ? `Target is ${clue.arrow === "↑" ? "higher" : "lower"}` : "No match"}`;
      // No numbers and no Yes/No — only directional arrows on misses!
      if (clue.arrow) {
        cell.textContent = clue.arrow;
      }
      row.appendChild(cell);
    });

    const floorCell = document.createElement("div");
    floorCell.className = `g-cell is-floor${entry.level === 6 ? " is-win" : ""}`;
    floorCell.title = `${entry.code} ${entry.zone}`;
    floorCell.textContent = entry.code;
    row.appendChild(floorCell);

    wrapper.append(head, row);
    return wrapper;
  }

  //renders the table for the yellow box
  function renderGuessesTable() {
    const used = state.today.guesses.length;
    if (dom.guessesTitle) {
      dom.guessesTitle.textContent = `- LAST GUESSES (${used}/${MAX_GUESSES}) -`;
    }
    if (dom.guessesToggleBadge) {
      dom.guessesToggleBadge.textContent = `${used}/${MAX_GUESSES}`;
    }

    dom.guessesBody.innerHTML = "";
    if (used === 0) {
      dom.guessesBody.appendChild(dom.guessesEmpty);
      dom.guessesEmpty.classList.remove("hidden");
      return;
    }

    dom.guessesEmpty.classList.add("hidden");
    // New guesses go on the bottom
    state.today.guesses.forEach((entry) => {
      dom.guessesBody.appendChild(createGuessEntryElement(entry));
    });
  }

  // renders the orange box panel with streaks
  function renderStreakPanel() {
    dom.metaStreak.textContent = String(state.stats.currentStreak);
    dom.metaMaxStreak.textContent = String(state.stats.maxStreak);
    dom.metaDate.textContent = state.dateKey;
    dom.metaCountdown.textContent = formatTimeToMidnight();
  }

  // submits the character guess when button is pressed and runs following animations and upated things accordingly, such as cookies
  function submitGuessForCharacter(guess) {
    if (isGameOver() || state.isAnimating || !guess) return;
    if (getGuessedIdSet().has(guess.id)) return;

    state.selectedId = guess.id;
    dom.rosterGrid.querySelectorAll(".char-tile").forEach((tile) => {
      const isSelected = tile.dataset.charId === guess.id;
      tile.classList.toggle("is-selected", isSelected);
      tile.setAttribute("aria-selected", String(isSelected));
    });

    const { matchCount, isExactTarget } = evaluateGuess(guess, state.target);
    const badge = rollFloorBadge(matchCount, isExactTarget);
    const entry = {
      id: guess.id,
      level: badge.level,
      floor: badge.floor,
      code: badge.code,
      zone: badge.zone
    };

    state.today.guesses.push(entry);
    if (isExactTarget) {
      state.today.won = true;
      recordWinStats();
    } else if (state.today.guesses.length >= MAX_GUESSES) {
      state.today.lost = true;
      if (state.isTestRun) return;
      if (state.stats.lastLossDate === state.dateKey) return;
      state.stats.played += 1;
      state.stats.currentStreak = 0;
      state.stats.lastLossDate = state.dateKey;
      writeCookieJson(COOKIE_KEYS.stats, state.stats);
    }
    saveTodayState();

    runSubmissionReveal(guess, entry, isExactTarget);
    if (state.isTestRun) return;
    const prev = state.bests[guess.id];
    const score = (e) => e.level * 10 + e.floor;
    if (!prev || score(entry) > score(prev)) {
      state.bests[guess.id] = { level: entry.level, floor: entry.floor, code: entry.code, zone: entry.zone };
      writeCookieJson(COOKIE_KEYS.bests, state.bests);
    }
    if (!CHARACTER_BY_ID.has(guess.id)) return;
    if (!state.discovered.has(guess.id)) {
      state.discovered.add(guess.id);
      if (!state.isTestRun) {
        writeCookieJson(COOKIE_KEYS.discovered, Array.from(state.discovered));
      }
    }
  }

  // helper function
  function handleGuessSelected() {
    if (!state.selectedId) return;
    submitGuessForCharacter(CHARACTER_BY_ID.get(state.selectedId));
  }

  // makes guess random pic a random character in the pool using Math functions
  function handleGuessRandom() {
    if (isGameOver() || state.isAnimating) return;
    const guessedIds = getGuessedIdSet();
    const pool = SORTED_ROSTER.filter((c) => !guessedIds.has(c.id));
    if (pool.length === 0) return;

    const pick = pool[Math.floor(Math.random() * pool.length)];
    submitGuessForCharacter(pick);
  }

  /* Allows play again, which chooses a random character, for testing purposes only
  function handlePlayAgain() {
    clearRevealTimers();
    hideEndingOverlay();
    closeInfoOverlay();
    closeGuessesOverlay();
    dom.selectScreen.classList.remove("is-revealing");
    state.isAnimating = false;
    state.isTestRun = true;
    state.target = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
    state.today = {
      dateKey: state.dateKey,
      guesses: [],
      won: false,
      lost: false
    };
    dom.btnCopyResults.textContent = "Copy Results";
    dom.btnEndingCopy.textContent = "Copy Results";

    renderRosterGrid();
    renderGuessesTable();
    renderStreakPanel();
    renderMayorBox();
    selectCharacter(SORTED_ROSTER[0].id);
    showToast("NEW TEST TARGET ROLLED!");
  }
  */

  // async function that handles clipboard coping using new clipboard API if possible otherwise using textarea
  async function handleCopyResults() {
    const text = buildShareText();
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      helper.remove();
    }

    if (copied) {
      dom.btnCopyResults.textContent = "Copied!";
      dom.btnEndingCopy.textContent = "Copied!";
      showToast("RESULTS COPIED!");
    } else {
      showToast("COPY BLOCKED — SELECT MANUALLY");
    }
  }

  //shows a toast message
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.remove("hidden");
    window.clearTimeout(state.toastTimerId);
    state.toastTimerId = window.setTimeout(() => {
      dom.toast.classList.add("hidden");
    }, 2200);
  }

  // Starts a countdown for the next daily attempt
  function startCountdown() {
    renderStreakPanel();
    window.clearInterval(state.countdownTimerId);
    state.countdownTimerId = window.setInterval(() => {
      const nowKey = getLocalDateKey();
      if (!state.isTestRun && !state.isAnimating && nowKey !== state.dateKey) {
        state.dateKey = nowKey;
        state.puzzleNumber = getPuzzleNumber(nowKey);
        state.target = getDailyMayor(nowKey);
        state.today = loadTodayState(nowKey);
        renderRosterGrid();
        renderGuessesTable();
        renderLeftPanel();
        renderMayorBox();
        renderPortraitAndControls();
        showToast(`NEW DAILY #${state.puzzleNumber}!`);
      }
      dom.metaCountdown.textContent = formatTimeToMidnight();
    }, 1000);
  }

  // just making buttons work
  function buttonWorky() {
    dom.btnGuessSelected.addEventListener("click", handleGuessSelected);
    dom.btnGuessRandom.addEventListener("click", handleGuessRandom);
    // dom.btnPlayAgain.addEventListener("click", handlePlayAgain); // Disabled for main game (testing only)
    dom.btnCopyResults.addEventListener("click", handleCopyResults);
    dom.btnEndingCopy.addEventListener("click", handleCopyResults);
    dom.btnEndingClose.addEventListener("click", hideEndingOverlay);
    // dom.btnEndingPlayAgain.addEventListener("click", handlePlayAgain); // Disabled for main game (testing only)

    if (dom.btnHelp) {
      dom.btnHelp.addEventListener("click", openHelpOverlay);
    }
    if (dom.btnHelpClose) {
      dom.btnHelpClose.addEventListener("click", closeHelpOverlay);
    }
    if (dom.btnHelpGotIt) {
      dom.btnHelpGotIt.addEventListener("click", closeHelpOverlay);
    }
    if (dom.helpOverlay) {
      dom.helpOverlay.addEventListener("click", (event) => {
        if (event.target === dom.helpOverlay) closeHelpOverlay();
      });
    }
    if (dom.btnInfoClose) {
      dom.btnInfoClose.addEventListener("click", () => {
        if (state.isAnimating) return;
        closeInfoOverlay();
      });
    }
    if (dom.btnGuessesToggle) {
      dom.btnGuessesToggle.addEventListener("click", openGuessesOverlay);
    }
    if (dom.btnGuessesClose) {
      dom.btnGuessesClose.addEventListener("click", closeGuessesOverlay);
    }
    if (dom.rightCol) {
      dom.rightCol.addEventListener("click", (event) => {
        if (event.target === dom.rightCol) closeGuessesOverlay();
      });
    }
    if(dom.mobileCharStats){
      const handleExpandStats = () => {
        if(state.isAnimating || !state.selectedId) return;
        openInfoOverlay();
      };
      dom.mobileCharStats.addEventListener("click", handleExpandStats);
      dom.mobileCharStats.addEventListener("keydown", (event) => {
        if(event.key == "Enter" || event.key === " "){
          event.preventDefault();
          event.stopPropagation();
          handleExpandStats();
        }
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (dom.helpOverlay && !dom.helpOverlay.classList.contains("hidden")) {
          closeHelpOverlay();
        } else if (dom.rightCol && dom.rightCol.classList.contains("is-mobile-open")) {
          closeGuessesOverlay();
        } else if (dom.infoPanel && dom.infoPanel.classList.contains("is-mobile-open") && !state.isAnimating) {
          closeInfoOverlay();
        }
        return;
      }
      if (
        event.key === "Enter" &&
        !state.isAnimating &&
        (!dom.helpOverlay || dom.helpOverlay.classList.contains("hidden"))
      ) {
        handleGuessSelected();
      }
    });
  }

  //The function that runs itallllll
  function init() {
    initHideoutBackdrop();

    state.dateKey = getLocalDateKey();
    state.puzzleNumber = getPuzzleNumber(state.dateKey);
    state.target = getDailyMayor(state.dateKey);
    state.stats = loadStats();
    state.bests = readCookieJson(COOKIE_KEYS.bests) || {};
    state.today = loadTodayState(state.dateKey);
    state.discovered = loadDiscovered();

    const lastGuess = state.today.guesses[state.today.guesses.length - 1];
    state.selectedId = lastGuess ? lastGuess.id : SORTED_ROSTER[0].id;

    buttonWorky();
    renderRosterGrid();
    renderGuessesTable();
    renderPortraitAndControls();
    renderLeftPanel();
    startCountdown();
    renderMayorBox();

    if (isGameOver()) {
      showEndingOverlay({ animate: false });
    }

    try {
      if (!localStorage.getItem(COOKIE_KEYS.seenHelp)) {
        openHelpOverlay();
      }
    } catch {
      openHelpOverlay();
    }
  }

  init();
})();