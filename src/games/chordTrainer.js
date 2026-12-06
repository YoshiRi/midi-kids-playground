import {
  CHORD_QUALITIES,
  ChordInputCollector,
  DIATONIC_DEGREES,
  KEYS,
  PROGRESSION_LEVELS,
  TENSION_DEGREES,
  buildChord,
  buildTensionChallenge,
  getKeyById,
  getProgressionById,
  getProgressionsByLevel,
  getRandomProgression,
  resolveProgression,
} from '../data/chords.js';

/**
 * ミニゲーム4（大人向け）: コード＆耳コピ道場
 * - 進行ドリル: 「🌱 ふつう（定番）」と「🔥 マニアック（上級フュージョン/ジャズ）」を切替可能
 * - テンション音当て: 7th / 9th / 11th / 13th (+ b9 / #9 / #11 / b13)
 * - 耳コピ（コード種類）: 基本6種 / 上級テンション9種
 * - 耳コピ（ディグリー）: キーの I を基準に I〜vi
 */

const TRAIN_MODES = [
  { id: 'progression', icon: '🎹', label: 'コード進行ドリル', desc: 'ふつう定番 / マニアック進行を弾く' },
  { id: 'ear-tension', icon: '🌈', label: 'テンション音当て', desc: '7th / 9th / 11th / 13th を聴き分ける' },
  { id: 'ear-quality', icon: '👂', label: '耳コピ: コード種類', desc: '基本6種 or 上級テンション9種を聴き分け' },
  { id: 'ear-degree',  icon: '🎧', label: '耳コピ: ディグリー', desc: '基準 I から I〜vi を当てる' },
];

const QUALITY_QUIZ_BASIC = ['maj', 'min', '7', 'maj7', 'm7', 'sus4'];
const QUALITY_QUIZ_ADVANCED = ['maj9', '9', 'm9', 'm11', '13', '69', 'm7b5', '7b9', 'maj7s11'];

