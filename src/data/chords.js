import { PITCH_CLASSES } from '../core/notes.js';

/**
 * 大人向け学習（コード練習・進行パターン学習・テンション耳コピ・伴奏リズム・リアルタイム解析）共通の理論＆進行データ
 */

const INTERVAL_DEGREE_LABELS = {
  0: 'R',
  1: 'b9',
  2: '9',
  3: 'm3',
  4: '3',
  5: '4',
  6: 'b5',
  7: '5',
  8: '#5',
  9: '6',
  10: 'b7',
  11: 'M7',
  13: 'b9',
  14: '9',
  15: '#9',
  17: '11',
  18: '#11',
  20: 'b13',
  21: '13',
};

/**
 * コードクオリティ定義
 * - intervals: 実用的なガイドボイシング（テンションコードはピアノ教本定番の5度省略4音ボイシング中心）
 * - optionalIntervals: 追加で押しても正解扱いになる構成音（例: 5度=7, 9度=14）
 * - advanced: 上級テンション・フュージョン／ジャズ向けフラグ
 */
export const CHORD_QUALITIES = {
  // 基本コード
  maj:     { id: 'maj',     suffix: '',          label: 'メジャー (Major)',        shortLabel: 'Major',     intervals: [0, 4, 7],          optionalIntervals: [],      advanced: false },
  min:     { id: 'min',     suffix: 'm',         label: 'マイナー (Minor)',        shortLabel: 'Minor',     intervals: [0, 3, 7],          optionalIntervals: [],      advanced: false },
  '7':     { id: '7',       suffix: '7',         label: 'セブンス (7)',            shortLabel: '7th',       intervals: [0, 4, 7, 10],      optionalIntervals: [],      advanced: false },
  maj7:    { id: 'maj7',    suffix: 'maj7',      label: 'メジャー7 (maj7)',        shortLabel: 'maj7',      intervals: [0, 4, 7, 11],      optionalIntervals: [],      advanced: false },
  m7:      { id: 'm7',      suffix: 'm7',        label: 'マイナー7 (m7)',          shortLabel: 'm7',        intervals: [0, 3, 7, 10],      optionalIntervals: [],      advanced: false },
  sus4:    { id: 'sus4',    suffix: 'sus4',      label: 'サスフォー (sus4)',       shortLabel: 'sus4',      intervals: [0, 5, 7],          optionalIntervals: [],      advanced: false },
  add9:    { id: 'add9',    suffix: 'add9',      label: 'アドナインス (add9)',     shortLabel: 'add9',      intervals: [0, 4, 7, 14],      optionalIntervals: [],      advanced: false },

  // 上級テンション・フュージョン／ジャズ定番（宝島・シティポップ・教本上級対応）
  maj9:    { id: 'maj9',    suffix: 'maj9',      label: 'メジャー9 (maj9)',        shortLabel: 'maj9',      intervals: [0, 4, 11, 14],     optionalIntervals: [7],     advanced: true },
  '9':     { id: '9',       suffix: '9',         label: 'ナインス (9)',            shortLabel: '9th',       intervals: [0, 4, 10, 14],     optionalIntervals: [7],     advanced: true },
  m9:      { id: 'm9',      suffix: 'm9',        label: 'マイナー9 (m9)',          shortLabel: 'm9',        intervals: [0, 3, 10, 14],     optionalIntervals: [7],     advanced: true },
  m11:     { id: 'm11',     suffix: 'm11',       label: 'マイナー11 (m11)',        shortLabel: 'm11',       intervals: [0, 3, 10, 17],     optionalIntervals: [7, 14], advanced: true },
  '13':    { id: '13',      suffix: '13',        label: 'サーティーンス (13)',     shortLabel: '13th',      intervals: [0, 4, 10, 21],     optionalIntervals: [7, 14], advanced: true },
  '69':    { id: '69',      suffix: '6/9',       label: 'シックスナイン (6/9)',    shortLabel: '6/9',       intervals: [0, 4, 9, 14],      optionalIntervals: [7],     advanced: true },
  '9sus4': { id: '9sus4',   suffix: '9sus4',     label: 'ナインサス4 (9sus4)',     shortLabel: '9sus4',     intervals: [0, 5, 10, 14],     optionalIntervals: [7],     advanced: true },
  m7b5:    { id: 'm7b5',    suffix: 'm7(b5)',    label: 'ハーフディミニッシュ',     shortLabel: 'm7(b5)',    intervals: [0, 3, 6, 10],      optionalIntervals: [],      advanced: true },
  dim7:    { id: 'dim7',    suffix: 'dim7',      label: 'ディミニッシュ7 (dim7)',  shortLabel: 'dim7',      intervals: [0, 3, 6, 9],       optionalIntervals: [],      advanced: true },
  mmaj7:   { id: 'mmaj7',   suffix: 'm(maj7)',   label: 'マイナーメジャー7',       shortLabel: 'm(maj7)',   intervals: [0, 3, 7, 11],      optionalIntervals: [],      advanced: true },
  maj7s11: { id: 'maj7s11', suffix: 'maj7(#11)', label: 'リディアン (maj7#11)',    shortLabel: 'maj7(#11)', intervals: [0, 4, 11, 18],     optionalIntervals: [7, 14], advanced: true },
  '7b9':   { id: '7b9',     suffix: '7(b9)',     label: 'フラット9 (7b9)',         shortLabel: '7(b9)',     intervals: [0, 4, 10, 13],     optionalIntervals: [7],     advanced: true },
  '7s9':   { id: '7s9',     suffix: '7(#9)',     label: 'シャープ9 (7#9)',         shortLabel: '7(#9)',     intervals: [0, 4, 10, 15],     optionalIntervals: [7],     advanced: true },
  '7b13':  { id: '7b13',    suffix: '7(b13)',    label: 'フラット13 (7b13)',       shortLabel: '7(b13)',    intervals: [0, 4, 10, 20],     optionalIntervals: [7],     advanced: true },
  '13b9':  { id: '13b9',    suffix: '13(b9)',    label: 'サーティーンb9 (13b9)',   shortLabel: '13(b9)',    intervals: [0, 4, 10, 13, 21], optionalIntervals: [7],     advanced: true },
};

/**
 * 7th / 9th / 11th / 13th などのテンション音（カラー音）定義
 */
