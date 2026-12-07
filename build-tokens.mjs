import StyleDictionary from 'style-dictionary';

// 토큰은 tokens/sodam.json 한 파일에 Figma 그룹명(최상위 키)으로 들어 있으므로
// 파일명이 아니라 path[0](그룹명)으로 네임스페이스와 단위를 정합니다.
// 네임스페이스는 Tailwind v4 @theme 규칙에 맞춰 유틸리티 클래스가 생성되도록 정했습니다.
//   color-*       → bg-olive-50, text-grey-10
//   radius-*      → rounded-8
//   text-*        → text-14
//   font-weight-* → font-700
//   leading-*     → leading-24
//   tracking-*    → tracking-0_26
//   font-*        → font-1
// stroke/width/height/opacity는 Tailwind 전용 네임스페이스가 없어 CSS 변수로 사용합니다.
const GROUPS = {
  'color':          { ns: 'color',       unit: null },
  'corner radius':  { ns: 'radius',      unit: 'px' },
  'font family':    { ns: 'font',        unit: null },
  'font size':      { ns: 'text',        unit: 'px' },
  'font weight':    { ns: 'font-weight', unit: '' },
  'letter spacing': { ns: 'tracking',    unit: 'px' },
  'line height':    { ns: 'leading',     unit: 'px' },
  'stroke weight':  { ns: 'stroke',      unit: 'px' },
  'opacity':        { ns: 'opacity',     unit: '%' },
  'width':          { ns: 'width',       unit: 'px' },
  'height':         { ns: 'height',      unit: 'px' },
};

// Figma 키 → CSS 변수에 쓸 수 있는 조각
//   "Font 1" → "1",  " 97%" → "97",  "14 45%" → "14-45",  "94 2" → "94-2"
const slug = (segment) =>
  String(segment)
    .toLowerCase()
    .replace(/%/g, '')
    .trim()
    .replace(/^font\s+/, '')
    .replace(/\s+/g, '-');

const groupOf = (token) => {
  const group = GROUPS[token.path[0]];
  if (!group) {
    throw new Error(
      `알 수 없는 토큰 그룹: "${token.path[0]}" → build-tokens.mjs의 GROUPS에 추가하세요`,
    );
  }
  return group;
};

StyleDictionary.registerTransform({
  name: 'sodam/name',
  type: 'name',
  transform: (token) => {
    const { ns } = groupOf(token);
    const [, ...rest] = token.path;
    return [ns, ...rest.map(slug)].join('-');
  },
});

StyleDictionary.registerTransform({
  name: 'sodam/value',
  type: 'value',
  filter: (token) => token.$type === 'number' || token.$type === 'string',
  transform: (token) => {
    // font family: 따옴표 + 기본 폴백
    if (token.$type === 'string') return `"${token.$value}", sans-serif`;

    const { unit } = groupOf(token);
    // Figma의 float32 오차 제거 (25.600000381469727 → 25.6)
    const value = Math.round(token.$value * 1000) / 1000;
    return `${value}${unit ?? ''}`;
  },
});

const transforms = ['sodam/name', 'sodam/value'];

const sd = new StyleDictionary({
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transforms,
      buildPath: 'dist/css/',
      files: [
        {
          destination: 'variables.css',
          format: 'css/variables',
          options: { outputReferences: true },
        },
      ],
    },
    scss: {
      transforms,
      buildPath: 'dist/scss/',
      files: [
        {
          destination: '_variables.scss',
          format: 'scss/variables',
          options: { outputReferences: true },
        },
      ],
    },
    tailwind: {
      transforms,
      buildPath: 'dist/tailwind/',
      files: [
        {
          destination: 'theme.css',
          format: 'css/variables',
          options: { outputReferences: true, selector: '@theme' },
        },
      ],
    },
  },
});

await sd.buildAllPlatforms();
