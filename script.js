// Enhance all smartphone frames with signal/battery icons and native "RCS message" composer bar
(function initPhoneChrome() {
  const signalSvg = `
    <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor" aria-hidden="true">
      <rect x="0" y="6" width="2.2" height="4" rx="0.6"/>
      <rect x="3.5" y="4" width="2.2" height="6" rx="0.6"/>
      <rect x="7" y="2" width="2.2" height="8" rx="0.6"/>
      <rect x="10.5" y="0" width="2.2" height="10" rx="0.6"/>
    </svg>
    <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true">
      <rect x="0.7" y="0.7" width="14.2" height="8.6" rx="2" stroke="currentColor" stroke-width="1.2"/>
      <rect x="2" y="2" width="11.5" height="6" rx="1" fill="currentColor"/>
      <path d="M16.3 3.5V6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
    </svg>
  `;

  document.querySelectorAll('.phone-signal').forEach((el) => {
    el.innerHTML = signalSvg;
  });

  document.querySelectorAll('.phone-frame, .phone-rcs').forEach((phone) => {
    if (phone.querySelector('.rcs-composer')) return;
    const composer = document.createElement('div');
    composer.className = 'rcs-composer';
    composer.setAttribute('aria-hidden', 'true');
    composer.innerHTML = `
      <span class="composer-plus">+</span>
      <div class="composer-pill">
        <span>RCS message</span>
        <span class="composer-mic">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
            <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
            <line x1="12" x2="12" y1="19" y2="22"/>
          </svg>
        </span>
      </div>
    `;
    phone.appendChild(composer);
  });
})();

// TrueRoute — Interactive UI & Telemetry

(function initMobileDrawer() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  if (!toggle || !drawer || !closeBtn) return;

  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      closeBtn.focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => setDrawer(true));
  closeBtn.addEventListener('click', () => setDrawer(false));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setDrawer(false);
    }
  });
})();

// Mobile SMS vs RCS toggle
(function initCompareTabs() {
  const tabs = document.querySelectorAll('.compare-tab');
  const panels = document.querySelectorAll('.phone-mockup');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.compare;
      tabs.forEach((t) => {
        const active = t.dataset.compare === target;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => {
        p.classList.toggle('active-panel', p.dataset.panel === target);
      });
    });
  });
})();

// Interactive action button feedback inside Rich Card & Carousel
(function initActionToasts() {
  const buttons = document.querySelectorAll('[data-toast]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const phone = btn.closest('.phone-frame, .phone-mockup');
      const toast = phone ? phone.querySelector('.phone-toast') : null;
      if (!toast) return;
      toast.textContent = btn.dataset.toast;
      clearTimeout(toast._timer);
      toast._timer = setTimeout(() => {
        toast.textContent = '';
      }, 2600);
    });
  });
})();

// Carousel navigation & active dot indicator
(function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const prev = document.getElementById('carouselPrev');
  const next = document.getElementById('carouselNext');
  const dots = document.querySelectorAll('#carouselDots .dot');
  if (!track || !prev || !next) return;

  const step = 220;

  prev.addEventListener('click', () => {
    track.scrollBy({ left: -step, behavior: 'smooth' });
  });

  next.addEventListener('click', () => {
    track.scrollBy({ left: step, behavior: 'smooth' });
  });

  track.addEventListener('scroll', () => {
    const idx = Math.min(dots.length - 1, Math.round(track.scrollLeft / step));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  });
})();

// Suggested Replies & AI simulation
(function initAiReplies() {
  const thread = document.getElementById('aiChatThread');
  const bar = document.getElementById('suggestionBar');
  if (!thread || !bar) return;

  const responses = {
    'Track Order': 'Order #TR-4092 is 2 stops away with BlueDart Express. Estimated arrival: 2:15 PM today.',
    'Reschedule Delivery': 'No problem! Would you prefer tomorrow (10 AM – 1 PM) or evening (6 PM – 9 PM)?',
    'Talk to Stylist': 'Connecting you to Rhea, our footwear specialist. Feel free to share your size or fit question.'
  };

  bar.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const label = chip.dataset.reply;
      const userMsg = document.createElement('div');
      userMsg.className = 'msg-user';
      userMsg.textContent = label;
      thread.appendChild(userMsg);

      const botMsg = document.createElement('div');
      botMsg.className = 'msg-bot';
      botMsg.textContent = responses[label] || 'Got it — updating your request now.';
      setTimeout(() => {
        thread.appendChild(botMsg);
        requestAnimationFrame(() => {
          thread.scrollTop = thread.scrollHeight;
        });
      }, 220);

      thread.scrollTop = thread.scrollHeight;
    });
  });
})();