export const TENSION_DEGREES = [
  {
    id: 'b7',
    label: 'b7',
    jp: 'セブンス (短7度)',
    semitones: 10,
    baseQuality: 'maj',
    symbolSuffix: '7',
    basic: true,
    feel: 'ブルージーで次へ進みたくなるドミナントの響き',
  },
  {
    id: 'maj7',
    label: 'maj7',
    jp: 'メジャー7 (長7度)',
    semitones: 11,
    baseQuality: 'maj',
    symbolSuffix: 'maj7',
    basic: true,
    feel: '透明感・切なさ・都会的なおしゃれさ',
  },
  {
    id: '9',
    label: '9th',
    jp: 'ナインス (長9度)',
    semitones: 14,
    baseQuality: 'maj',
    symbolSuffix: 'add9',
    basic: true,
    feel: '爽やかでふわっと広がる浮遊感（J-POP定番）',
  },
  {
    id: '11',
    label: '11th',
    jp: 'イレブンス (完全11度)',
    semitones: 17,
    baseQuality: 'min',
    symbolSuffix: 'm11',
    basic: true,
    feel: 'クールで洗練された浮遊感（マイナー上で定番）',
  },
  {
    id: '13',
    label: '13th',
    jp: 'サーティーンス (長13度)',
    semitones: 21,
    baseQuality: '7',
    symbolSuffix: '13',
    basic: true,
    feel: '明るくゴージャス・ジャズ＆シティポップの華やかさ',
  },
  {
    id: 'b9',
    label: 'b9',
    jp: 'フラット9 (短9度)',
    semitones: 13,
    baseQuality: '7',
    symbolSuffix: '7(b9)',
    basic: false,
    feel: 'ドラマチックで強い緊張感（マイナーへの解決前）',
  },
  {
    id: '#9',
    label: '#9',
    jp: 'シャープ9 (増9度)',
    semitones: 15,
    baseQuality: '7',
    symbolSuffix: '7(#9)',
    basic: false,
    feel: 'ファンキー＆ブルージー（ジミヘンコードの響き）',
  },
  {
    id: '#11',
    label: '#11',
    jp: 'シャープ11 (増11度)',
    semitones: 18,
    baseQuality: 'maj7',
    symbolSuffix: 'maj7(#11)',
    basic: false,
    feel: '幻想的・映画音楽のようなリディアンカラー',
  },
  {
    id: 'b13',
    label: 'b13',
    jp: 'フラット13 (短13度)',
    semitones: 20,
    baseQuality: '7',
    symbolSuffix: '7(b13)',
    basic: false,
    feel: '哀愁と大人の色気があるジャジーな緊張感',
  },
];

export const KEYS = [
  { id: 'C',  label: 'Key: C',  rootPc: 0 },
  { id: 'G',  label: 'Key: G',  rootPc: 7 },
  { id: 'F',  label: 'Key: F',  rootPc: 5 },
  { id: 'D',  label: 'Key: D',  rootPc: 2 },
  { id: 'Bb', label: 'Key: Bb', rootPc: 10 },
  { id: 'A',  label: 'Key: A',  rootPc: 9 },
];

export const ALL_12_KEYS = [
  { id: 'C',  rootPc: 0,  preferFlat: false },
  { id: 'Db', rootPc: 1,  preferFlat: true  },
  { id: 'D',  rootPc: 2,  preferFlat: false },
  { id: 'Eb', rootPc: 3,  preferFlat: true  },
  { id: 'E',  rootPc: 4,  preferFlat: false },
  { id: 'F',  rootPc: 5,  preferFlat: true  },
  { id: 'F#', rootPc: 6,  preferFlat: false },
  { id: 'G',  rootPc: 7,  preferFlat: false },
  { id: 'Ab', rootPc: 8,  preferFlat: true  },
  { id: 'A',  rootPc: 9,  preferFlat: false },
  { id: 'Bb', rootPc: 10, preferFlat: true  },
  { id: 'B',  rootPc: 11, preferFlat: false },
];

export const HARMONIC_FUNCTIONS = {
  T:    { id: 'T',    label: 'T (安定)',        color: '#38c976' },
  SD:   { id: 'SD',   label: 'SD (広がり)',     color: '#1982c4' },
  D:    { id: 'D',    label: 'D (緊張→解決)',   color: '#ff595e' },
  SDm:  { id: 'SDm',  label: 'SDm (切なさ)',    color: '#9b72ff' },
  SecD: { id: 'SecD', label: 'SecD (強い引き)', color: '#ff924c' },
  Pass: { id: 'Pass', label: 'Pass (経過音)',   color: '#ffca3a' },
};

const NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const NOTE_NAMES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function formatRootName(pc, preferFlat = false) {
  const idx = ((pc % 12) + 12) % 12;
  return preferFlat ? NOTE_NAMES_FLAT[idx] : NOTE_NAMES_SHARP[idx];
}

/**
 * ルート(0..11) とクオリティIDからコード情報を構築
 * - テンションコードは実用的な5度省略ボイシングを基本にしつつ、5度を含めて弾いても正解になるよう optionalPitchClasses を保持
 */
export function buildChord(rootPc, qualityId = 'maj', { degree = '', fn = '', preferFlat = false, baseOctaveMidi = 60 } = {}) {
  const q = CHORD_QUALITIES[qualityId] || CHORD_QUALITIES.maj;
  const normalizedRoot = ((rootPc % 12) + 12) % 12;
  const rootName = formatRootName(normalizedRoot, preferFlat);
  const symbol = `${rootName}${q.suffix}`;

  const pitchClasses = [...new Set(q.intervals.map((iv) => (normalizedRoot + iv) % 12))];
  const optionalPitchClasses = [...new Set((q.optionalIntervals || []).map((iv) => (normalizedRoot + iv) % 12))];

  // 高テンション(13th等)を含む場合は少し低めから組むと鍵盤レンジに収まりやすい
  const maxIv = Math.max(...q.intervals);
  const baseMidi = maxIv >= 17 ? Math.min(baseOctaveMidi, 54) : baseOctaveMidi;
  const anchorRoot = normalizedRoot >= 8 ? baseMidi - 12 + normalizedRoot : baseMidi + normalizedRoot;
  const voicing = q.intervals.map((iv) => anchorRoot + iv);

  const noteLabels = q.intervals.map((iv) => {
    const pc = (normalizedRoot + iv) % 12;
    return {
      pc,
      nameEn: formatRootName(pc, preferFlat),
      solfege: PITCH_CLASSES[pc].solfege,
      degreeLabel: INTERVAL_DEGREE_LABELS[iv] || INTERVAL_DEGREE_LABELS[iv % 12] || '',
      color: PITCH_CLASSES[pc].color,
    };
  });

  return {
    rootPc: normalizedRoot,
    qualityId: q.id,
    symbol,
    degree,
    fn,
    pitchClasses,
    optionalPitchClasses,
    voicing,
    noteLabels,
    color: PITCH_CLASSES[normalizedRoot].color,
    isAdvanced: Boolean(q.advanced),
  };
}

/**
 * 7th / 9th / 11th / 13th テンション音当てクイズ用の問題を構築
 */
export function buildTensionChallenge(rootPc, tensionId, { preferFlat = false } = {}) {
  const tension = TENSION_DEGREES.find((t) => t.id === tensionId) || TENSION_DEGREES[0];
  const normalizedRoot = ((rootPc % 12) + 12) % 12;
  const safeBaseRoot = 48 + normalizedRoot;
  const baseChord = buildChord(normalizedRoot, tension.baseQuality, {
    preferFlat,
    baseOctaveMidi: 48,
  });

  const q = CHORD_QUALITIES[tension.baseQuality] || CHORD_QUALITIES.maj;
  const baseVoicing = q.intervals.map((iv) => safeBaseRoot + iv);
  const tensionMidi = safeBaseRoot + tension.semitones;
  const tensionPc = tensionMidi % 12;
  const rootName = formatRootName(normalizedRoot, preferFlat);
  const tensionNoteName = formatRootName(tensionPc, preferFlat || tension.id.startsWith('b'));
  const tensionSolfege = PITCH_CLASSES[tensionPc].solfege;

  return {
    rootPc: normalizedRoot,
    rootName,
    baseChord: {
      ...baseChord,
      voicing: baseVoicing,
    },
    tension,
    tensionMidi,
    tensionPc,
    tensionNoteName,
    tensionSolfege,
    tensionColor: PITCH_CLASSES[tensionPc].color,
    fullVoicing: [...baseVoicing, tensionMidi],
    fullSymbol: `${rootName}${tension.symbolSuffix}`,
  };
}