export const chordTrainerGame = {
  id: 'chord-trainer',
  category: 'adult',
  title: 'コード＆耳コピ道場',
  subtitle: '進行ドリル(ふつう/マニアック)・テンション当て・耳コピ',
  ageLabel: 'オトナ学習',
  icon: '🎸',
  accentColor: '#9b72ff',

  mount(ctx) {
    let mode = 'progression'; // 'progression' | 'ear-tension' | 'ear-quality' | 'ear-degree'
    let progLevel = 'basic';  // 'basic' | 'advanced' | 'all'
    let progId = getProgressionsByLevel(progLevel)[0].id;
    let keyId = 'C';
    let showGuide = true;
    let tensionLevel = 'basic';
    let qualityLevel = 'basic';

    let chords = resolveProgression(progId, keyId);
    let stepIdx = 0;
    let currentTarget = chords[0];
    let currentTension = null;

    let score = 0;
    let combo = 0;
    let locked = false;
    let nextTimer = null;
    let stopDemo = null;

    const collector = new ChordInputCollector({ windowMs: 2800, resetOnWrong: false });

    const cancelDemo = () => {
      if (stopDemo) {
        stopDemo();
        stopDemo = null;
      }
    };

    const getLevelMeta = () =>
      PROGRESSION_LEVELS.find((l) => l.id === progLevel) || PROGRESSION_LEVELS[0];

    const getTensionPool = () =>
      tensionLevel === 'jazz' ? TENSION_DEGREES : TENSION_DEGREES.filter((t) => t.basic);

    const getQualityPool = () =>
      qualityLevel === 'advanced' ? QUALITY_QUIZ_ADVANCED : QUALITY_QUIZ_BASIC;

    ctx.container.innerHTML = `
      <div class="game-stage-root game-chord">
        <div class="stage-hud-top">
          <div class="hud-group">
            <span class="hud-chip">🎯 <span class="js-score">0</span></span>
            <span class="hud-chip hud-chip-combo">🔥 <span class="js-combo">0</span></span>
            <button type="button" class="hud-chip hud-chip-btn js-level-chip" title="ふつう / マニアック / ぜんぶ切替">
              ${getLevelMeta().label}
            </button>
            <span class="hud-chip js-key-badge">Key: C</span>
          </div>

          <div class="hud-group hud-popover-anchor">
            <button type="button" class="hud-chip hud-chip-btn js-opt-toggle" aria-expanded="false">
              🎛️ <span class="js-opt-summary">🎹 進行ドリル</span> ▾
            </button>
            <div class="stage-popover stage-popover-wide is-hidden js-opt-popover" role="dialog" aria-label="コード練習せってい">
              <div class="popover-title">練習モード</div>
              <div class="popover-list">
                ${TRAIN_MODES.map(
                  (m) => `
                    <button type="button" class="popover-item ${m.id === mode ? 'is-active' : ''}" data-tmode="${m.id}">
                      <span class="popover-item-main">${m.icon} ${m.label}</span>
                      <span class="popover-item-sub">${m.desc}</span>
                    </button>
                  `
                ).join('')}
              </div>

              <div class="js-tension-section is-hidden">
                <div class="popover-divider"></div>
                <div class="popover-title">出題するテンション範囲</div>
                <div class="popover-segmented">
                  <button type="button" class="seg-btn is-active" data-tlevel="basic">🌱 基本 (7/9/11/13)</button>
                  <button type="button" class="seg-btn" data-tlevel="jazz">🔥 拡張 (+b9/#9/#11/b13)</button>
                </div>
              </div>

              <div class="js-quality-section is-hidden">
                <div class="popover-divider"></div>
                <div class="popover-title">コード種類のレベル</div>
                <div class="popover-segmented">
                  <button type="button" class="seg-btn is-active" data-qlevel="basic">🌱 基本 (6種)</button>
                  <button type="button" class="seg-btn" data-qlevel="advanced">🔥 上級テンション (9種)</button>
                </div>
              </div>

              <div class="popover-divider"></div>
              <div class="popover-title">キー（移調）</div>
              <div class="popover-grid-keys">
                ${KEYS.map(
                  (k) => `<button type="button" class="seg-btn ${k.id === keyId ? 'is-active' : ''}" data-key="${k.id}">${k.id}</button>`
                ).join('')}
              </div>

              <div class="js-prog-section">
                <div class="popover-divider"></div>
                <div class="popover-title">進行のレベル（ふつう / マニアック）</div>
                <div class="popover-segmented">
                  ${PROGRESSION_LEVELS.map(
                    (lv) => `<button type="button" class="seg-btn ${lv.id === progLevel ? 'is-active' : ''}" data-plevel="${lv.id}">${lv.label}</button>`
                  ).join('')}
                </div>

                <div class="popover-divider"></div>
                <div class="popover-title">コード進行 (<span class="js-pool-count">0</span>)</div>
                <div class="popover-list js-prog-list"></div>

                <div class="popover-divider"></div>
                <button type="button" class="popover-item is-active js-guide-toggle">
                  <span>💡 鍵盤ガイド: ON</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="chord-stage">
          <div class="chord-timeline js-timeline"></div>

          <div class="chord-card js-card">
            <div class="chord-degree js-degree">I</div>
            <div class="chord-symbol js-symbol">C</div>
            <div class="chord-tones js-tones"></div>
          </div>

          <div class="chord-choices js-choices is-hidden"></div>

          <div class="quest-feedback js-feedback" aria-live="polite"></div>

          <div class="quest-actions">
            <button type="button" class="action-btn js-play-chord">🔊 和音を聴く</button>
            <button type="button" class="action-btn action-btn-sub js-play-arp">🎹 分散で聴く</button>
            <button type="button" class="action-btn action-btn-sub js-play-ref is-hidden">🎯 基準(I)→問題</button>
            <button type="button" class="action-btn action-btn-sub js-rand-prog">🎲 別の進行</button>
            <button type="button" class="action-btn action-btn-sub js-next-btn">⏭️ つぎ</button>
          </div>
        </div>
      </div>
    `;

    const scoreEl = ctx.container.querySelector('.js-score');
    const comboEl = ctx.container.querySelector('.js-combo');
    const levelChipBtn = ctx.container.querySelector('.js-level-chip');
    const keyBadgeEl = ctx.container.querySelector('.js-key-badge');
    const optToggle = ctx.container.querySelector('.js-opt-toggle');
    const optSummary = ctx.container.querySelector('.js-opt-summary');
    const optPopover = ctx.container.querySelector('.js-opt-popover');
    const progSection = ctx.container.querySelector('.js-prog-section');
    const progListEl = ctx.container.querySelector('.js-prog-list');
    const poolCountEl = ctx.container.querySelector('.js-pool-count');
    const tensionSection = ctx.container.querySelector('.js-tension-section');
    const qualitySection = ctx.container.querySelector('.js-quality-section');
    const guideToggleBtn = ctx.container.querySelector('.js-guide-toggle');
    const modeBtns = ctx.container.querySelectorAll('[data-tmode]');
    const pLevelBtns = ctx.container.querySelectorAll('[data-plevel]');
    const tLevelBtns = ctx.container.querySelectorAll('[data-tlevel]');
    const qLevelBtns = ctx.container.querySelectorAll('[data-qlevel]');
    const keyBtns = ctx.container.querySelectorAll('[data-key]');

    const timelineEl = ctx.container.querySelector('.js-timeline');
    const cardEl = ctx.container.querySelector('.js-card');
    const degreeEl = ctx.container.querySelector('.js-degree');
    const symbolEl = ctx.container.querySelector('.js-symbol');
    const tonesEl = ctx.container.querySelector('.js-tones');
    const choicesEl = ctx.container.querySelector('.js-choices');
    const feedbackEl = ctx.container.querySelector('.js-feedback');
    const playChordBtn = ctx.container.querySelector('.js-play-chord');
    const playArpBtn = ctx.container.querySelector('.js-play-arp');
    const playRefBtn = ctx.container.querySelector('.js-play-ref');
    const randProgBtn = ctx.container.querySelector('.js-rand-prog');
    const nextBtn = ctx.container.querySelector('.js-next-btn');

    const closePopover = () => {
      optPopover.classList.add('is-hidden');
      optToggle.setAttribute('aria-expanded', 'false');
    };

    optToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = optPopover.classList.contains('is-hidden');
      optPopover.classList.toggle('is-hidden', !willOpen);
      optToggle.setAttribute('aria-expanded', String(willOpen));
    });

    const onDocClick = (e) => {
      if (!optPopover.contains(e.target) && e.target !== optToggle) {
        closePopover();
      }
    };
    document.addEventListener('click', onDocClick);

    const showFeedback = (text, kind = 'good') => {
      feedbackEl.textContent = text;
      feedbackEl.className = `quest-feedback is-visible is-${kind}`;
    };

    const getTonicChord = () => {
      const key = getKeyById(keyId);
      const preferFlat = key.id === 'F' || key.id === 'Bb';
      return buildChord(key.rootPc, 'maj', { degree: 'I', preferFlat });
    };

    const playTarget = ({ arpeggio = false, withReference = false, layered = false } = {}) => {
      cancelDemo();
      ctx.audio.unlock();

      if (mode === 'ear-tension' && currentTension) {
        if (layered) {
          const cancelBase = ctx.audio.playDemoChord(currentTension.baseChord.voicing, {
            durationMs: 1350,
            velocity: 0.44,
          });
          let cancelTop = null;
          const t = setTimeout(() => {
            ctx.audio.playLeadNote(currentTension.tensionMidi, 880, 0.56);
            cancelTop = ctx.audio.playDemoChord([currentTension.tensionMidi], {
              durationMs: 880,
              velocity: 0.58,
            });
          }, 420);
          stopDemo = () => {
            clearTimeout(t);
            cancelBase();
            if (cancelTop) cancelTop();
          };
          return;
        }
        stopDemo = ctx.audio.playDemoChord(currentTension.fullVoicing, {
          durationMs: arpeggio ? 850 : 1050,
          arpeggioMs: arpeggio ? 115 : 0,
          velocity: 0.52,
        });
        return;
      }

      if (withReference) {
        const tonic = getTonicChord();
        stopDemo = ctx.audio.playDemoChord(tonic.voicing, { durationMs: 520, velocity: 0.48 });
        const t = setTimeout(() => {
          stopDemo = ctx.audio.playDemoChord(currentTarget.voicing, {
            durationMs: 950,
            arpeggioMs: arpeggio ? 115 : 0,
            velocity: 0.56,
          });
        }, 620);
        const origStop = stopDemo;
        stopDemo = () => {
          clearTimeout(t);
          origStop();
        };
        return;
      }

      if (currentTarget.isAdvanced) {
        ctx.audio.playBassNote(36 + currentTarget.rootPc, 900, 0.46);
      }
      stopDemo = ctx.audio.playDemoChord(currentTarget.voicing, {
        durationMs: arpeggio ? 820 : 1000,
        arpeggioMs: arpeggio ? 115 : 0,
        velocity: 0.54,
      });
    };

    const renderProgList = () => {
      const pool = getProgressionsByLevel(progLevel);
      poolCountEl.textContent = String(pool.length);
      progListEl.innerHTML = pool
        .map(
          (p) => `
            <button type="button" class="popover-item ${p.id === progId ? 'is-active' : ''}" data-prog="${p.id}">
              <span class="popover-item-main">${p.title}</span>
              <span class="popover-item-sub">${p.mood}</span>
            </button>
          `
        )
        .join('');
      progListEl.querySelectorAll('[data-prog]').forEach((btn) => {
        btn.addEventListener('click', () => {
          progId = btn.dataset.prog;
          updateModeUI();
          playTarget({ arpeggio: false, withReference: false });
          closePopover();
        });
      });
    };

    const renderToneBadges = ({ revealed = true } = {}) => {
      if (mode === 'ear-tension' && currentTension) {
        if (!revealed) {
          tonesEl.innerHTML = `<span class="tone-pill tone-pill-hidden">土台 ${currentTension.baseChord.symbol} の上に乗った音は？（ボタン or 鍵盤でその1音を弾く）</span>`;
          return;
        }
        tonesEl.innerHTML = `
          <span class="tone-pill is-hit" style="--tone-color:${currentTension.tensionColor}">
            ${currentTension.tension.label} = ${currentTension.tensionNoteName} (${currentTension.tensionSolfege})
          </span>
          <span class="tone-pill tone-pill-hidden">${currentTension.tension.feel}</span>
        `;
        return;
      }

      const optPcs = currentTarget.optionalPitchClasses || [];
      if (!revealed) {
        const evalRes = collector.evaluate(currentTarget.pitchClasses, performance.now(), optPcs);
        const progress = evalRes.matched.length > 0
          ? `（鍵盤入力中: ${evalRes.matched.length} / ${currentTarget.pitchClasses.length} 音 ✓）`
          : '（ボタン or 鍵盤で同時押し/階段弾きOK）';
        tonesEl.innerHTML = `<span class="tone-pill tone-pill-hidden">? 構成音を耳で聴き取ろう ${progress}</span>`;
        return;
      }

      const evalRes = collector.evaluate(currentTarget.pitchClasses, performance.now(), optPcs);
      const matchedSet = new Set(evalRes.matched);
      tonesEl.innerHTML = currentTarget.noteLabels
        .map((n) => {
          const hit = matchedSet.has(n.pc);
          const degStr = n.degreeLabel ? `・${n.degreeLabel}` : '';
          return `
            <span class="tone-pill ${hit ? 'is-hit' : ''}" style="--tone-color: ${n.color}">
              ${hit ? '✓ ' : ''}${n.nameEn}<small>(${n.solfege}${degStr})</small>
            </span>
          `;
        })
        .join('');
    };

    const renderTimeline = () => {
      if (mode === 'progression') {
        timelineEl.innerHTML = chords
          .map((ch, idx) => {
            const cls = [
              'timeline-chord',
              idx < stepIdx ? 'is-done' : '',
              idx === stepIdx ? 'is-current' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return `
              <span class="${cls}" style="--chord-color: ${ch.color}">
                <span class="tl-deg">${ch.degree}</span>
                <span class="tl-sym">${ch.symbol}</span>
              </span>
            `;
          })
          .join('');
      } else if (mode === 'ear-tension') {
        timelineEl.innerHTML = `<span class="timeline-caption">🌈 土台コードに乗った 7th / 9th / 11th / 13th のカラー音を当てよう！（鍵盤でその音を弾いても正解）</span>`;
      } else if (mode === 'ear-quality') {
        const lvLabel = qualityLevel === 'advanced' ? '🔥 上級テンション9種' : '🌱 基本6種';
        timelineEl.innerHTML = `<span class="timeline-caption">👂 ${lvLabel} の響きを聴き分けよう（同時押し・階段・転回形OK）</span>`;
      } else {
        timelineEl.innerHTML = `<span class="timeline-caption">🎧 基準コード I (${getTonicChord().symbol}) からの響きでディグリーを当てよう（同時/階段OK）</span>`;
      }
    };

    const renderChoices = () => {
      if (mode === 'progression') {
        choicesEl.classList.add('is-hidden');
        choicesEl.innerHTML = '';
        return;
      }

      choicesEl.classList.remove('is-hidden');
      if (mode === 'ear-tension') {
        const pool = getTensionPool();
        choicesEl.innerHTML = pool
          .map(
            (t) => `
              <button type="button" class="choice-btn" data-ans-tension="${t.id}">
                <strong>${t.label}</strong>
                <small>${t.jp.split(' ')[0]}</small>
              </button>
            `
          )
          .join('');
        choicesEl.querySelectorAll('[data-ans-tension]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (!currentTension) return;
            handleAnswerChoice(btn.dataset.ansTension === currentTension.tension.id, btn);
          });
        });
      } else if (mode === 'ear-quality') {
        const pool = getQualityPool();
        choicesEl.innerHTML = pool
          .map((qId) => {
            const q = CHORD_QUALITIES[qId];
            return `<button type="button" class="choice-btn" data-ans-quality="${qId}">${q.shortLabel}</button>`;
          })
          .join('');
        choicesEl.querySelectorAll('[data-ans-quality]').forEach((btn) => {
          btn.addEventListener('click', () => handleAnswerChoice(btn.dataset.ansQuality === currentTarget.qualityId, btn));
        });
      } else {
        const key = getKeyById(keyId);
        const preferFlat = key.id === 'F' || key.id === 'Bb';
        choicesEl.innerHTML = DIATONIC_DEGREES.map((d) => {
          const ch = buildChord((key.rootPc + d.offset) % 12, d.quality, { degree: d.degree, preferFlat });
          return `
            <button type="button" class="choice-btn" data-ans-degree="${d.degree}">
              <strong>${d.degree}</strong><small>${ch.symbol}</small>
            </button>
          `;
        }).join('');
        choicesEl.querySelectorAll('[data-ans-degree]').forEach((btn) => {
          btn.addEventListener('click', () => handleAnswerChoice(btn.dataset.ansDegree === currentTarget.degree, btn));
        });
      }
    };

    const syncCard = ({ revealed = mode === 'progression' } = {}) => {
      cardEl.classList.remove('is-pop', 'is-shake');
      void cardEl.offsetWidth;

      if (mode === 'ear-tension' && currentTension) {
        if (revealed) {
          cardEl.style.setProperty('--chord-color', currentTension.tensionColor);
          degreeEl.textContent = `${currentTension.tension.label} — ${currentTension.tension.jp}`;
          symbolEl.textContent = currentTension.fullSymbol;
        } else {
          cardEl.style.setProperty('--chord-color', '#ff66b3');
          degreeEl.textContent = `土台コード: ${currentTension.baseChord.symbol} + ？`;
          symbolEl.textContent = `${currentTension.rootName} + 🌈？`;
        }
        renderToneBadges({ revealed });
        renderTimeline();
        ctx.setHintKeys(revealed ? [currentTension.tensionMidi] : [], { ignoreOctave: true });
        return;
      }

      if (revealed) {
        cardEl.style.setProperty('--chord-color', currentTarget.color);
        const fifthNote = currentTarget.optionalPitchClasses?.length ? ' (5度省略可)' : '';
        degreeEl.textContent = `${currentTarget.degree || CHORD_QUALITIES[currentTarget.qualityId].shortLabel}${fifthNote}`;
        symbolEl.textContent = currentTarget.symbol;
      } else {
        cardEl.style.setProperty('--chord-color', '#9b72ff');
        degreeEl.textContent = mode === 'ear-quality' ? 'QUALITY ?' : `Key: ${keyId} / DEGREE ?`;
        symbolEl.textContent = '🎧 ？';
      }

      renderToneBadges({ revealed });
      renderTimeline();

      if (mode === 'progression' && showGuide) {
        ctx.setHintKeys(currentTarget.voicing, { ignoreOctave: true });
      } else {
        ctx.setHintKeys([]);
      }
    };

    const pickNextQuestion = ({ autoPlay = true } = {}) => {
      if (nextTimer) clearTimeout(nextTimer);
      locked = false;
      collector.reset();

      if (mode === 'progression') {
        currentTarget = chords[stepIdx % chords.length];
        syncCard({ revealed: true });
        return;
      }

      if (mode === 'ear-tension') {
        const key = getKeyById(keyId);
        const preferFlat = key.id === 'F' || key.id === 'Bb';
        const pool = getTensionPool();
        let nextT = pool[Math.floor(Math.random() * pool.length)];
        if (currentTension && nextT.id === currentTension.tension.id && pool.length > 1) {
          nextT = pool[(pool.indexOf(nextT) + 1 + Math.floor(Math.random() * (pool.length - 1))) % pool.length];
        }
        currentTension = buildTensionChallenge(key.rootPc, nextT.id, { preferFlat });
        syncCard({ revealed: false });
        renderChoices();
        if (autoPlay) playTarget({ layered: true });
        return;
      }

      if (mode === 'ear-quality') {
        const key = getKeyById(keyId);
        const preferFlat = key.id === 'F' || key.id === 'Bb';
        const pool = getQualityPool();
        const qId = pool[Math.floor(Math.random() * pool.length)];
        const rootOffsets = [0, 2, 4, 5, 7, 9];
        const rootPc = (key.rootPc + rootOffsets[Math.floor(Math.random() * rootOffsets.length)]) % 12;
        currentTarget = buildChord(rootPc, qId, { preferFlat });
        syncCard({ revealed: false });
        renderChoices();
        if (autoPlay) playTarget({ arpeggio: false, withReference: false });
      } else {
        const key = getKeyById(keyId);
        const preferFlat = key.id === 'F' || key.id === 'Bb';
        let deg = DIATONIC_DEGREES[Math.floor(Math.random() * DIATONIC_DEGREES.length)];
        if (currentTarget && deg.degree === currentTarget.degree) {
          deg = DIATONIC_DEGREES[(DIATONIC_DEGREES.indexOf(deg) + 1 + Math.floor(Math.random() * 4)) % DIATONIC_DEGREES.length];
        }
        currentTarget = buildChord((key.rootPc + deg.offset) % 12, deg.quality, {
          degree: deg.degree,
          preferFlat,
        });
        syncCard({ revealed: false });
        renderChoices();
        if (autoPlay) playTarget({ arpeggio: false, withReference: true });
      }
    };

    const markCorrect = (message) => {
      locked = true;
      score++;
      combo++;
      scoreEl.textContent = String(score);
      comboEl.textContent = String(combo);
      cardEl.classList.add('is-pop');
      syncCard({ revealed: true });
      showFeedback(message, 'good');

      if (mode === 'progression') {
        const isLoopEnd = stepIdx === chords.length - 1;
        if (isLoopEnd) {
          ctx.audio.playSfx('combo');
          ctx.keyboard.celebrate();
          showFeedback(`🎉 1周クリア！ (${getProgressionById(progId).shortTitle})`, 'good');
        } else {
          ctx.audio.playSfx('sparkle');
        }
        nextTimer = setTimeout(() => {
          stepIdx = (stepIdx + 1) % chords.length;
          pickNextQuestion({ autoPlay: false });
        }, isLoopEnd ? 920 : 340);
      } else {
        ctx.audio.playSfx(combo >= 3 && combo % 3 === 0 ? 'combo' : 'correct');
        nextTimer = setTimeout(() => {
          pickNextQuestion({ autoPlay: true });
        }, mode === 'ear-tension' ? 1450 : 1100);
      }
    };

    const handleAnswerChoice = (isCorrect, btnEl) => {
      if (locked) return;
      ctx.audio.unlock();
      if (isCorrect) {
        btnEl.classList.add('is-correct');
        if (mode === 'ear-tension' && currentTension) {
          markCorrect(`✨ 正解！ ${currentTension.fullSymbol} (${currentTension.tension.label} = ${currentTension.tensionNoteName})`);
        } else {
          markCorrect(`✨ 正解！ ${currentTarget.symbol} (${currentTarget.degree || CHORD_QUALITIES[currentTarget.qualityId].shortLabel})`);
        }
      } else {
        combo = 0;
        comboEl.textContent = '0';
        btnEl.classList.add('is-wrong');
        cardEl.classList.remove('is-shake');
        void cardEl.offsetWidth;
        cardEl.classList.add('is-shake');
        showFeedback('おしい！もういちど響きを聴いてみよう 👂', 'oops');
        ctx.audio.playSfx('softOops');
      }
    };

    const updateModeUI = () => {
      const pool = getProgressionsByLevel(progLevel);
      if (!pool.some((p) => p.id === progId)) {
        progId = pool[0].id;
      }
      const m = TRAIN_MODES.find((x) => x.id === mode) || TRAIN_MODES[0];
      optSummary.textContent = mode === 'progression'
        ? getProgressionById(progId).shortTitle
        : `${m.icon} ${m.label}`;
      keyBadgeEl.textContent = `Key: ${keyId}`;
      levelChipBtn.textContent = getLevelMeta().label;
      levelChipBtn.classList.toggle('is-hidden', mode !== 'progression');
      progSection.classList.toggle('is-hidden', mode !== 'progression');
      tensionSection.classList.toggle('is-hidden', mode !== 'ear-tension');
      qualitySection.classList.toggle('is-hidden', mode !== 'ear-quality');
      playRefBtn.classList.toggle('is-hidden', mode !== 'ear-degree');
      randProgBtn.classList.toggle('is-hidden', mode !== 'progression');

      collector.resetOnWrong = mode === 'ear-quality' || mode === 'ear-degree';

      if (mode === 'ear-tension') {
        playChordBtn.textContent = '🔊 土台→テンション';
        playArpBtn.textContent = '🎹 まとめて聴く';
      } else {
        playChordBtn.textContent = '🔊 和音を聴く';
        playArpBtn.textContent = '🎹 分散で聴く';
      }

      renderProgList();
      chords = resolveProgression(progId, keyId);
      stepIdx = 0;
      renderChoices();
      pickNextQuestion({ autoPlay: false });
    };

    const applyProgLevel = (newLevel, { autoPlay = false } = {}) => {
      progLevel = newLevel;
      pLevelBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.plevel === progLevel));
      const pool = getProgressionsByLevel(progLevel);
      if (!pool.some((p) => p.id === progId)) {
        progId = pool[0].id;
      }
      updateModeUI();
      showFeedback(`${getLevelMeta().label}: ${getProgressionById(progId).shortTitle}`, 'good');
      if (autoPlay) playTarget({ arpeggio: false, withReference: false });
    };

    levelChipBtn.addEventListener('click', () => {
      ctx.audio.unlock();
      const idx = PROGRESSION_LEVELS.findIndex((l) => l.id === progLevel);
      const nextLv = PROGRESSION_LEVELS[(idx + 1) % PROGRESSION_LEVELS.length].id;
      applyProgLevel(nextLv, { autoPlay: true });
    });

    pLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        ctx.audio.unlock();
        applyProgLevel(btn.dataset.plevel, { autoPlay: true });
      });
    });

    randProgBtn.addEventListener('click', () => {
      ctx.audio.unlock();
      const next = getRandomProgression(progId, { level: progLevel });
      progId = next.id;
      updateModeUI();
      showFeedback(`🎲 ${next.title}`, 'good');
      playTarget({ arpeggio: false, withReference: false });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.tmode;
        modeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        feedbackEl.className = 'quest-feedback';
        updateModeUI();
        closePopover();
        if (mode === 'ear-tension') {
          playTarget({ layered: true });
        } else if (mode !== 'progression') {
          playTarget({ withReference: mode === 'ear-degree' });
        }
      });
    });

    tLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tensionLevel = btn.dataset.tlevel;
        tLevelBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (mode === 'ear-tension') {
          pickNextQuestion({ autoPlay: true });
        }
      });
    });

    qLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        qualityLevel = btn.dataset.qlevel;
        qLevelBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (mode === 'ear-quality') {
          pickNextQuestion({ autoPlay: true });
        }
      });
    });

    keyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        keyId = btn.dataset.key;
        keyBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateModeUI();
      });
    });

    guideToggleBtn.addEventListener('click', () => {
      showGuide = !showGuide;
      guideToggleBtn.classList.toggle('is-active', showGuide);
      guideToggleBtn.innerHTML = `<span>💡 鍵盤ガイド: ${showGuide ? 'ON' : 'OFF（暗記テスト）'}</span>`;
      syncCard({ revealed: mode === 'progression' });
    });

    playChordBtn.addEventListener('click', () => {
      if (mode === 'ear-tension') playTarget({ layered: true });
      else playTarget({ arpeggio: false, withReference: false });
    });
    playArpBtn.addEventListener('click', () => {
      if (mode === 'ear-tension') playTarget({ layered: false, arpeggio: false });
      else playTarget({ arpeggio: true, withReference: false });
    });
    playRefBtn.addEventListener('click', () => playTarget({ arpeggio: false, withReference: true }));
    nextBtn.addEventListener('click', () => {
      ctx.audio.unlock();
      if (mode === 'progression') {
        stepIdx = (stepIdx + 1) % chords.length;
        pickNextQuestion({ autoPlay: false });
        playTarget({ arpeggio: false, withReference: false });
      } else {
        pickNextQuestion({ autoPlay: true });
      }
    });

    updateModeUI();

    return {
      onNoteOn(noteInfo) {
        if (locked) return;

        if (mode === 'ear-tension' && currentTension) {
          if (noteInfo.pitchClass === currentTension.tensionPc) {
            markCorrect(
              `🎹 鍵盤で正解！ ${currentTension.tension.label} = ${currentTension.tensionNoteName} (${currentTension.fullSymbol})`
            );
          } else {
            combo = 0;
            comboEl.textContent = '0';
            cardEl.classList.remove('is-shake');
            void cardEl.offsetWidth;
            cardEl.classList.add('is-shake');
            showFeedback(`いまの音は ${noteInfo.pitchEn} (${noteInfo.solfege})！トップのカラー音を探してみよう`, 'oops');
          }
          return;
        }

        const optPcs = currentTarget.optionalPitchClasses || [];
        const evalRes = collector.noteOn(noteInfo.midi, currentTarget.pitchClasses, performance.now(), optPcs);
        renderToneBadges({ revealed: mode === 'progression' });

        if (evalRes.isComplete) {
          const styleTag = evalRes.isArpeggio ? ' (階段OK!)' : '';
          markCorrect(`✨ ${currentTarget.symbol} バッチリ！${styleTag}`);
        }
      },

      onNoteOff(noteInfo) {
        collector.noteOff(noteInfo.midi);
        if (!locked && mode !== 'ear-tension') {
          renderToneBadges({ revealed: mode === 'progression' });
        }
      },

      unmount() {
        cancelDemo();
        if (nextTimer) clearTimeout(nextTimer);
        document.removeEventListener('click', onDocClick);
        ctx.setHintKeys([]);
      },
    };
  },
};