// Industry Use-Case Switcher + Live "RCS in Action" Animated Player
(function initUseCases() {
  const tabs = document.querySelectorAll('.uc-tab');
  const liveBody = document.getElementById('ucLiveBody');
  const progressFill = document.getElementById('ucProgressFill');
  const playToggle = document.getElementById('ucPlayToggle');
  const replayBtn = document.getElementById('ucReplayBtn');
  const phoneSender = document.getElementById('ucPhoneSender');
  const phoneAvatar = document.getElementById('ucPhoneAvatar');
  if (!tabs.length || !liveBody) return;

  const data = {
    retail: {
      badge: 'RETAIL & E-COMMERCE',
      title: 'Recover carts and drive repeat orders inside Messages',
      desc: 'Replace plain-text promo links with verified product cards, size selectors, and 1-tap UPI or checkout links that convert up to 4× higher than SMS.',
      stat1: '28%',
      lbl1: 'Avg. click-through rate',
      stat2: '3.8×',
      lbl2: 'Cart recovery lift',
      f1t: 'Abandoned Cart Drops',
      f1d: 'Send the exact product photo, live price, and a single "Complete Checkout" action button.',
      f2t: 'Live Order & Delivery Updates',
      f2d: 'Interactive courier tracking and 1-tap delivery slot rescheduling without app downloads.',
      f3t: 'Back-in-Stock & VIP Launches',
      f3d: 'Notify high-intent shoppers with verified carousels before inventory sells out.',
      sender: 'TrueRoute Store',
      avatar: 'TR',
      intro: 'Hey Priya — your AeroKnit v2 (UK 9) is still in your bag.',
      cardTitle: 'AeroKnit v2 · ₹6,499',
      cardDesc: 'Reserved for 15 mins with free express delivery.',
      actionLabel: 'Complete Checkout · ₹6,499',
      userTap: 'Complete Checkout · ₹6,499',
      followUp: 'Great! Pick a delivery window or pay via 1-tap UPI.',
      userTap2: 'Pay via UPI · Evening Slot',
      confirm: 'Order #TR-8841 confirmed! Arriving tomorrow 6–9 PM.'
    },
    fintech: {
      badge: 'BANKING & FINTECH',
      title: 'Verified trust for alerts, KYC & repayments',
      desc: 'Replace unverified links with Google-verified sender badges and interactive EMI, card, and KYC completion flows.',
      stat1: '95%',
      lbl1: 'Verified open rate',
      stat2: '42%',
      lbl2: 'Faster KYC completion',
      f1t: 'Verified Fraud & Card Alerts',
      f1d: 'Let cardholders confirm or freeze suspicious transactions in one tap with branded security.',
      f2t: 'Interactive EMI & Bill Pay',
      f2d: 'Embed due-date reminders with instant payment deep links and downloadable PDF statements.',
      f3t: '1-Tap Loan & Card Onboarding',
      f3d: 'Guide applicants through document upload and eligibility checks inside a single thread.',
      sender: 'Apex Bank Alerts',
      avatar: 'AB',
      intro: 'Hi Vikram — did you authorize ₹18,450 at Apple India?',
      cardTitle: 'Card ending ••4821',
      cardDesc: 'Mumbai · 2 mins ago. Tap below to confirm or lock card.',
      actionLabel: 'Yes, Authorize Payment',
      userTap: 'Yes, Authorize Payment',
      followUp: 'Approved. Would you like to convert this spend to a 3-month no-cost EMI?',
      userTap2: 'Keep as Full Payment',
      confirm: 'Done. Your card remains active and statement updated.'
    },
    travel: {
      badge: 'TRAVEL & MOBILITY',
      title: 'Boarding passes, gate alerts & seat upgrades in one thread',
      desc: 'Keep travelers informed with rich itinerary cards, live gate updates, and instant web check-in buttons—no extra app required.',
      stat1: '92%',
      lbl1: 'Check-in engagement',
      stat2: '30%',
      lbl2: 'Lower support volume',
      f1t: 'Rich Boarding & Ticket Passes',
      f1d: 'Deliver QR passes, terminal info, and baggage rules directly in native Messages.',
      f2t: 'Real-Time Delay & Gate Updates',
      f2d: 'Trigger instant rebooking or lounge-access quick replies when schedules shift.',
      f3t: 'Ancillary Seat & Meal Upgrades',
      f3d: 'Use scrollable carousels to upsell extra-legroom seats and airport transfers.',
      sender: 'IndiAir Express',
      avatar: 'IA',
      intro: 'Hi Neha — web check-in is open for Flight 6E-412 (DEL → BLR).',
      cardTitle: 'Gate B14 · Departs 18:40',
      cardDesc: 'Seat 12A assigned. Download your mobile boarding pass.',
      actionLabel: 'Get Boarding Pass',
      userTap: 'Get Boarding Pass',
      followUp: 'Boarding pass issued! Add Priority Baggage or Lounge Access?',
      userTap2: 'Just Boarding Pass',
      confirm: 'Boarding pass saved to Wallet. Have a great flight!'
    },
    health: {
      badge: 'HEALTHCARE & DIAGNOSTICS',
      title: 'Appointment confirmations & lab report delivery',
      desc: 'Reduce no-shows and support calls with verified clinic messages, 1-tap rescheduling, and secure PDF report delivery.',
      stat1: '35%',
      lbl1: 'Fewer missed visits',
      stat2: '10MB',
      lbl2: 'Direct PDF lab reports',
      f1t: 'Appointment Confirm & Reschedule',
      f1d: 'Patients confirm, cancel, or pick a new slot in one tap via suggested replies.',
      f2t: 'Encrypted Lab Report Delivery',
      f2d: 'Send verified diagnostic PDFs and doctor follow-up booking buttons in one card.',
      f3t: 'Prescription Refill Reminders',
      f3d: 'Automate recurring wellness reminders with instant pharmacy reorder actions.',
      sender: 'MetroCare Labs',
      avatar: 'MC',
      intro: 'Hi Arjun — your Comprehensive Health Panel report is ready.',
      cardTitle: 'Lab Report #MC-9021 (PDF)',
      cardDesc: 'Reviewed by Dr. Nair. View report or book follow-up.',
      actionLabel: 'Confirm 5:00 PM Follow-Up',
      userTap: 'Confirm 5:00 PM Follow-Up',
      followUp: 'Slot held for 5:00 PM today. Prefer video or in-clinic visit?',
      userTap2: 'Video Consultation',
      confirm: 'Confirmed! Video consultation link sent for 5:00 PM today.'
    }
  };

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  let currentKey = 'retail';
  let isPlaying = !prefersReduced;
  let timers = [];
  if (prefersReduced && playToggle) {
    playToggle.textContent = 'Play';
    playToggle.setAttribute('aria-label', 'Play animation');
  }

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function runSequence(key) {
    clearTimers();
    const item = data[key];
    if (!item) return;

    phoneSender.textContent = item.sender;
    phoneAvatar.textContent = item.avatar;
    liveBody.innerHTML = '';
    progressFill.style.transition = 'none';
    progressFill.style.width = '0%';

    if (!isPlaying) {
      renderStaticEndState(item);
      return;
    }

    requestAnimationFrame(() => {
      progressFill.style.transition = 'width 11.2s linear';
      progressFill.style.width = '100%';
    });

    // Step 1: Typing indicator
    const typing = document.createElement('div');
    typing.className = 'typing-dots anim-pop';
    typing.innerHTML = '<span></span><span></span><span></span>';
    liveBody.appendChild(typing);

    // Step 2: Verified intro + Rich Card
    timers.push(setTimeout(() => {
      typing.remove();
      const intro = document.createElement('div');
      intro.className = 'msg-bot anim-pop';
      intro.textContent = item.intro;
      liveBody.appendChild(intro);

      const card = document.createElement('div');
      card.className = 'live-card-box anim-pop';
      card.innerHTML = `
        <div class="live-card-title">${item.cardTitle}</div>
        <div class="live-card-desc">${item.cardDesc}</div>
        <div class="live-action-pill" id="liveTapTarget">${item.actionLabel}</div>
      `;
      liveBody.appendChild(card);
      liveBody.scrollTop = liveBody.scrollHeight;
    }, 900));

    // Step 3: Simulated user tap highlight
    timers.push(setTimeout(() => {
      const target = document.getElementById('liveTapTarget');
      if (target) target.classList.add('is-tapped');
    }, 2800));

    // Step 4: User first reply
    timers.push(setTimeout(() => {
      const userMsg = document.createElement('div');
      userMsg.className = 'msg-user anim-pop';
      userMsg.textContent = item.userTap;
      liveBody.appendChild(userMsg);
      liveBody.scrollTop = liveBody.scrollHeight;
    }, 3400));

    // Step 5: Brand follow-up question
    timers.push(setTimeout(() => {
      const followMsg = document.createElement('div');
      followMsg.className = 'msg-bot anim-pop';
      followMsg.textContent = item.followUp;
      liveBody.appendChild(followMsg);
      liveBody.scrollTop = liveBody.scrollHeight;
    }, 5200));

    // Step 6: User second reply
    timers.push(setTimeout(() => {
      const userMsg2 = document.createElement('div');
      userMsg2.className = 'msg-user anim-pop';
      userMsg2.textContent = item.userTap2;
      liveBody.appendChild(userMsg2);
      liveBody.scrollTop = liveBody.scrollHeight;
    }, 7000));

    // Step 7: Final verified confirmation
    timers.push(setTimeout(() => {
      const confirmMsg = document.createElement('div');
      confirmMsg.className = 'msg-bot anim-pop';
      confirmMsg.textContent = item.confirm;
      liveBody.appendChild(confirmMsg);
      liveBody.scrollTop = liveBody.scrollHeight;
    }, 8400));

    // Step 8: Loop sequence
    timers.push(setTimeout(() => {
      if (isPlaying) runSequence(currentKey);
    }, 11500));
  }

  function renderStaticEndState(item) {
    liveBody.innerHTML = `
      <div class="msg-bot">${item.intro}</div>
      <div class="live-card-box">
        <div class="live-card-title">${item.cardTitle}</div>
        <div class="live-card-desc">${item.cardDesc}</div>
        <div class="live-action-pill is-tapped">${item.actionLabel}</div>
      </div>
      <div class="msg-user">${item.userTap}</div>
      <div class="msg-bot">${item.followUp}</div>
      <div class="msg-user">${item.userTap2}</div>
      <div class="msg-bot">${item.confirm}</div>
    `;
    liveBody.scrollTop = liveBody.scrollHeight;
    progressFill.style.width = '100%';
  }

  playToggle?.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playToggle.textContent = isPlaying ? 'Pause' : 'Play';
    playToggle.setAttribute('aria-label', isPlaying ? 'Pause animation' : 'Play animation');
    if (isPlaying) {
      runSequence(currentKey);
    } else {
      clearTimers();
      renderStaticEndState(data[currentKey]);
    }
  });

  replayBtn?.addEventListener('click', () => {
    isPlaying = true;
    if (playToggle) playToggle.textContent = 'Pause';
    runSequence(currentKey);
  });

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.uc;
      const item = data[key];
      if (!item) return;

      currentKey = key;
      tabs.forEach((t) => {
        const active = t.dataset.uc === key;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      document.getElementById('ucBadge').textContent = item.badge;
      document.getElementById('ucTitle').textContent = item.title;
      document.getElementById('ucDesc').textContent = item.desc;
      document.getElementById('ucStat1').textContent = item.stat1;
      document.getElementById('ucLbl1').textContent = item.lbl1;
      document.getElementById('ucStat2').textContent = item.stat2;
      document.getElementById('ucLbl2').textContent = item.lbl2;
      document.getElementById('ucFlow1Title').textContent = item.f1t;
      document.getElementById('ucFlow1Desc').textContent = item.f1d;
      document.getElementById('ucFlow2Title').textContent = item.f2t;
      document.getElementById('ucFlow2Desc').textContent = item.f2d;
      document.getElementById('ucFlow3Title').textContent = item.f3t;
      document.getElementById('ucFlow3Desc').textContent = item.f3d;

      runSequence(key);
    });
  });

  runSequence(currentKey);
})();