/**
 * 定番コード進行（basic: 王道8種 / advanced: 宝島風フュージョン・ジャズ上級テンション6種）
 */
export const PROGRESSIONS = [
  // === 定番進行 (basic) ===
  {
    id: 'pop-royal',
    level: 'basic',
    title: '🎸 王道ポップ (I - V - vi - IV)',
    shortTitle: '王道ポップ (1-5-6-4)',
    subtitle: '洋楽・J-POPの超定番4コード',
    mood: '明るい・王道・キャッチー',
    theory: '安定(I)から緊張(V)→切ない代理(vi)→広がり(IV)へ。迷ったらまず覚えるべき世界最強の4コード進行。',
    steps: [
      { offset: 0, quality: 'maj', degree: 'I',  fn: 'T' },
      { offset: 7, quality: 'maj', degree: 'V',  fn: 'D' },
      { offset: 9, quality: 'min', degree: 'vi', fn: 'T' },
      { offset: 5, quality: 'maj', degree: 'IV', fn: 'SD' },
    ],
  },
  {
    id: 'jpop-4536',
    level: 'basic',
    title: '✨ J-POP王道 (IV - V - iii - vi)',
    shortTitle: 'J-POP王道 (4-5-3-6)',
    subtitle: 'サビでよく使われるエモい進行',
    mood: 'エモい・高揚感・サビ鉄板',
    theory: 'サブドミナント(IV)から始まり、V→iii→viと切なく着地するJ-POPの代名詞。サビの盛り上げに最強。',
    steps: [
      { offset: 5, quality: 'maj', degree: 'IV',  fn: 'SD' },
      { offset: 7, quality: 'maj', degree: 'V',   fn: 'D' },
      { offset: 4, quality: 'min', degree: 'iii', fn: 'T' },
      { offset: 9, quality: 'min', degree: 'vi',  fn: 'T' },
    ],
  },
  {
    id: 'komuro',
    level: 'basic',
    title: '🔥 小室進行 (vi - IV - V - I)',
    shortTitle: '小室進行 (6-4-5-1)',
    subtitle: 'マイナー始まりのドラマチック進行',
    mood: '切ない→力強い・ドラマチック',
    theory: 'マイナー(vi)から入ってIV→Vと駆け上がり、最後Iでスカッと解放される90s〜現代アニソン定番。',
    steps: [
      { offset: 9, quality: 'min', degree: 'vi', fn: 'T' },
      { offset: 5, quality: 'maj', degree: 'IV', fn: 'SD' },
      { offset: 7, quality: 'maj', degree: 'V',  fn: 'D' },
      { offset: 0, quality: 'maj', degree: 'I',  fn: 'T' },
    ],
  },
  {
    id: 'marusa',
    level: 'basic',
    title: '☕ 丸サ進行 (IVmaj7 - III7 - vim7 - Im7)',
    shortTitle: '丸サ進行 (4M7-37-6m7-1m7)',
    subtitle: 'おしゃれな都会的ネオソウル進行',
    mood: '都会的・おしゃれ・夜っぽい',
    theory: 'Just The Two of Us進行。2つ目のセカンダリードミナント(III7)がvim7を強く引き寄せ、独特の艶が出る。',
    steps: [
      { offset: 5, quality: 'maj7', degree: 'IVmaj7', fn: 'SD' },
      { offset: 4, quality: '7',    degree: 'III7',   fn: 'SecD' },
      { offset: 9, quality: 'm7',   degree: 'vim7',   fn: 'T' },
      { offset: 0, quality: 'm7',   degree: 'Im7',    fn: 'T' },
    ],
  },
  {
    id: 'jazz-251',
    level: 'basic',
    title: '🎷 ジャズ 2-5-1 (iim7 - V7 - Imaj7 - vim7)',
    shortTitle: 'ジャズ 2-5-1 (2m7-57-1M7)',
    subtitle: 'ジャズ＆おしゃれポップス必須の循環',
    mood: '洗練・スムーズな解決感',
    theory: 'ベースが4度上行(D→G→C)する最も自然な解決パターン。耳コピで「2-5-1だ！」と聴き取れると世界が変わる。',
    steps: [
      { offset: 2, quality: 'm7',   degree: 'iim7',  fn: 'SD' },
      { offset: 7, quality: '7',    degree: 'V7',    fn: 'D' },
      { offset: 0, quality: 'maj7', degree: 'Imaj7', fn: 'T' },
      { offset: 9, quality: 'm7',   degree: 'vim7',  fn: 'T' },
    ],
  },
  {
    id: 'turnaround-1625',
    level: 'basic',
    title: '🌙 循環進行 (Imaj7 - vim7 - iim7 - V7)',
    shortTitle: '循環進行 (1-6-2-5)',
    subtitle: 'シティポップ〜オールディーズの心地よいループ',
    mood: '心地よい・ノスタルジック',
    theory: 'Iから始まりvi→ii→Vと滑らかに戻ってくる定番ターンアラウンド。Aメロやエンディングのループに多用。',
    steps: [
      { offset: 0, quality: 'maj7', degree: 'Imaj7', fn: 'T' },
      { offset: 9, quality: 'm7',   degree: 'vim7',  fn: 'T' },
      { offset: 2, quality: 'm7',   degree: 'iim7',  fn: 'SD' },
      { offset: 7, quality: '7',    degree: 'V7',    fn: 'D' },
    ],
  },
  {
    id: 'sdm-44m15',
    level: 'basic',
    title: '🌊 切ない転調感 (IV - ivm - I - V)',
    shortTitle: 'サブドミマイナー (4-4m-1-5)',
    subtitle: '映画的・グッと胸に刺さる切なさ',
    mood: 'ノスタルジー・映画的・泣ける',
    theory: '明るいIVの直後に同主短調のiv(サブドミナントマイナー)を挟む魔法。半音下降の響きが一気に切なさを生む。',
    steps: [
      { offset: 5, quality: 'maj', degree: 'IV', fn: 'SD' },
      { offset: 5, quality: 'min', degree: 'iv', fn: 'SDm' },
      { offset: 0, quality: 'maj', degree: 'I',  fn: 'T' },
      { offset: 7, quality: 'maj', degree: 'V',  fn: 'D' },
    ],
  },
  {
    id: 'canon',
    level: 'basic',
    title: '🎻 カノン進行 (I - V - vi - iii - IV - I - IV - V)',
    shortTitle: 'カノン進行 (8小節)',
    subtitle: '8小節の王道クラシック〜ポップス進行',
    mood: '壮大・感動的・名曲製造機',
    theory: 'ベースがド→シ→ラ→ソ→ファ→ミ→ファ→ソと階段状に降りて戻る、何百年も愛される黄金の8小節進行。',
    steps: [
      { offset: 0, quality: 'maj', degree: 'I',   fn: 'T' },
      { offset: 7, quality: 'maj', degree: 'V',   fn: 'D' },
      { offset: 9, quality: 'min', degree: 'vi',  fn: 'T' },
      { offset: 4, quality: 'min', degree: 'iii', fn: 'T' },
      { offset: 5, quality: 'maj', degree: 'IV',  fn: 'SD' },
      { offset: 0, quality: 'maj', degree: 'I',   fn: 'T' },
      { offset: 5, quality: 'maj', degree: 'IV',  fn: 'SD' },
      { offset: 7, quality: 'maj', degree: 'V',   fn: 'D' },
    ],
  },
  {
    id: 'mario-cadence',
    level: 'basic',
    title: '🍄 マリオ進行 (bVI - bVII - I - I)',
    shortTitle: 'マリオ進行 (b6-b7-1)',
    subtitle: 'ゲーム音楽・アニソンの圧倒的ヒーロー＆勝利感',
    mood: '英雄的・勝利・ゲーム音楽',
    theory: '同主短調から借りたbVI→bVIIが全音ずつ駆け上がってIに着地！ファンファーレやラスサビで無敵の爽快感。',
    steps: [
      { offset: 8,  quality: 'maj', degree: 'bVI',  fn: 'SDm' },
      { offset: 10, quality: 'maj', degree: 'bVII', fn: 'SDm' },
      { offset: 0,  quality: 'maj', degree: 'I',    fn: 'T' },
      { offset: 0,  quality: 'maj', degree: 'I',    fn: 'T' },
    ],
  },
  {
    id: 'rock-mixolydian',
    level: 'basic',
    title: '⚡ ロックドライブ (I - bVII - IV - I)',
    shortTitle: 'ロック定番 (1-b7-4-1)',
    subtitle: 'ビートルズ〜クラシックロックの爽快ループ',
    mood: '爽快・ドライブ感・ロック',
    theory: 'ミクソリディアン旋法由来のbVIIがロックらしい男前なグルーヴを生む！ギターでもピアノでも映える鉄板進行。',
    steps: [
      { offset: 0,  quality: 'maj', degree: 'I',    fn: 'T' },
      { offset: 10, quality: 'maj', degree: 'bVII', fn: 'SDm' },
      { offset: 5,  quality: 'maj', degree: 'IV',   fn: 'SD' },
      { offset: 0,  quality: 'maj', degree: 'I',    fn: 'T' },
    ],
  },
  {
    id: 'jrock-secd',
    level: 'basic',
    title: '🌸 切ないJ-ROCK (I - III7 - vi - IV)',
    shortTitle: '切ないJ-ROCK (1-37-6-4)',
    subtitle: 'III7の強い引き寄せで胸を揺さぶる邦ロック鉄板',
    mood: 'エモ爆発・疾走感・邦ロック',
    theory: 'ダイアトニックのiiiをセカンダリードミナントIII7に変えるだけで一気に切なさと推進力が爆発する定番技。',
    steps: [
      { offset: 0, quality: 'maj', degree: 'I',    fn: 'T' },
      { offset: 4, quality: '7',   degree: 'III7', fn: 'SecD' },
      { offset: 9, quality: 'min', degree: 'vi',   fn: 'T' },
      { offset: 5, quality: 'maj', degree: 'IV',   fn: 'SD' },
    ],
  },
  {
    id: 'ballad-sdm',
    level: 'basic',
    title: '🌇 泣きのバラード (I - V - IV - iv)',
    shortTitle: '泣きのバラード (1-5-4-4m)',
    subtitle: '最後にivでキュッと切なく締める名曲バラード',
    mood: '切ない・夕暮れ・バラード',
    theory: 'I→V→IVと王道に進んだあと最後にivへ落とすことで、次の頭Iへ戻る瞬間にたまらない余韻が生まれます。',
    steps: [
      { offset: 0, quality: 'maj', degree: 'I',  fn: 'T' },
      { offset: 7, quality: 'maj', degree: 'V',  fn: 'D' },
      { offset: 5, quality: 'maj', degree: 'IV', fn: 'SD' },
      { offset: 5, quality: 'min', degree: 'iv', fn: 'SDm' },
    ],
  },
  {
    id: 'blues-groove',
    level: 'basic',
    title: '🕶️ ブルース＆ファンク (I7 - IV7 - I7 - V7)',
    shortTitle: 'ブルース4小節 (17-47-17-57)',
    subtitle: '全部セブンスでグルーヴするブルース基礎',
    mood: 'ファンキー・土臭い・ノリノリ',
    theory: '全てのコードに短7度(b7)を乗せるブルースの基本。ペンタトニックのアドリブ練習の土台としても最強。',
    steps: [
      { offset: 0, quality: '7', degree: 'I7',  fn: 'T' },
      { offset: 5, quality: '7', degree: 'IV7', fn: 'SD' },
      { offset: 0, quality: '7', degree: 'I7',  fn: 'T' },
      { offset: 7, quality: '7', degree: 'V7',  fn: 'D' },
    ],
  },

  // === 上級テンション・フュージョン／ジャズ進行 (advanced: 宝島・シティポップ・ボサノバ・ネオソウル・教本上級) ===
  {
    id: 'fusion-takarajima',
    level: 'advanced',
    title: '🏝️ 宝島風フュージョン (Imaj9 - #Idim7 - iim9 - V13)',
    shortTitle: '宝島風フュージョン (1M9-#1dim-2m9-513)',
    subtitle: 'パッシングdim7と9th/13thで駆け上がる爽快進行',
    mood: '爽快・フュージョン・華やか',
    theory: 'Imaj9から半音上のパッシングディミニッシュ(#Idim7)を経由し、iim9→V13へ滑らかに駆け上がるフュージョン鉄板進行！',
    steps: [
      { offset: 0, quality: 'maj9', degree: 'Imaj9',  fn: 'T' },
      { offset: 1, quality: 'dim7', degree: '#Idim7', fn: 'Pass' },
      { offset: 2, quality: 'm9',   degree: 'iim9',   fn: 'SD' },
      { offset: 7, quality: '13',   degree: 'V13',    fn: 'D' },
    ],
  },
  {
    id: 'fusion-climax8',
    level: 'advanced',
    title: '🎺 宝島風クライマックス8小節 (IVmaj9 - ivm9 - iiim9 - VI7b13 - iim11 - V9sus4 - V7b9 - Imaj9)',
    shortTitle: 'フュージョン8小節 (9/11/13/b9)',
    subtitle: 'サブドミm9・オルタード・9sus4の豪華テンション進行',
    mood: '極上・吹奏楽ポップス・鳥肌',
    theory: 'IVmaj9→ivm9の切なさからVI7(b13)で引き寄せ、iim11→V9sus4でタメてV7(b9)→Imaj9へ解決するフュージョン定番の極み！',
    steps: [
      { offset: 5, quality: 'maj9',  degree: 'IVmaj9',   fn: 'SD' },
      { offset: 5, quality: 'm9',    degree: 'ivm9',     fn: 'SDm' },
      { offset: 4, quality: 'm9',    degree: 'iiim9',    fn: 'T' },
      { offset: 9, quality: '7b13',  degree: 'VI7(b13)', fn: 'SecD' },
      { offset: 2, quality: 'm11',   degree: 'iim11',    fn: 'SD' },
      { offset: 7, quality: '9sus4', degree: 'V9sus4',   fn: 'D' },
      { offset: 7, quality: '7b9',   degree: 'V7(b9)',   fn: 'D' },
      { offset: 0, quality: 'maj9',  degree: 'Imaj9',    fn: 'T' },
    ],
  },
  {
    id: 'citypop-tension',
    level: 'advanced',
    title: '🌆 都会派テンション王道 (IVmaj9 - V13 - iiim9 - vim9)',
    shortTitle: '都会派テンション王道 (4M9-513-3m9-6m9)',
    subtitle: 'J-POP王道4536を9th＆13thで極上おしゃれ化',
    mood: 'シティポップ・洗練・キラキラ',
    theory: 'いつものIV-V-iii-viに9thと13thを乗せるだけで一気に都会的フュージョン＆シティポップの響きに変身します。',
    steps: [
      { offset: 5, quality: 'maj9', degree: 'IVmaj9', fn: 'SD' },
      { offset: 7, quality: '13',   degree: 'V13',    fn: 'D' },
      { offset: 4, quality: 'm9',   degree: 'iiim9',  fn: 'T' },
      { offset: 9, quality: 'm9',   degree: 'vim9',   fn: 'T' },
    ],
  },
  {
    id: 'jazz-altered-251',
    level: 'advanced',
    title: '🎷 上級ジャズ 2-5-1 (iim9 - V13b9 - Imaj9 - VI7b13)',
    shortTitle: '上級ジャズ2-5-1 (オルタード)',
    subtitle: '教本定番の13(b9)＆7(b13)テンション解決循環',
    mood: '本格ジャズ・大人の色気',
    theory: 'V7に13とb9を同時乗せ(13b9)してImaj9へ解決、VI7(b13)で再びiim9へ戻る、ジャズピアノ教本王道のテンション循環。',
    steps: [
      { offset: 2, quality: 'm9',   degree: 'iim9',     fn: 'SD' },
      { offset: 7, quality: '13b9', degree: 'V13(b9)',  fn: 'D' },
      { offset: 0, quality: 'maj9', degree: 'Imaj9',    fn: 'T' },
      { offset: 9, quality: '7b13', degree: 'VI7(b13)', fn: 'SecD' },
    ],
  },
  {
    id: 'minor-251-tension',
    level: 'advanced',
    title: '🌌 マイナー 2-5-1 上級 (iim7b5 - V7b9 - im9 - IV13)',
    shortTitle: 'マイナー2-5-1 (m7b5-7b9-m9)',
    subtitle: 'ハーフディミニッシュ＆b9で魅せる哀愁ジャズ',
    mood: '哀愁・シネマティック・深み',
    theory: 'マイナーキー必須のm7(b5)→7(b9)→m9進行に、ドリアン系のIV13を添えたジャズ＆ボサノバの定番パターン。',
    steps: [
      { offset: 2, quality: 'm7b5', degree: 'iim7(b5)', fn: 'SDm' },
      { offset: 7, quality: '7b9',  degree: 'V7(b9)',   fn: 'D' },
      { offset: 0, quality: 'm9',   degree: 'im9',      fn: 'T' },
      { offset: 5, quality: '13',   degree: 'IV13',     fn: 'SD' },
    ],
  },
  {
    id: 'lydian-69',
    level: 'advanced',
    title: '💎 リディアン＆6/9 (IVmaj7#11 - III7#9 - vim9 - I6/9)',
    shortTitle: 'リディアン＆6/9 (#11・#9・6/9)',
    subtitle: '#11の浮遊感・#9のスパイス・6/9の極上着地',
    mood: '幻想的・プロ仕様・おしゃれ',
    theory: '丸サ進行をさらに上級化！IVに#11、III7に#9、トニックに極上コード「6/9」を使ったフュージョン／ネオソウル流ボイシング。',
    steps: [
      { offset: 5, quality: 'maj7s11', degree: 'IVmaj7(#11)', fn: 'SD' },
      { offset: 4, quality: '7s9',     degree: 'III7(#9)',    fn: 'SecD' },
      { offset: 9, quality: 'm9',      degree: 'vim9',        fn: 'T' },
      { offset: 0, quality: '69',      degree: 'I6/9',        fn: 'T' },
    ],
  },
  {
    id: 'bossa-ipanema',
    level: 'advanced',
    title: '🌴 ボサノバ・裏コード (Imaj9 - II9 - iim9 - bII7b13)',
    shortTitle: 'ボサノバ裏コード (1M9-29-2m9-b27)',
    subtitle: 'イパネマ風！裏コード(bII7)で半音滑り降りる名進行',
    mood: '南国・リラックス・ボサノバ',
    theory: 'V7の代理である裏コード(bII7)を使うとベースが「レ→レ♭→ド」と半音下降し、極上に滑らかなボサノバ感が出ます。',
    steps: [
      { offset: 0, quality: 'maj9', degree: 'Imaj9',     fn: 'T' },
      { offset: 2, quality: '9',    degree: 'II9',       fn: 'SecD' },
      { offset: 2, quality: 'm9',   degree: 'iim9',      fn: 'SD' },
      { offset: 1, quality: '7b13', degree: 'bII7(b13)', fn: 'D' },
    ],
  },
  {
    id: 'neosoul-backdoor',
    level: 'advanced',
    title: '🌃 ネオソウル・バックドア (IVmaj9 - bVII9 - iiim9 - VI7#9)',
    shortTitle: 'ネオソウル (バックドア bVII9)',
    subtitle: '浮遊感たっぷりの現代R&B・シティポップ裏口解決',
    mood: 'メロウ・R&B・浮遊感',
    theory: 'bVII9（バックドアドミナント）を経由すると、普通のV7とは違う甘く浮遊感のある現代ネオソウル／R&Bの響きになります。',
    steps: [
      { offset: 5,  quality: 'maj9', degree: 'IVmaj9',  fn: 'SD' },
      { offset: 10, quality: '9',    degree: 'bVII9',   fn: 'SDm' },
      { offset: 4,  quality: 'm9',   degree: 'iiim9',   fn: 'T' },
      { offset: 9,  quality: '7s9',  degree: 'VI7(#9)', fn: 'SecD' },
    ],
  },
  {
    id: 'autumn-leaves',
    level: 'advanced',
    title: '🍂 枯葉進行8小節 (iim9 - V13 - Imaj9 - IVmaj7#11 - viim7b5 - III7b9 - vim9 - VI7b13)',
    shortTitle: '枯葉進行 (ジャズ8小節王道)',
    subtitle: 'メジャー＆マイナー2-5-1が繋がるジャズ最大の教科書',
    mood: '王道ジャズ・枯葉・4度進行',
    theory: '前半でメジャー2-5-1→IV(#11)、後半でマイナー2-5-1(viim7b5→III7b9→vim9)へ繋がる、ジャズ必須の8小節4度進行。',
    steps: [
      { offset: 2,  quality: 'm9',      degree: 'iim9',        fn: 'SD' },
      { offset: 7,  quality: '13',      degree: 'V13',         fn: 'D' },
      { offset: 0,  quality: 'maj9',    degree: 'Imaj9',       fn: 'T' },
      { offset: 5,  quality: 'maj7s11', degree: 'IVmaj7(#11)', fn: 'SD' },
      { offset: 11, quality: 'm7b5',    degree: 'viim7(b5)',   fn: 'SDm' },
      { offset: 4,  quality: '7b9',     degree: 'III7(b9)',    fn: 'SecD' },
      { offset: 9,  quality: 'm9',      degree: 'vim9',        fn: 'T' },
      { offset: 9,  quality: '7b13',    degree: 'VI7(b13)',    fn: 'SecD' },
    ],
  },
  {
    id: 'minor-cliche',
    level: 'advanced',
    title: '🎬 マイナークリシェ (im - im(maj7) - im7 - IV9)',
    shortTitle: 'マイナークリシェ (半音下降ライン)',
    subtitle: '内声が半音ずつ降りていく映画的＆おしゃれ定番',
    mood: 'ミステリアス・映画的・色気',
    theory: 'ルートは変えず内声だけが「ド→シ→シ♭→ラ(IV9)」と半音下降するクリシェ技法。イントロやAメロで抜群の雰囲気。',
    steps: [
      { offset: 0, quality: 'min',   degree: 'im',        fn: 'T' },
      { offset: 0, quality: 'mmaj7', degree: 'im(maj7)',  fn: 'Pass' },
      { offset: 0, quality: 'm7',    degree: 'im7',       fn: 'T' },
      { offset: 5, quality: '9',     degree: 'IV9',       fn: 'SD' },
    ],
  },
  {
    id: 'coltrane-step',
    level: 'advanced',
    title: '🚀 転調ステップ (Imaj9 - bIII7 - bVImaj9 - V13b9)',
    shortTitle: '転調ステップ (長3度ジャンプ)',
    subtitle: '長3度先へワープする刺激的フュージョン＆ジャズ進行',
    mood: '浮遊ワープ・未来的・刺激的',
    theory: 'Imaj9から突然bVImaj9へ長3度転調し、V13(b9)で鮮やかに元のキーへ戻すコルトレーン／現代フュージョン流の転調技。',
    steps: [
      { offset: 0, quality: 'maj9', degree: 'Imaj9',   fn: 'T' },
      { offset: 3, quality: '7',    degree: 'bIII7',   fn: 'SecD' },
      { offset: 8, quality: 'maj9', degree: 'bVImaj9', fn: 'SDm' },
      { offset: 7, quality: '13b9', degree: 'V13(b9)', fn: 'D' },
    ],
  },
];

