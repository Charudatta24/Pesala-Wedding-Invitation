(() => {
  "use strict";

  const CFG = window.INVITE_CONFIG;
  const ART = window.InviteArtwork;

  // --------------------------------------------------------------------------
  // Multilingual Dictionary (English / Telugu / Kannada)
  // --------------------------------------------------------------------------
  const I18N = {
    en: {
      nextLabel: "తెలుగు",
      pageTitle: `${CFG.couple.firstName} & ${CFG.couple.secondName} — Wedding Invitation`,
      mantra: "॥ Sri Ganeshaya Namah ॥",
      gateWelcome: "Welcome",
      shubhaVivaha: "SHUBHA VIVAHA",
      tapToOpen: "TAP SEAL TO ENTER",
      togetherFamilies: "TOGETHER WITH THEIR FAMILIES",
      heroInvite: CFG.couple.heroInviteLine,
      scrollLabel: "SCROLL",
      auspiciousMoment: "AUSPICIOUS MOMENT",
      saveTheDate: "Save the Date",
      tapTassel: "TAP TO UNFOLD",
      days: "Days",
      hrs: "Hrs",
      min: "Min",
      sec: "Sec",
      addToCalendar: "ADD TO CALENDAR",
      googleCal: "GOOGLE CALENDAR",
      celebrations: "CELEBRATIONS",
      weddingFestivities: "Wedding Festivities",
      momentsTogether: "MOMENTS TOGETHER",
      ourStory: "Our Story",
      tapPhotoZoom: "TAP ANY PHOTO TO ENLARGE",
      stayEyebrow: "ACCOMMODATION",
      guestStay: "Stay",
      theVenue: "THE VENUE",
      locationTitle: "Location",
      tapMaps: "TAP TO OPEN MAPS",
      getDirections: "GET DIRECTIONS",
      copyAddress: "COPY ADDRESS",
      navHome: "Home",
      navDate: "Date",
      navEvents: "Events",
      navStory: "Story",
      navVenue: "Venue",
    },
    te: {
      nextLabel: "ಕನ್ನಡ",
      pageTitle: "లాహరి & అక్షయ — శుభ వివాహ ఆహ్వానం",
      mantra: "॥ శ్రీ గణేశాయ నమః ॥",
      gateWelcome: "స్వాగతం",
      shubhaVivaha: "శుభ వివాహం",
      tapToOpen: "లోపలికి ప్రవేశించండి",
      togetherFamilies: "కుటుంబ సభ్యుల ఆశీస్సులతో",
      heroInvite: "మా కొత్త జీవిత ఆరంభాన్ని ఆశీర్వదించి వేడుకలో పాల్గొనమని ఆహ్వానిస్తున్నాము",
      scrollLabel: "క్రిందికి",
      auspiciousMoment: "శుభ ముహూర్తం",
      saveTheDate: "తేదీని గుర్తుంచుకోండి",
      tapTassel: "ముహూర్తం చూడటానికి ముద్రపై నొక్కండి",
      days: "రోజులు",
      hrs: "గంటలు",
      min: "నిమిషాలు",
      sec: "సెకన్లు",
      addToCalendar: "క్యాలెండర్‌లో చేర్చండి",
      googleCal: "గూగుల్ క్యాలెండర్",
      celebrations: "శుభ వేడుకలు",
      weddingFestivities: "వివాహ వేడుకలు",
      momentsTogether: "మధుర క్షణాలు",
      ourStory: "మా ప్రయాణం",
      tapPhotoZoom: "పెద్దదిగా చూడటానికి ఫోటోపై నొక్కండి",
      stayEyebrow: "అతిథి వసతి",
      guestStay: "వసతి",
      theVenue: "వేదిక వివరాలు",
      locationTitle: "వేదిక",
      tapMaps: "మ్యాప్స్ తెరవడానికి నొక్కండి",
      getDirections: "దారి చూడండి",
      copyAddress: "చిరునామా కాపీ",
      navHome: "హోమ్",
      navDate: "తేదీ",
      navEvents: "వేడుకలు",
      navStory: "ఫోటోలు",
      navVenue: "వేదిక",
    },
    kn: {
      nextLabel: "English",
      pageTitle: "ಲಾಹರಿ ಮತ್ತು ಅಕ್ಷಯ — ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ",
      mantra: "॥ ಶ್ರೀ ಗಣೇಶಾಯ ನಮಃ ॥",
      gateWelcome: "ಸ್ವಾಗತ",
      shubhaVivaha: "ಶುಭ ವಿವಾಹ",
      tapToOpen: "ಒಳಗೆ ಪ್ರವೇಶಿಸಲು ಸ್ಪರ್ಶಿಸಿ",
      togetherFamilies: "ಕುಟುಂಬದವರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ",
      heroInvite: "ನಮ್ಮ ಹೊಸ ಬಾಳ ಪಯಣವನ್ನು ಆಶೀರ್ವದಿಸಿ ಸಂಭ್ರಮಿಸಲು ಆತ್ಮೀಯ ಆಹ್ವಾನ",
      scrollLabel: "ಕೆಳಗೆ",
      auspiciousMoment: "ಶುಭ ಮುಹೂರ್ತ",
      saveTheDate: "ದಿನಾಂಕವನ್ನು ಕಾದಿರಿಸಿ",
      tapTassel: "ಮುದ್ರೆಯನ್ನು ಸ್ಪರ್ಶಿಸಿ ತೆರೆಯಿರಿ",
      days: "ದಿನಗಳು",
      hrs: "ಗಂಟೆ",
      min: "ನಿಮಿಷ",
      sec: "ಸೆಕೆಂಡ್",
      addToCalendar: "ಕ್ಯಾಲೆండರ್‌ಗೆ ಸೇರಿಸಿ",
      googleCal: "ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್",
      celebrations: "ಶುಭ ಸಮಾರಂಭಗಳು",
      weddingFestivities: "ವಿವಾಹ ಮಹೋತ್ಸವ",
      momentsTogether: "ಸಿಹಿ ನೆನಪುಗಳು",
      ourStory: "ನಮ್ಮ ಕಥೆ",
      tapPhotoZoom: "ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಫೋಟೋ ಸ್ಪರ್ಶಿಸಿ",
      stayEyebrow: "ಅತಿಥಿ ವಸತಿ",
      guestStay: "ವಸತಿ",
      theVenue: "ಸ್ಥಳದ ವಿವರ",
      locationTitle: "ಸ್ಥಳ",
      tapMaps: "ಮ್ಯಾಪ್ಸ್ ತೆರೆಯಲು ಸ್ಪರ್ಶಿಸಿ",
      getDirections: "ಮಾರ್ಗ ನೋಡಿ",
      copyAddress: "ವಿಳಾಸ ಕಾಪಿ ಮಾಡಿ",
      navHome: "ಮುಖಪುಟ",
      navDate: "ದಿನಾಂಕ",
      navEvents: "ಕಾರ್ಯಕ್ರಮ",
      navStory: "ಚಿತ್ರಗಳು",
      navVenue: "ಸ್ಥಳ",
    },
  };

  const LANG_ORDER = ["en", "te", "kn"];
  let currentLangIndex = 0;

  // --------------------------------------------------------------------------
  // Toast Helper
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // --------------------------------------------------------------------------
  // Procedural SVG Decor Hydration
  // --------------------------------------------------------------------------
  function hydrateDecor() {
    document.querySelectorAll("[data-rose]").forEach((el) => {
      el.innerHTML = ART.createPaperRoseSVG(el.dataset.rose);
    });
    document.querySelectorAll("[data-blossom]").forEach((el) => {
      el.innerHTML = ART.createBlossomSVG(el.dataset.blossom);
    });
    document.querySelectorAll("[data-ganesh]").forEach((el) => {
      el.innerHTML = ART.createGaneshMedallionSVG(el.dataset.ganesh);
    });

    const templeBells = document.getElementById("hero-temple-bells");
    if (templeBells && ART.createTempleBellsSVG) {
      templeBells.innerHTML = ART.createTempleBellsSVG();
    }
  }

  // Fixed Signature Theme: Rajasthani Terracotta & Marigold
  document.body.setAttribute("data-theme", "terracotta");

  // --------------------------------------------------------------------------
  // Hydrate Content & ml3 Letter-by-Letter Cursive Reveal Helpers
  // --------------------------------------------------------------------------
  const ML3_TARGET_SELECTOR = [
    ".hero-mantra",
    ".hero-eyebrow",
    ".couple-name",
    ".parent-line",
    ".hero-invite-copy",
    ".sec-eyebrow",
    ".sec-title",
    "#keepsake-reveal .keepsake-day",
    "#keepsake-reveal .keepsake-full-date",
    "#keepsake-reveal .scroll-pill",
    "#keepsake-reveal .scroll-venue",
    "#events-showcase .event-banner-content span",
    "#events-showcase .event-banner-content h3",
    "#events-showcase .event-detail-row strong",
    ".travel-item strong",
    ".travel-item p",
    ".address-box h3",
    ".address-box p",
    ".closing-quote",
    ".closing-note",
    ".closing-family",
  ].join(", ");

  const graphemeSegmenter =
    typeof Intl !== "undefined" && Intl.Segmenter
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
      : null;

  function wrapMl3Text(el, markDone = false) {
    if (!el) return;
    const raw = (el.dataset.ml3Text ?? el.textContent).trim().replace(/\s+/g, " ");
    el.dataset.ml3Text = raw;
    el.classList.add("ml3-reveal");
    el.classList.toggle("ml3-done", markDone);
    delete el.dataset.ml3Animated;
    el.innerHTML = "";

    const words = raw ? raw.split(" ") : [];
    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "ml3-word";
      const clusters = graphemeSegmenter
        ? Array.from(graphemeSegmenter.segment(word), (s) => s.segment)
        : Array.from(word);

      clusters.forEach((ch) => {
        const span = document.createElement("span");
        span.className = "letter";
        span.textContent = ch;
        wordSpan.appendChild(span);
      });

      el.appendChild(wordSpan);
      if (wIdx < words.length - 1) {
        el.appendChild(document.createTextNode(" "));
      }
    });
  }

  function prepareMl3Targets(root = document, markDone = false) {
    root.querySelectorAll(ML3_TARGET_SELECTOR).forEach((el) => {
      wrapMl3Text(el, markDone);
    });
  }

  function animateMl3Element(el, startDelay = 0) {
    if (!el || el.dataset.ml3Animated === "1") return;
    const letters = el.querySelectorAll(".letter");
    if (!letters.length) return;
    el.dataset.ml3Animated = "1";

    const total = letters.length;
    const isShort = total <= 18;
    const stepDelay = isShort ? 80 : Math.min(48, Math.max(18, Math.round(1150 / total)));
    const duration = isShort ? 1050 : 750;

    if (typeof window.anime === "function") {
      window.anime.timeline({ loop: false }).add({
        targets: letters,
        opacity: [0, 1],
        easing: "easeInOutQuad",
        duration,
        delay: (_target, i) => startDelay + stepDelay * (i + 1),
        complete: () => el.classList.add("ml3-done"),
      });
      return;
    }

    letters.forEach((span, i) => {
      const anim = span.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration,
        delay: startDelay + stepDelay * (i + 1),
        easing: "cubic-bezier(0.455, 0.03, 0.515, 0.955)",
        fill: "forwards",
      });
      if (i === total - 1) {
        anim.onfinish = () => el.classList.add("ml3-done");
      }
    });
  }

  function playContainerMl3(container, baseDelay = 0, excludeSelector = null) {
    if (!container) return;
    let order = 0;
    container.querySelectorAll(".ml3-reveal").forEach((el) => {
      if (excludeSelector && el.closest(excludeSelector)) return;
      if (el.dataset.ml3Animated === "1") return;
      animateMl3Element(el, baseDelay + order * 140);
      order++;
    });
  }

  function hydrateContent() {
    const { couple, date, venue, guestGuide, closing, deityBackdrop } = CFG;

    const deityBg = document.getElementById("deity-bg");
    if (deityBg && deityBackdrop && deityBackdrop.enabled && deityBackdrop.image) {
      deityBg.style.backgroundImage = `url('${deityBackdrop.image}')`;
      deityBg.style.setProperty("--deity-opacity", String(deityBackdrop.opacity ?? 0.18));
    }

    document.getElementById("mono-left").textContent = couple.monogramLeft;
    document.getElementById("mono-right").textContent = couple.monogramRight;
    document.getElementById("seal-initials").textContent = `${couple.monogramLeft} & ${couple.monogramRight}`;
    const paperCrest = document.getElementById("paper-fallback-crest");
    if (paperCrest) paperCrest.textContent = `${couple.monogramLeft} & ${couple.monogramRight}`;
    document.getElementById("cover-couple-sub").textContent = `${couple.firstName} & ${couple.secondName}`;
    document.getElementById("inside-first-name").textContent = couple.firstName;
    document.getElementById("inside-second-name").textContent = couple.secondName;

    const backdrop = document.getElementById("hero-photo-backdrop");
    const backdropBlur = document.getElementById("hero-photo-blur");
    if (couple.heroBackdropImage) {
      if (backdrop) backdrop.src = couple.heroBackdropImage;
      if (backdropBlur) backdropBlur.src = couple.heroBackdropImage;
    }

    document.getElementById("hero-first").textContent = couple.firstName;
    document.getElementById("hero-second").textContent = couple.secondName;
    document.getElementById("hero-first-parents").textContent = couple.firstParents;
    document.getElementById("hero-second-parents").textContent = couple.secondParents;
    document.getElementById("hero-invite-copy").textContent = couple.heroInviteLine;

    document.getElementById("scroll-day").textContent = date.dayOfWeek;
    document.getElementById("scroll-date").textContent = `${date.displayDate} ${date.year}`;
    document.getElementById("scroll-muhurtham").textContent = date.muhurthamLabel;
    document.getElementById("scroll-venue").textContent = venue.fullAddress;

    // Guest Stay
    document.getElementById("travel-list").innerHTML = guestGuide.stayInfo
      .map(
        (tip) => `
        <div class="travel-item">
          <strong>${tip.title}</strong>
          <p>${tip.detail}</p>
        </div>`
      )
      .join("");

    // Venue & Maps
    document.getElementById("map-origin-text").textContent = venue.mapStartLabel || "Your Place";
    document.getElementById("map-dest-text").textContent = venue.shortOriginLabel;
    document.getElementById("loc-venue-name").textContent = venue.name;
    document.getElementById("loc-venue-city").textContent = venue.cityLine;
    document.getElementById("map-card-link").href = venue.mapsUrl;
    document.getElementById("directions-btn").href = venue.mapsUrl;

    // Closing
    document.getElementById("closing-quote").textContent = closing.sanskritQuote;
    document.getElementById("closing-note").textContent = closing.note;
    document.getElementById("closing-family").textContent = closing.signature;

    // Google Calendar Link
    const gcalStart = date.isoStart.replace(/[-:]/g, "").replace(/\+.*$/, "");
    const gcalEnd = date.isoEnd.replace(/[-:]/g, "").replace(/\+.*$/, "");
    const gcalParams = new URLSearchParams({
      action: "TEMPLATE",
      text: date.calendarTitle,
      dates: `${gcalStart}/${gcalEnd}`,
      details: date.calendarDescription,
      location: venue.fullAddress,
    });
    document.getElementById("gcal-link").href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;
  }

  // --------------------------------------------------------------------------
  // Palace Mandapam Doors Opening & Replay
  // --------------------------------------------------------------------------
  const gateStage = document.getElementById("gate-stage");
  const gateTrigger = document.getElementById("gate-trigger");
  const openGateBtn = document.getElementById("open-gate-btn");
  let gateOpened = false;

  function playHeroMl3() {
    playContainerMl3(document.getElementById("hero-section"), 180);
  }

  // Prevent browser from restoring a middle-of-page scroll position behind the entrance gates
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  function forceScrollTop() {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  forceScrollTop();

  let onInviteOpenedScrollInit = null;

  function runGateMl5Animation() {
    if (typeof window.anime === "function") {
      window.anime
        .timeline({ loop: false })
        .add({
          targets: ".ml5 .line",
          opacity: [0.5, 1],
          scaleX: [0, 1],
          easing: "easeInOutExpo",
          duration: 700,
        })
        .add({
          targets: ".ml5 .line",
          duration: 600,
          easing: "easeOutExpo",
          translateY: (_el, i) => `${-0.625 + 0.625 * 2 * i}em`,
        })
        .add({
          targets: ".ml5 .ampersand",
          opacity: [0, 1],
          scaleY: [0.5, 1],
          easing: "easeOutExpo",
          duration: 600,
          offset: "-=600",
        })
        .add({
          targets: ".ml5 .letters-left",
          opacity: [0, 1],
          translateX: ["0.5em", 0],
          easing: "easeOutExpo",
          duration: 600,
          offset: "-=300",
        })
        .add({
          targets: ".ml5 .letters-right",
          opacity: [0, 1],
          translateX: ["-0.5em", 0],
          easing: "easeOutExpo",
          duration: 600,
          offset: "-=600",
        })
        .add({
          targets: ".ml5",
          opacity: 0,
          duration: 1000,
          easing: "easeOutExpo",
          delay: 900,
        });
      return;
    }

    // Offline fallback using Web Animations API with equivalent ml5 timings
    const inOutExpo = "cubic-bezier(0.87, 0, 0.13, 1)";
    const outExpo = "cubic-bezier(0.16, 1, 0.3, 1)";
    const lines = document.querySelectorAll(".ml5 .line");
    lines.forEach((line, i) => {
      line.animate(
        [
          { opacity: 0.5, transform: "translateY(0) scaleX(0)" },
          { opacity: 1, transform: "translateY(0) scaleX(1)" },
        ],
        { duration: 700, easing: inOutExpo, fill: "forwards" }
      );
      const yOffset = `${-0.625 + 0.625 * 2 * i}em`;
      line.animate(
        [
          { opacity: 1, transform: "translateY(0) scaleX(1)" },
          { opacity: 1, transform: `translateY(${yOffset}) scaleX(1)` },
        ],
        { duration: 600, delay: 700, easing: outExpo, fill: "forwards" }
      );
    });

    const ampersand = document.querySelector(".ml5 .ampersand");
    if (ampersand) {
      ampersand.animate(
        [
          { opacity: 0, transform: "scaleY(0.5)" },
          { opacity: 1, transform: "scaleY(1)" },
        ],
        { duration: 600, delay: 700, easing: outExpo, fill: "forwards" }
      );
    }

    const leftLetters = document.querySelector(".ml5 .letters-left");
    if (leftLetters) {
      leftLetters.animate(
        [
          { opacity: 0, transform: "translateX(0.5em)" },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 600, delay: 1000, easing: outExpo, fill: "forwards" }
      );
    }

    const rightLetters = document.querySelector(".ml5 .letters-right");
    if (rightLetters) {
      rightLetters.animate(
        [
          { opacity: 0, transform: "translateX(-0.5em)" },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 600, delay: 1000, easing: outExpo, fill: "forwards" }
      );
    }

    const ml5Root = document.querySelector(".ml5");
    if (ml5Root) {
      ml5Root.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 1000,
        delay: 2500,
        easing: outExpo,
        fill: "forwards",
      });
    }
  }

  function openGate() {
    if (gateOpened) return;
    gateOpened = true;
    forceScrollTop();
    gateStage.classList.add("unlatching");
    startMusic();

    // Step 1: After seal unlatches & center seam light peeks through, swing doors realistically inward
    setTimeout(() => {
      gateStage.classList.remove("unlatching");
      gateStage.classList.add("opening");
    }, 240);

    // Step 2: Start ml5 horizontal line + outward name reveal inside the illuminated sanctum
    setTimeout(runGateMl5Animation, 480);

    // Step 3: Glide smoothly through the open palace doorway into the main invitation
    setTimeout(() => {
      gateStage.classList.add("zoom-out");
      document.body.classList.remove("locked");
      document.body.classList.add("invite-opened");
      forceScrollTop();
      requestAnimationFrame(() => {
        forceScrollTop();
        playHeroMl3();
        if (onInviteOpenedScrollInit) onInviteOpenedScrollInit();
      });
    }, 2900);
  }

  gateTrigger.addEventListener("click", openGate);
  openGateBtn.addEventListener("click", openGate);
  gateTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openGate();
    }
  });

  // --------------------------------------------------------------------------
  // 3D Paper Crumple Unfold (Starts Crumpled, Permanently Unfolds on Tap)
  // --------------------------------------------------------------------------
  const keepsakeCard = document.getElementById("keepsake-card");
  const tasselTrigger = document.getElementById("tassel-trigger");
  const paperCrumpleRoot = document.getElementById("paper-crumple-root");
  const paperCrumpleCanvas = document.getElementById("paper-crumple-canvas");
  const paperCrumpleHit = document.getElementById("paper-crumple-hit");
  let keepsakeOpened = false;
  let paperCrumpleCtrl = null;

  if (typeof window.initThemePaperCrumple === "function" && paperCrumpleRoot && paperCrumpleCanvas && paperCrumpleHit) {
    window
      .initThemePaperCrumple({
        root: paperCrumpleRoot,
        canvas: paperCrumpleCanvas,
        hit: paperCrumpleHit,
        initials: `${CFG.couple.monogramLeft} & ${CFG.couple.monogramRight}`,
        width: 340,
        height: 360,
        crumpleAmount: 0.85,
        releaseDuration: 2.1,
        foldCount: 6,
        foldSharpness: 0.6,
        wrinkleDepth: 0.65,
        creaseStrength: 0.08,
        paperColor: "#f5e9d7",
        paperTexture: 0.24,
        roughness: 0.92,
        lightIntensity: 1.8,
        lightAngle: -35,
        shadow: true,
        shadowOpacity: 0.16,
        rotation: -4,
        seed: 7,
        detail: 44,
        onUnfold: () => {
          keepsakeCard.classList.add("opening");
          setTimeout(() => {
            keepsakeCard.classList.add("opened");
            playContainerMl3(document.getElementById("keepsake-reveal"), 350);
          }, 1050);
        },
      })
      .then((ctrl) => {
        if (keepsakeOpened) {
          ctrl?.dispose();
          return;
        }
        paperCrumpleCtrl = ctrl;
      })
      .catch(() => {});
  }

  function revealSaveTheDatePaper() {
    if (keepsakeOpened) return;
    keepsakeOpened = true;
    tasselTrigger.setAttribute("aria-expanded", "true");
    if (paperCrumpleCtrl) {
      paperCrumpleCtrl.unfold();
    } else {
      paperCrumpleRoot?.classList.add("paper-unfolding", "paper-settled");
      keepsakeCard.classList.add("opening");
      setTimeout(() => {
        keepsakeCard.classList.add("opened");
        playContainerMl3(document.getElementById("keepsake-reveal"), 350);
      }, 1050);
    }
  }

  tasselTrigger.addEventListener("click", revealSaveTheDatePaper);
  paperCrumpleHit?.addEventListener("click", revealSaveTheDatePaper);
  paperCrumpleHit?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      revealSaveTheDatePaper();
    }
  });

  function updateCountdown() {
    const target = new Date(CFG.date.isoStart).getTime();
    const diff = target - Date.now();
    const daysEl = document.getElementById("cd-days");
    const hrsEl = document.getElementById("cd-hours");
    const minEl = document.getElementById("cd-mins");
    const secEl = document.getElementById("cd-secs");

    if (Number.isNaN(target) || diff <= 0) {
      daysEl.textContent = "00";
      hrsEl.textContent = "00";
      minEl.textContent = "00";
      secEl.textContent = "00";
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    daysEl.textContent = String(Math.floor(totalSec / 86400)).padStart(2, "0");
    hrsEl.textContent = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, "0");
    minEl.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    secEl.textContent = String(totalSec % 60).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Real .ics Download
  document.getElementById("add-calendar-btn").addEventListener("click", () => {
    const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//LaahariAkshaya//WeddingInvite//EN",
      "BEGIN:VEVENT",
      `UID:laahari-akshaya-2027@wedding`,
      `DTSTAMP:${fmt(new Date().toISOString())}`,
      `DTSTART:${fmt(CFG.date.isoStart)}`,
      `DTEND:${fmt(CFG.date.isoEnd)}`,
      `SUMMARY:${CFG.date.calendarTitle}`,
      `DESCRIPTION:${CFG.date.calendarDescription}`,
      `LOCATION:${CFG.venue.fullAddress}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Laahari-Akshaya-2027-Wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite downloaded");
  });

  // --------------------------------------------------------------------------
  // 3. Wedding Festivities: Pill Tabs + Editorial Showcase Card
  // --------------------------------------------------------------------------
  const eventsTabsEl = document.getElementById("events-tabs");
  const eventsShowcaseEl = document.getElementById("events-showcase");
  const eventsDotsEl = document.getElementById("events-dots");
  let activeEventIdx = 0;

  function renderFestivities(index, animateText = true, direction = 0) {
    const list = CFG.festivities;
    activeEventIdx = (index + list.length) % list.length;
    const ev = list[activeEventIdx];
    const dirClass = direction > 0 ? "swipe-next" : direction < 0 ? "swipe-prev" : "";

    eventsTabsEl.innerHTML = list
      .map(
        (item, idx) => `
        <button type="button" class="event-pill-tab ${idx === activeEventIdx ? "active" : ""}" role="tab" aria-selected="${idx === activeEventIdx}" data-ev-idx="${idx}">
          ${item.title.split(" ")[0]}
        </button>`
      )
      .join("");

    eventsShowcaseEl.innerHTML = `
      <article class="event-editorial-card ${dirClass}">
        <div class="event-banner">
          <div class="event-banner-media" aria-hidden="true">
            <img class="event-banner-blur" src="${ev.bgImage}" style="object-position:${ev.bgPos || "center 48%"}" alt="" />
            <img class="event-banner-img" src="${ev.bgImage}" style="object-position:${ev.bgPos || "center 48%"}" alt="${ev.title} ceremony photo" />
          </div>
          <div class="event-banner-content">
            <div>
              <span>${ev.dateLine}</span>
              <h3>${ev.title}</h3>
            </div>
            <div class="event-icon-badge">${ART.createEventIconSVG(ev.icon)}</div>
          </div>
        </div>
        <div class="event-details-body">
          <div class="event-detail-row">
            <span>Timing</span>
            <strong>${ev.timeLine}</strong>
          </div>
          <div class="event-detail-row">
            <span>Venue</span>
            <strong>${ev.venueLine}</strong>
          </div>
          <div class="dress-box">
            <span class="dress-swatch" style="background:${ev.dressSwatch}"></span>
            <span>Dress Code: <strong>${ev.dressCode}</strong></span>
          </div>
        </div>
      </article>`;

    eventsDotsEl.innerHTML = list
      .map((_, idx) => `<button type="button" class="carousel-dot ${idx === activeEventIdx ? "active" : ""}" aria-label="Ceremony ${idx + 1}" data-ev-dot="${idx}"></button>`)
      .join("");

    eventsTabsEl.querySelectorAll("[data-ev-idx]").forEach((b) => {
      b.addEventListener("click", () => {
        const nextIdx = Number(b.dataset.evIdx);
        renderFestivities(nextIdx, true, nextIdx >= activeEventIdx ? 1 : -1);
      });
    });
    eventsDotsEl.querySelectorAll("[data-ev-dot]").forEach((d) => {
      d.addEventListener("click", () => {
        const nextIdx = Number(d.dataset.evDot);
        renderFestivities(nextIdx, true, nextIdx >= activeEventIdx ? 1 : -1);
      });
    });

    const festivitiesSec = document.getElementById("festivities-section");
    const shouldRevealNow = animateText && gateOpened && festivitiesSec && festivitiesSec.classList.contains("in-view");
    prepareMl3Targets(eventsShowcaseEl, false);
    if (shouldRevealNow) {
      playContainerMl3(eventsShowcaseEl, 60);
    }
  }

  function attachHorizontalSwipe(el, onPrev, onNext) {
    let startX = null;
    let startY = null;
    let lastTouchAt = 0;

    el.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || !e.touches.length) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        lastTouchAt = Date.now();
      },
      { passive: true }
    );

    el.addEventListener(
      "touchend",
      (e) => {
        if (startX === null || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        startX = null;
        startY = null;
        lastTouchAt = Date.now();
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0) onNext();
          else onPrev();
        }
      },
      { passive: true }
    );

    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || Date.now() - lastTouchAt < 350) return;
      startX = e.clientX;
      startY = e.clientY;
    });

    el.addEventListener("pointerup", (e) => {
      if (e.pointerType === "touch" || Date.now() - lastTouchAt < 350 || startX === null) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext();
        else onPrev();
      }
    });
  }

  attachHorizontalSwipe(
    eventsShowcaseEl,
    () => renderFestivities(activeEventIdx - 1, true, -1),
    () => renderFestivities(activeEventIdx + 1, true, 1)
  );

  document.getElementById("events-prev").addEventListener("click", () => renderFestivities(activeEventIdx - 1, true, -1));
  document.getElementById("events-next").addEventListener("click", () => renderFestivities(activeEventIdx + 1, true, 1));
  renderFestivities(0, false, 0);

  // --------------------------------------------------------------------------
  // 4. Our Story / Memories: 3D Infinite Spiral + Tap-to-Enlarge Lightbox
  // --------------------------------------------------------------------------
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let spiralPausedByLightbox = false;

  function openLightbox(photo) {
    spiralPausedByLightbox = true;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    spiralPausedByLightbox = false;
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  const spiralRoot = document.getElementById("story-spiral");
  const storyStage = document.getElementById("story-stage");
  const storyCaptionEl = document.getElementById("story-active-caption");
  const photos = CFG.storyPhotos;

  if (spiralRoot && storyStage && photos.length > 0) {
    const spiralCfg = {
      speed: 0.55,
      direction: "up",
      animationMode: "auto",
      radius: 170,
      cardWidth: 108,
      cardHeight: 124,
      verticalSpacing: 58,
      perspective: 1000,
      cardsPerTurn: 7,
      rotation: 0,
      cardTilt: 0,
      cardRadius: 12,
      centerScale: 1.24,
      edgeFade: 0.3,
      edgeBlur: 6,
      pauseOnHover: true,
      grayscale: 0,
    };

    const spiralItems = [...photos, ...photos].map((p, i) => ({
      ...p,
      storyIdx: i % photos.length,
    }));

    spiralRoot.style.perspective = `${spiralCfg.perspective}px`;
    spiralRoot.style.setProperty("--infinite-spiral-card-width", `${spiralCfg.cardWidth}px`);
    spiralRoot.style.setProperty("--infinite-spiral-card-height", `${spiralCfg.cardHeight}px`);
    spiralRoot.style.setProperty("--infinite-spiral-card-radius", `${spiralCfg.cardRadius}px`);

    storyStage.innerHTML = spiralItems
      .map(
        (item, index) => `
        <button
          type="button"
          class="infinite-spiral__item"
          data-spiral-idx="${index}"
          style="width:${spiralCfg.cardWidth}px;height:${spiralCfg.cardHeight}px;border-radius:${spiralCfg.cardRadius}px"
          role="listitem"
          aria-label="Enlarge photo: ${item.caption}"
        >
          <img
            class="infinite-spiral__image ${item.contain ? "is-family" : ""}"
            src="${item.src}"
            alt="${item.caption}"
            loading="${index < 7 ? "eager" : "lazy"}"
            draggable="false"
            style="filter:grayscale(${spiralCfg.grayscale})"
          />
        </button>`
      )
      .join("");

    const cardEls = [...storyStage.querySelectorAll(".infinite-spiral__item")];

    const clampNum = (val, min, max) => Math.min(Math.max(val, min), max);
    const modNum = (val, div) => ((val % div) + div) % div;
    const smoothstepNum = (min, max, val) => {
      const x = clampNum((val - min) / (max - min || 1), 0, 1);
      return x * x * (3 - 2 * x);
    };

    let progress = 0;
    let targetProgress = 0;
    let autoSpeed = 0;
    let isHovered = false;
    let isSpiralVisible = true;
    let lastFocusIdx = -1;
    let bounds = spiralRoot.getBoundingClientRect();
    let prevTime = performance.now();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        bounds = spiralRoot.getBoundingClientRect();
      });
      ro.observe(spiralRoot);
    }

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        ([entry]) => {
          isSpiralVisible = entry.isIntersecting;
        },
        { threshold: 0.02 }
      );
      io.observe(spiralRoot);
    }

    // Only pause on hover for real mouse cursors so touch taps never leave sticky hover on mobile
    spiralRoot.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") isHovered = true;
    });
    spiralRoot.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") isHovered = false;
    });

    // Mobile & desktop tap detection to enlarge tapped photo and pause spiral until closed
    let tapStartX = 0;
    let tapStartY = 0;
    cardEls.forEach((btn, idx) => {
      btn.addEventListener(
        "pointerdown",
        (e) => {
          tapStartX = e.clientX;
          tapStartY = e.clientY;
        },
        { passive: true }
      );

      btn.addEventListener("click", (e) => {
        const moved = Math.hypot((e.clientX || tapStartX) - tapStartX, (e.clientY || tapStartY) - tapStartY);
        if (moved > 18) return;
        const item = spiralItems[idx];
        if (item) openLightbox(item);
      });
    });

    const reducedMotionMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updateSpiralCaption(storyIdx) {
      if (!storyCaptionEl || storyIdx === lastFocusIdx) return;
      lastFocusIdx = storyIdx;
      const nextCaption = photos[storyIdx].caption;
      storyCaptionEl.textContent = nextCaption;
      storyCaptionEl.dataset.ml3Text = nextCaption;
      storyCaptionEl.classList.add("ml3-reveal", "ml3-done");
    }

    updateSpiralCaption(0);

    function renderSpiral(now) {
      const delta = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const motionPaused = spiralPausedByLightbox || (spiralCfg.pauseOnHover && isHovered);
      const dirMult = spiralCfg.direction === "down" ? -1 : 1;
      const desiredSpeed =
        isSpiralVisible && !reducedMotionMQ.matches && !motionPaused
          ? spiralCfg.speed * dirMult
          : 0;
      const speedBlend = 1 - Math.exp(-delta * 7);
      autoSpeed += (desiredSpeed - autoSpeed) * speedBlend;
      targetProgress += autoSpeed * delta;

      const followBlend = 1 - Math.exp(-delta * 11);
      progress += (targetProgress - progress) * followBlend;

      const count = spiralItems.length;
      const half = count / 2;
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      const fit = Math.min(1, width / (spiralCfg.cardWidth * 2.8), height / (spiralCfg.cardHeight * 2.35));
      const responsiveRadius = Math.min(spiralCfg.radius, Math.max(72, width * 0.36)) * fit;
      const fadeStart = clampNum(1 - spiralCfg.edgeFade, 0, 0.98);
      const turnSize = Math.max(spiralCfg.cardsPerTurn, 1);

      let frontMostStoryIdx = lastFocusIdx >= 0 ? lastFocusIdx : 0;
      let frontMostScore = -Infinity;

      for (let index = 0; index < count; index++) {
        const card = cardEls[index];
        if (!card) continue;
        let offset = index - progress;
        offset = modNum(offset + half, count) - half;

        const edge = Math.min(Math.abs(offset) / Math.max(half, 1), 1);
        const opacity = 1 - smoothstepNum(fadeStart, 1, edge);
        const focus = 1 - Math.min(Math.abs(offset) / Math.max(turnSize * 0.65, 1), 1);
        const scale = (1 + (spiralCfg.centerScale - 1) * focus) * fit;
        const angle = offset * (360 / turnSize) + spiralCfg.rotation;
        const angleRadians = (angle * Math.PI) / 180;
        const x = Math.sin(angleRadians) * responsiveRadius;
        const z = Math.cos(angleRadians) * responsiveRadius;
        const depthScale = clampNum(spiralCfg.perspective / Math.max(spiralCfg.perspective - z, 1), 0.72, 1.45);
        const visualScale = scale * depthScale;
        const depth = (z / Math.max(responsiveRadius, 1) + 1) / 2;
        const blur = spiralCfg.edgeBlur * smoothstepNum(0.35, 1, edge);

        if (depth > frontMostScore && Math.abs(offset) < 1.2) {
          frontMostScore = depth;
          frontMostStoryIdx = spiralItems[index].storyIdx;
        }

        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, ${(offset * spiralCfg.verticalSpacing * fit).toFixed(2)}px, 0) rotateZ(${spiralCfg.cardTilt}deg) scale(${visualScale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : "none";
        card.style.zIndex = String(Math.round(depth * 1000) + index);
      card.style.pointerEvents = opacity > 0.15 ? "auto" : "none";
      }

      if (width > 1 && height > 1) {
        updateSpiralCaption(frontMostStoryIdx);
      }
      requestAnimationFrame(renderSpiral);
    }

    window.addEventListener("resize", () => {
      bounds = spiralRoot.getBoundingClientRect();
    });
    requestAnimationFrame(renderSpiral);
  }

  // --------------------------------------------------------------------------
  // Copy Address & Share
  // --------------------------------------------------------------------------
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  document.getElementById("copy-address-btn").addEventListener("click", () => {
    copyText(CFG.venue.fullAddress, "Venue address copied!");
  });

  async function shareInvitation() {
    const shareData = {
      title: `${CFG.couple.firstName} & ${CFG.couple.secondName} — Wedding Invitation`,
      text: `You are warmly invited to the wedding of ${CFG.couple.firstName} & ${CFG.couple.secondName}!`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }
    copyText(window.location.href, "Invitation link copied to share!");
  }

  document.getElementById("share-top-btn").addEventListener("click", shareInvitation);

  // --------------------------------------------------------------------------
  // Ambient Music / Soft Indian Pentatonic Chime
  // --------------------------------------------------------------------------
  const musicBtn = document.getElementById("music-toggle");
  let isPlaying = false;
  let audioEl = null;
  let audioCtx = null;
  let chimeInterval = null;

  function playAmbientNote(freq, duration = 2.2) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function startChime() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;
    playAmbientNote(notes[0]);
    chimeInterval = setInterval(() => {
      const freq = notes[(step * 2 + (step % 3)) % notes.length];
      playAmbientNote(freq);
      step++;
    }, 1150);
  }

  function startMusic() {
    if (isPlaying) return;
    if (CFG.audio.customTrackUrl) {
      if (!audioEl) {
        audioEl = new Audio(CFG.audio.customTrackUrl);
        audioEl.loop = true;
        audioEl.volume = 0.72;
        audioEl.addEventListener("ended", () => {
          audioEl.currentTime = 0;
          audioEl.play().catch(() => {});
        });
      }
      audioEl.play().catch(() => startChime());
    } else {
      startChime();
    }
    isPlaying = true;
    musicBtn.classList.add("playing");
  }

  function stopAudio() {
    if (audioEl) audioEl.pause();
    if (chimeInterval) {
      clearInterval(chimeInterval);
      chimeInterval = null;
    }
    isPlaying = false;
    musicBtn.classList.remove("playing");
  }

  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startMusic();
    }
  });

  // --------------------------------------------------------------------------
  // Multilingual Switching (EN / Telugu / Kannada)
  // --------------------------------------------------------------------------
  function applyLanguage(langCode) {
    const dict = I18N[langCode] || I18N.en;
    document.body.classList.remove("lang-te", "lang-kn");
    if (langCode === "te") document.body.classList.add("lang-te");
    if (langCode === "kn") document.body.classList.add("lang-kn");

    document.title = dict.pageTitle;
    document.getElementById("lang-label").textContent = dict.nextLabel;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!dict[key]) return;
      if (el.classList.contains("ml3-reveal")) {
        const wasDone = el.classList.contains("ml3-done") || el.dataset.ml3Animated === "1";
        el.dataset.ml3Text = dict[key];
        wrapMl3Text(el, wasDone);
        if (wasDone) el.dataset.ml3Animated = "1";
      } else {
        el.textContent = dict[key];
      }
    });
  }

  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLangIndex = (currentLangIndex + 1) % LANG_ORDER.length;
    applyLanguage(LANG_ORDER[currentLangIndex]);
  });

  // --------------------------------------------------------------------------
  // Scroll Reveal & Active Bottom Nav Highlight
  // --------------------------------------------------------------------------
  function revealSectionContent(sec) {
    if (!sec || !gateOpened || sec.dataset.sectionRevealed === "1") return;
    sec.dataset.sectionRevealed = "1";
    sec.classList.add("in-view");
    playContainerMl3(sec, 60, "#keepsake-reveal");
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && gateOpened) {
          revealSectionContent(entry.target);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  onInviteOpenedScrollInit = () => {
    document.querySelectorAll(".reveal-soft").forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        revealSectionContent(sec);
      } else {
        revealObserver.observe(sec);
      }
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!gateOpened) return;
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 120) {
        document.querySelectorAll(".reveal-soft").forEach((sec) => revealSectionContent(sec));
      }
    },
    { passive: true }
  );

  const navLinks = document.querySelectorAll(".bottom-nav a, .scroll-cue");
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  const bottomNavLinks = document.querySelectorAll(".bottom-nav a");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          bottomNavLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
        }
      });
    },
    { threshold: 0.4 }
  );

  ["hero-section", "save-date-section", "festivities-section", "story-section", "location-section"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    }
  );

  // Initialize
  hydrateDecor();
  hydrateContent();
  prepareMl3Targets(document, false);
  applyLanguage("en");
})();