// 3-Video Live RCS Reel Controller
(function initVideoReel() {
  const scenarios = [
    {
      bodyId: 'reelBody0',
      progId: 'reelProg0',
      intro: 'Hi Priya — your AeroKnit v2 (UK 7) is back in stock.',
      cardTitle: 'AeroKnit v2 · ₹6,499',
      cardDesc: 'Free same-day dispatch in Bengaluru & Mumbai.',
      action: 'Buy with 1-Tap UPI',
      tap1: 'Buy with 1-Tap UPI',
      followUp: 'UPI mandate ready. Confirm ₹6,499 payment?',
      tap2: 'Confirm & Pay',
      confirm: 'Paid! Order #TR-8841 ships today at 5:00 PM.'
    },
    {
      bodyId: 'reelBody1',
      progId: 'reelProg1',
      intro: 'Hi Vikram — ₹18,450 spent on Card ••4821 at Apple India.',
      cardTitle: 'Verify Transaction',
      cardDesc: 'Mumbai · 16:24 IST. Tap below if this was you.',
      action: 'Yes, It Was Me',
      tap1: 'Yes, It Was Me',
      followUp: 'Thanks! Convert ₹18,450 into 3-month no-cost EMI?',
      tap2: 'No, Keep Full Amount',
      confirm: 'Got it. Transaction approved and statement updated.'
    },
    {
      bodyId: 'reelBody2',
      progId: 'reelProg2',
      intro: 'Hi Neha — Flight 6E-412 (DEL → BLR) is ready for check-in.',
      cardTitle: 'Gate B14 · Seat 12A',
      cardDesc: 'Boarding starts at 18:05. Download pass below.',
      action: 'Get Boarding Pass',
      tap1: 'Get Boarding Pass',
      followUp: 'Pass issued! Want priority baggage or lounge access?',
      tap2: 'Add Lounge Pass · ₹799',
      confirm: 'Lounge QR added to your boarding pass. Safe travels!'
    }
  ];

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const state = scenarios.map((_, idx) => {
    const playBtn = document.querySelector(`.reel-play-btn[data-reel="${idx}"]`);
    if (prefersReduced && playBtn) playBtn.textContent = 'Play';
    return { playing: !prefersReduced, timers: [] };
  });

  function clearReelTimers(idx) {
    state[idx].timers.forEach(clearTimeout);
    state[idx].timers = [];
  }

  function playReel(idx) {
    clearReelTimers(idx);
    const sc = scenarios[idx];
    const body = document.getElementById(sc.bodyId);
    const prog = document.getElementById(sc.progId);
    if (!body || !prog) return;

    body.innerHTML = '';
    prog.style.transition = 'none';
    prog.style.width = '0%';

    if (!state[idx].playing) {
      body.innerHTML = `
        <div class="msg-bot">${sc.intro}</div>
        <div class="live-card-box">
          <div class="live-card-title">${sc.cardTitle}</div>
          <div class="live-card-desc">${sc.cardDesc}</div>
          <div class="live-action-pill is-tapped">${sc.action}</div>
        </div>
        <div class="msg-user">${sc.tap1}</div>
        <div class="msg-bot">${sc.followUp}</div>
        <div class="msg-user">${sc.tap2}</div>
        <div class="msg-bot">${sc.confirm}</div>
      `;
      body.scrollTop = body.scrollHeight;
      prog.style.width = '100%';
      return;
    }

    requestAnimationFrame(() => {
      prog.style.transition = 'width 11.2s linear';
      prog.style.width = '100%';
    });

    const typing = document.createElement('div');
    typing.className = 'typing-dots anim-pop';
    typing.innerHTML = '<span></span><span></span><span></span>';
    body.appendChild(typing);

    state[idx].timers.push(setTimeout(() => {
      typing.remove();
      const m1 = document.createElement('div');
      m1.className = 'msg-bot anim-pop';
      m1.textContent = sc.intro;
      body.appendChild(m1);

      const card = document.createElement('div');
      card.className = 'live-card-box anim-pop';
      card.innerHTML = `
        <div class="live-card-title">${sc.cardTitle}</div>
        <div class="live-card-desc">${sc.cardDesc}</div>
        <div class="live-action-pill" id="reelTap${idx}">${sc.action}</div>
      `;
      body.appendChild(card);
      body.scrollTop = body.scrollHeight;
    }, 800 + idx * 250));

    state[idx].timers.push(setTimeout(() => {
      const btn = document.getElementById(`reelTap${idx}`);
      if (btn) btn.classList.add('is-tapped');
    }, 2800));

    state[idx].timers.push(setTimeout(() => {
      const u1 = document.createElement('div');
      u1.className = 'msg-user anim-pop';
      u1.textContent = sc.tap1;
      body.appendChild(u1);
      body.scrollTop = body.scrollHeight;
    }, 3400));

    state[idx].timers.push(setTimeout(() => {
      const b2 = document.createElement('div');
      b2.className = 'msg-bot anim-pop';
      b2.textContent = sc.followUp;
      body.appendChild(b2);
      body.scrollTop = body.scrollHeight;
    }, 5200));

    state[idx].timers.push(setTimeout(() => {
      const u2 = document.createElement('div');
      u2.className = 'msg-user anim-pop';
      u2.textContent = sc.tap2;
      body.appendChild(u2);
      body.scrollTop = body.scrollHeight;
    }, 7000));

    state[idx].timers.push(setTimeout(() => {
      const b3 = document.createElement('div');
      b3.className = 'msg-bot anim-pop';
      b3.textContent = sc.confirm;
      body.appendChild(b3);
      body.scrollTop = body.scrollHeight;
    }, 8400));

    state[idx].timers.push(setTimeout(() => {
      if (state[idx].playing) playReel(idx);
    }, 11500));
  }

  document.querySelectorAll('.reel-play-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.reel);
      state[idx].playing = !state[idx].playing;
      btn.textContent = state[idx].playing ? 'Pause' : 'Play';
      playReel(idx);
    });
  });

  document.querySelectorAll('.reel-replay-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.reel);
      state[idx].playing = true;
      const playBtn = document.querySelector(`.reel-play-btn[data-reel="${idx}"]`);
      if (playBtn) playBtn.textContent = 'Pause';
      playReel(idx);
    });
  });

  scenarios.forEach((_, idx) => playReel(idx));
})();