/**
 * メジャーキーの主要6ダイアトニックコード（耳コピ：ディグリー聴き取り用）
 */
export const DIATONIC_DEGREES = [
  { offset: 0, quality: 'maj', degree: 'I' },
  { offset: 2, quality: 'min', degree: 'ii' },
  { offset: 4, quality: 'min', degree: 'iii' },
  { offset: 5, quality: 'maj', degree: 'IV' },
  { offset: 7, quality: 'maj', degree: 'V' },
  { offset: 9, quality: 'min', degree: 'vi' },
];

export function getKeyById(keyId) {
  return KEYS.find((k) => k.id === keyId) || KEYS[0];
}

export function getProgressionById(progId) {
  return PROGRESSIONS.find((p) => p.id === progId) || PROGRESSIONS[0];
}

export const PROGRESSION_LEVELS = [
  { id: 'basic',    label: '🌱 ふつう' },
  { id: 'advanced', label: '🔥 マニアック' },
  { id: 'all',      label: '✨ ぜんぶ' },
];

export function getProgressionsByLevel(level = 'all') {
  if (level === 'basic') return PROGRESSIONS.filter((p) => p.level !== 'advanced');
  if (level === 'advanced') return PROGRESSIONS.filter((p) => p.level === 'advanced');
  return PROGRESSIONS;
}