// Copy API Payload button (scoped to its own .code-window with fallback)
(function initCopyCode() {
  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.closest('.code-window')?.querySelector('.code-block code');
      if (!code) return;
      const text = code.textContent || '';
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          throw new Error('Clipboard API unavailable');
        }
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      btn.textContent = 'Copied!';
      setTimeout(() => {
        btn.textContent = 'Copy';
      }, 1800);
    });
  });
})();

// Subpage Interactions: Blog filter + modal, Contact form, Login form
(function initSubpages() {
  // Blog category filtering
  const filterPills = document.querySelectorAll('.filter-pill');
  const blogCards = document.querySelectorAll('.blog-card');
  if (filterPills.length && blogCards.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const cat = pill.dataset.category;
        filterPills.forEach((p) => p.classList.toggle('active', p === pill));
        blogCards.forEach((card) => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? 'flex' : 'none';
        });
      });
    });
  }

  // Blog article reader modal
  const modal = document.getElementById('articleModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;

  function closeArticleModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    lastTrigger?.focus();
  }

  if (modal && modalTitle && modalMeta && modalBody) {
    document.querySelectorAll('.blog-read-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        lastTrigger = btn;
        modalTitle.textContent = btn.dataset.title || '';
        modalMeta.textContent = btn.dataset.meta || '';
        modalBody.textContent = btn.dataset.body || '';
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        modalClose?.focus();
      });
    });
    modalClose?.addEventListener('click', closeArticleModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeArticleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeArticleModal();
      }
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Helper to submit Netlify Forms cleanly via fetch with real error handling
  async function submitNetlifyForm(form, statusEl, successMsg) {
    const isLocal = location.hostname === '127.0.0.1' || location.hostname === 'localhost';
    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      if (!isLocal) {
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString()
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
      }
      statusEl.style.color = '#34d399';
      statusEl.textContent = successMsg;
      form.reset();
    } catch (_) {
      statusEl.style.color = '#fb7185';
      statusEl.textContent = 'Could not submit right now. Please try again or reach us via WhatsApp.';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  // Contact form
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]')?.value.trim();
      const email = contactForm.querySelector('[name="email"]')?.value.trim();
      if (!name || !email || !emailPattern.test(email)) {
        contactStatus.style.color = '#fb7185';
        contactStatus.textContent = 'Please enter your name and a valid work email.';
        return;
      }
      submitNetlifyForm(
        contactForm,
        contactStatus,
        `Thanks ${name} — our RCS team will reach out to ${email} within 4 business hours.`
      );
    });
  }

  // Login / Console Access form
  const loginForm = document.getElementById('loginForm');
  const loginStatus = document.getElementById('loginStatus');
  if (loginForm && loginStatus) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('[name="email"]')?.value.trim();
      if (!email || !emailPattern.test(email)) {
        loginStatus.style.color = '#fb7185';
        loginStatus.textContent = 'Please enter a valid workspace email.';
        return;
      }
      submitNetlifyForm(
        loginForm,
        loginStatus,
        `Request received for ${email}. If your workspace is active, check your inbox for a sign-in link; otherwise our onboarding team will provision access shortly.`
      );
    });
  }
})();

// Scroll reveal
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: '80px 0px 80px 0px' }
  );
  els.forEach((el) => io.observe(el));

  // Ensure anchor navigation immediately reveals target sections
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      els.forEach((el) => el.classList.add('visible'));
    });
  });
})();