/**
 * 現在の進行とは異なるランダムなコード進行を返す
 * @param {string} excludeId
 * @param {{ level?: 'all' | 'basic' | 'advanced' }} opts
 */
export function getRandomProgression(excludeId = '', { level = 'all' } = {}) {
  let pool = getProgressionsByLevel(level);
  if (pool.length === 0) pool = PROGRESSIONS;
  const filtered = pool.filter((p) => p.id !== excludeId);
  const candidates = filtered.length > 0 ? filtered : pool;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

/**
 * 指定進行を指定キーに展開してコード配列を返す
 */
export function resolveProgression(progId, keyId = 'C') {
  const prog = getProgressionById(progId);
  const key = getKeyById(keyId);
  const preferFlat = key.id === 'F' || key.id === 'Bb';

  return prog.steps.map((step) =>
    buildChord((key.rootPc + step.offset) % 12, step.quality, {
      degree: step.degree,
      fn: step.fn || '',
      preferFlat,
    })
  );
}

/**
 * 押されている MIDI ノート集合がターゲットコードを満たしているか判定
 * - 転回形（インバージョン）やオクターブ重複を許容
 * - optionalPitchClasses（例: 5度）を追加で押しても extras 扱いにしない
 */
export function evaluateChordMatch(pressedMidis, targetPitchClasses, optionalPitchClasses = []) {
  const pressedPcs = new Set();
  for (const m of pressedMidis) {
    pressedPcs.add(((m % 12) + 12) % 12);
  }
  const allowedSet = new Set([...targetPitchClasses, ...optionalPitchClasses]);

  const matched = targetPitchClasses.filter((pc) => pressedPcs.has(pc));
  const missing = targetPitchClasses.filter((pc) => !pressedPcs.has(pc));
  const extras = [...pressedPcs].filter((pc) => !allowedSet.has(pc));

  return {
    isExact: missing.length === 0 && extras.length === 0,
    hasAllTargets: missing.length === 0,
    matched,
    missing,
    extras,
  };
}

/**
 * 同時押し AND 階段（アルペジオ／1音ずつ順番弾き）の両方でコードを判定するコレクター
 * - optionalPitchClasses（5度など）は押してもリセット・エラーにならない
 */
export class ChordInputCollector {
  constructor({ windowMs = 2600, resetOnWrong = false } = {}) {
    this.windowMs = windowMs;
    this.resetOnWrong = resetOnWrong;
    this.pressedMidis = new Set();
    this.recentPcTimestamps = new Map();
  }

  reset() {
    this.pressedMidis.clear();
    this.recentPcTimestamps.clear();
  }

  _prune(now) {
    for (const [pc, ts] of this.recentPcTimestamps.entries()) {
      if (now - ts > this.windowMs) {
        this.recentPcTimestamps.delete(pc);
      }
    }
  }

  noteOn(midi, targetPitchClasses, now = performance.now(), optionalPitchClasses = []) {
    this._prune(now);
    this.pressedMidis.add(midi);

    const pc = ((midi % 12) + 12) % 12;
    const allowedSet = new Set([...targetPitchClasses, ...optionalPitchClasses]);
    if (allowedSet.has(pc)) {
      if (targetPitchClasses.includes(pc)) {
        this.recentPcTimestamps.set(pc, now);
      }
    } else if (this.resetOnWrong) {
      this.recentPcTimestamps.clear();
    }

    return this.evaluate(targetPitchClasses, now, optionalPitchClasses);
  }

  noteOff(midi) {
    this.pressedMidis.delete(midi);
  }

  evaluate(targetPitchClasses, now = performance.now(), optionalPitchClasses = []) {
    this._prune(now);
    const simultaneous = evaluateChordMatch(this.pressedMidis, targetPitchClasses, optionalPitchClasses);

    const activePcs = new Set(this.recentPcTimestamps.keys());
    for (const m of this.pressedMidis) {
      activePcs.add(((m % 12) + 12) % 12);
    }
    const allowedSet = new Set([...targetPitchClasses, ...optionalPitchClasses]);
    const matched = targetPitchClasses.filter((pc) => activePcs.has(pc));
    const missing = targetPitchClasses.filter((pc) => !activePcs.has(pc));
    const heldExtras = [...this.pressedMidis]
      .map((m) => ((m % 12) + 12) % 12)
      .filter((pc) => !allowedSet.has(pc));

    const isComplete = simultaneous.isExact || (missing.length === 0 && heldExtras.length === 0);

    return {
      isComplete,
      isSimultaneous: simultaneous.isExact,
      isArpeggio: !simultaneous.isExact && isComplete,
      matched,
      missing,
      heldExtras,
    };
  }
}

/**
 * 指定キーのスケール構成音（ピッチクラス配列）を返す
 */
export function getScalePitchClasses(keyId = 'C', { pentatonic = true } = {}) {
  const key = getKeyById(keyId);
  const intervals = pentatonic ? [0, 2, 4, 7, 9] : [0, 2, 4, 5, 7, 9, 11];
  return intervals.map((iv) => (key.rootPc + iv) % 12);
}

/**
 * 伴奏練習に添える、コード進行に音楽的に馴染む自動ガイドメロディを生成する
 */
export function generateProgressionMelodies(chords, keyId = 'C', seed = 0) {
  const scalePcs = new Set(getScalePitchClasses(keyId, { pentatonic: true }));

  const rhythmMotifs = [
    [[0, 2], [2, 1], [3, 2], [5, 1], [6, 2]],
    [[0, 3], [3, 1], [4, 2], [6, 2]],
    [[0, 1], [1, 1], [2, 2], [4, 1], [5, 3]],
    [[0, 2], [3, 2], [5, 1], [6, 2]],
  ];

  const minMidi = 67;
  const maxMidi = 81;

  let rng = (seed * 9301 + 49297) % 233280;
  const nextRand = () => {
    rng = (rng * 9301 + 49297) % 233280;
    return rng / 233280;
  };

  let prevMidi = 72 + getKeyById(keyId).rootPc;
  if (prevMidi > maxMidi) prevMidi -= 12;

  return chords.map((chord, barIdx) => {
    const chordPcs = new Set(chord.pitchClasses);
    const chordTones = [];
    const melodicPool = [];

    for (let m = minMidi; m <= maxMidi; m++) {
      const pc = m % 12;
      if (chordPcs.has(pc)) {
        chordTones.push(m);
        melodicPool.push(m);
      } else if (scalePcs.has(pc)) {
        melodicPool.push(m);
      }
    }

    const motif = rhythmMotifs[(barIdx + seed) % rhythmMotifs.length];
    const events = [];

    motif.forEach(([step, durSteps], noteIdx) => {
      const pool = noteIdx === 0 && chordTones.length > 0 ? chordTones : melodicPool;
      const nearby = pool.filter((m) => Math.abs(m - prevMidi) <= 5 && m !== prevMidi);
      const candidates = nearby.length > 0 ? nearby : pool;
      const chosen = candidates[Math.floor(nextRand() * candidates.length)] ?? prevMidi;
      prevMidi = chosen;
      events.push({ step, midi: chosen, durSteps });
    });

    return events;
  });
}

/* =========================================================
   リアルタイム和音解析エンジン（耳コピ・オンコード・テンション対応）
   ========================================================= */

const INTERVAL_DEGREE_NAMES = ['R', 'b9', '9', 'm3', '3', '11', '#11', '5', 'b13', '13', 'b7', 'M7'];

const TWO_NOTE_INTERVALS = [
  'ユニゾン', '短2度 (b9)', '長2度 (9)', '短3度 (m3)', '長3度 (3)', '完全4度 (4)',
  '増4度 / 減5度', '完全5度 (5)', '短6度 (b6)', '長6度 (6)', '短7度 (b7)', '長7度 (M7)',
];

const ROMAN_BY_SEMITONE = [
  { upper: 'I',    lower: 'i'    },
  { upper: 'bII',  lower: 'bii'  },
  { upper: 'II',   lower: 'ii'   },
  { upper: 'bIII', lower: 'biii' },
  { upper: 'III',  lower: 'iii'  },
  { upper: 'IV',   lower: 'iv'   },
  { upper: '#IV',  lower: '#iv'  },
  { upper: 'V',    lower: 'v'    },
  { upper: 'bVI',  lower: 'bvi'  },
  { upper: 'VI',   lower: 'vi'   },
  { upper: 'bVII', lower: 'bvii' },
  { upper: 'VII',  lower: 'vii'  },
];

const DETECT_TEMPLATES = [
  { suffix: '',          required: [0, 4, 7],          optional: [],     priority: 100 },
  { suffix: 'm',         required: [0, 3, 7],          optional: [],     priority: 100 },
  { suffix: 'sus4',      required: [0, 5, 7],          optional: [],     priority: 92  },
  { suffix: 'sus2',      required: [0, 2, 7],          optional: [],     priority: 88  },
  { suffix: 'dim',       required: [0, 3, 6],          optional: [],     priority: 90  },
  { suffix: 'aug',       required: [0, 4, 8],          optional: [],     priority: 88  },
  { suffix: 'maj7',      required: [0, 4, 11],         optional: [7],    priority: 98  },
  { suffix: '7',         required: [0, 4, 10],         optional: [7],    priority: 98  },
  { suffix: 'm7',        required: [0, 3, 10],         optional: [7],    priority: 98  },
  { suffix: 'm(maj7)',   required: [0, 3, 11],         optional: [7],    priority: 88  },
  { suffix: 'm7(b5)',    required: [0, 3, 6, 10],      optional: [],     priority: 94  },
  { suffix: 'dim7',      required: [0, 3, 6, 9],       optional: [],     priority: 90  },
  { suffix: '6',         required: [0, 4, 7, 9],       optional: [],     priority: 84  },
  { suffix: 'm6',        required: [0, 3, 7, 9],       optional: [],     priority: 82  },
  { suffix: '7sus4',     required: [0, 5, 10],         optional: [7],    priority: 90  },
  { suffix: 'add9',      required: [0, 4, 7, 2],       optional: [],     priority: 94  },
  { suffix: 'm(add9)',   required: [0, 3, 7, 2],       optional: [],     priority: 92  },
  { suffix: 'maj9',      required: [0, 4, 11, 2],      optional: [7],    priority: 95  },
  { suffix: '9',         required: [0, 4, 10, 2],      optional: [7],    priority: 95  },
  { suffix: 'm9',        required: [0, 3, 10, 2],      optional: [7],    priority: 95  },
  { suffix: '9sus4',     required: [0, 5, 10, 2],      optional: [7],    priority: 82  },
  { suffix: 'm11',       required: [0, 3, 10, 5],      optional: [7, 2], priority: 92  },
  { suffix: '13',        required: [0, 4, 10, 9],      optional: [7, 2], priority: 93  },
  { suffix: '13(b9)',    required: [0, 4, 10, 1, 9],   optional: [7],    priority: 93  },
  { suffix: 'maj13',     required: [0, 4, 11, 9],      optional: [7, 2], priority: 91  },
  { suffix: '7(b9)',     required: [0, 4, 10, 1],      optional: [7],    priority: 90  },
  { suffix: '7(#9)',     required: [0, 4, 10, 3],      optional: [7],    priority: 90  },
  { suffix: 'maj7(#11)', required: [0, 4, 11, 6],      optional: [7, 2], priority: 89  },
  { suffix: '7(b13)',    required: [0, 4, 10, 8],      optional: [7],    priority: 90  },
  { suffix: '6/9',       required: [0, 4, 9, 2],       optional: [7],    priority: 84  },
];

export function getRomanDegree(rootPc, suffix = '', keyId = 'C', bassPc = rootPc) {
  const key = ALL_12_KEYS.find((k) => k.id === keyId) || ALL_12_KEYS[0];
  const offset = (((rootPc - key.rootPc) % 12) + 12) % 12;
  const roman = ROMAN_BY_SEMITONE[offset];
  const isMinor = suffix.startsWith('m') && !suffix.startsWith('maj');
  const isDim = suffix.startsWith('dim');

  const base = isMinor || isDim ? roman.lower : roman.upper;
  const cleanSuffix = isMinor ? suffix.slice(1) : suffix;
  let deg = `${base}${cleanSuffix}`;

  if (bassPc !== rootPc) {
    const bassOffset = (((bassPc - key.rootPc) % 12) + 12) % 12;
    deg += `/${ROMAN_BY_SEMITONE[bassOffset].upper}`;
  }
  return deg;
}

/**
 * 押された MIDI ノート配列から和音をリアルタイム解析する
 */
export function detectChord(midiNotes, { keyId = 'C' } = {}) {
  const uniqueMidis = [...new Set(midiNotes.map((m) => Math.round(m)))].sort((a, b) => a - b);
  if (uniqueMidis.length === 0) return null;

  const key = ALL_12_KEYS.find((k) => k.id === keyId) || ALL_12_KEYS[0];
  const preferFlat = key.preferFlat;

  const bassMidi = uniqueMidis[0];
  const bassPc = ((bassMidi % 12) + 12) % 12;
  const bassName = formatRootName(bassPc, preferFlat);

  const pcs = [...new Set(uniqueMidis.map((m) => ((m % 12) + 12) % 12))];
  const pcSet = new Set(pcs);

  const buildNoteDetails = (rootPc) =>
    pcs.map((pc) => {
      const iv = (((pc - rootPc) % 12) + 12) % 12;
      return {
        pc,
        nameEn: formatRootName(pc, preferFlat),
        solfege: PITCH_CLASSES[pc].solfege,
        degreeLabel: INTERVAL_DEGREE_NAMES[iv],
        color: PITCH_CLASSES[pc].color,
      };
    });

  if (pcs.length === 1) {
    const name = formatRootName(bassPc, preferFlat);
    return {
      symbol: name,
      rootPc: bassPc,
      bassPc,
      suffix: '',
      degree: getRomanDegree(bassPc, '', keyId, bassPc),
      kind: 'single',
      hint: `単音 (${PITCH_CLASSES[bassPc].solfege})`,
      color: PITCH_CLASSES[bassPc].color,
      alternatives: [],
      voicing: uniqueMidis,
      notes: buildNoteDetails(bassPc),
    };
  }

  if (pcs.length === 2) {
    const otherPc = pcs.find((p) => p !== bassPc) ?? bassPc;
    const iv = (((otherPc - bassPc) % 12) + 12) % 12;
    const isPower = iv === 7;
    const symbol = isPower ? `${bassName}5` : `${bassName} + ${formatRootName(otherPc, preferFlat)}`;
    return {
      symbol,
      rootPc: bassPc,
      bassPc,
      suffix: isPower ? '5' : '',
      degree: getRomanDegree(bassPc, isPower ? '5' : '', keyId, bassPc),
      kind: 'interval',
      hint: isPower ? 'パワーコード (完全5度)' : `2音インターバル: ${TWO_NOTE_INTERVALS[iv]}`,
      color: PITCH_CLASSES[bassPc].color,
      alternatives: [],
      voicing: uniqueMidis,
      notes: buildNoteDetails(bassPc),
    };
  }

  const candidates = [];

  for (let rootPc = 0; rootPc < 12; rootPc++) {
    for (const tpl of DETECT_TEMPLATES) {
      const reqPcs = tpl.required.map((iv) => (rootPc + iv) % 12);
      const optPcs = tpl.optional.map((iv) => (rootPc + iv) % 12);
      const allowedSet = new Set([...reqPcs, ...optPcs]);

      if (!reqPcs.every((p) => pcSet.has(p))) continue;
      if (pcs.some((p) => !allowedSet.has(p))) continue;

      const isRootInBass = rootPc === bassPc;
      const hasFifth = optPcs.includes((rootPc + 7) % 12) ? pcSet.has((rootPc + 7) % 12) : true;

      let score = tpl.priority;
      if (isRootInBass) score += 28;
      else if (pcSet.has(bassPc)) score += 6;
      if (hasFifth) score += 4;
      const keyOffset = (((rootPc - key.rootPc) % 12) + 12) % 12;
      if ([0, 2, 4, 5, 7, 9].includes(keyOffset)) score += 3;

      const rootName = formatRootName(rootPc, preferFlat);
      const symbol = isRootInBass ? `${rootName}${tpl.suffix}` : `${rootName}${tpl.suffix}/${bassName}`;

      candidates.push({
        symbol,
        rootPc,
        bassPc,
        suffix: tpl.suffix,
        score,
        isSlash: !isRootInBass,
      });
    }
  }

  if (pcs.length >= 4) {
    const upperPcs = pcs.filter((p) => p !== bassPc);
    const upperSet = new Set(upperPcs);
    for (let rootPc = 0; rootPc < 12; rootPc++) {
      if (rootPc === bassPc) continue;
      for (const tpl of DETECT_TEMPLATES) {
        if (tpl.required.length > 4) continue;
        const reqPcs = tpl.required.map((iv) => (rootPc + iv) % 12);
        const optPcs = tpl.optional.map((iv) => (rootPc + iv) % 12);
        const allowedSet = new Set([...reqPcs, ...optPcs]);
        if (!reqPcs.every((p) => upperSet.has(p))) continue;
        if (upperPcs.some((p) => !allowedSet.has(p))) continue;

        const rootName = formatRootName(rootPc, preferFlat);
        const symbol = `${rootName}${tpl.suffix}/${bassName}`;
        if (!candidates.some((c) => c.symbol === symbol)) {
          candidates.push({
            symbol,
            rootPc,
            bassPc,
            suffix: tpl.suffix,
            score: tpl.priority + (tpl.required.length === 3 ? 16 : 12),
            isSlash: true,
          });
        }
      }
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  if (candidates.length > 0) {
    const best = candidates[0];
    const alternatives = candidates
      .slice(1)
      .filter((c) => c.symbol !== best.symbol)
      .slice(0, 3)
      .map((c) => c.symbol);

    return {
      symbol: best.symbol,
      rootPc: best.rootPc,
      bassPc: best.bassPc,
      suffix: best.suffix,
      degree: getRomanDegree(best.rootPc, best.suffix, keyId, best.bassPc),
      kind: 'chord',
      hint: best.isSlash ? `オンコード / 転回形 (Bass: ${bassName})` : `${pcs.length}和音`,
      color: PITCH_CLASSES[best.rootPc].color,
      alternatives,
      voicing: uniqueMidis,
      notes: buildNoteDetails(best.rootPc),
    };
  }

  const noteListStr = pcs.map((p) => formatRootName(p, preferFlat)).join(' + ');
  return {
    symbol: `${bassName} ?`,
    rootPc: bassPc,
    bassPc,
    suffix: '',
    degree: getRomanDegree(bassPc, '', keyId, bassPc),
    kind: 'custom',
    hint: `構成音: ${noteListStr}`,
    color: PITCH_CLASSES[bassPc].color,
    alternatives: [],
    voicing: uniqueMidis,
    notes: buildNoteDetails(bassPc),
  };
}
