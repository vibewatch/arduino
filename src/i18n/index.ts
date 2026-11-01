import de from './locales/de';
import es from './locales/es';
import fr from './locales/fr';
import he from './locales/he';
import hi from './locales/hi';
import id from './locales/id';
import it from './locales/it';
import ja from './locales/ja';
import ko from './locales/ko';
import pt from './locales/pt';
import tr from './locales/tr';
import zh from './locales/zh';

export interface LanguageInfo {
  code: string;
  name: string;
  short?: string;
  tag?: string;
  dir?: 'ltr' | 'rtl';
  locale: string;
}

export const LANGUAGES: LanguageInfo[] = [
  { code: 'en', name: 'English', locale: 'en_US' },
  { code: 'es', name: 'Español', locale: 'es_ES' },
  { code: 'pt', name: 'Português', locale: 'pt_BR' },
  { code: 'fr', name: 'Français', locale: 'fr_FR' },
  { code: 'de', name: 'Deutsch', locale: 'de_DE' },
  { code: 'it', name: 'Italiano', locale: 'it_IT' },
  { code: 'tr', name: 'Türkçe', locale: 'tr_TR' },
  { code: 'id', name: 'Bahasa Indonesia', short: 'Indonesia', locale: 'id_ID' },
  { code: 'zh', name: '简体中文', short: '中文', tag: 'zh-Hans', locale: 'zh_CN' },
  { code: 'ja', name: '日本語', locale: 'ja_JP' },
  { code: 'ko', name: '한국어', locale: 'ko_KR' },
  { code: 'hi', name: 'हिन्दी', locale: 'hi_IN' },
  { code: 'he', name: 'עברית', dir: 'rtl', locale: 'he_IL' },
];

export const LOCALES: Record<string, Record<string, string>> = {
  en: {},
  de,
  es,
  fr,
  he,
  hi,
  id,
  it,
  ja,
  ko,
  pt,
  tr,
  zh,
};

const STORAGE_KEY = 'learn-arduino:lang';
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const langTag = (code: string): string =>
  LANGUAGES.find((l) => l.code === code)?.tag ?? code;

export const langDir = (code: string): 'ltr' | 'rtl' =>
  LANGUAGES.find((l) => l.code === code)?.dir ?? 'ltr';

export const isSupportedLang = (code: string | null | undefined): code is string =>
  !!code && LANGUAGES.some((l) => l.code === code);

let currentDict: Record<string, string> = {};
let currentLang = 'en';

export function t(key: string, params?: Record<string, string | number>): string {
  let str = currentDict[key] ?? key;
  if (params) {
    str = str.replace(/\{(\w+)\}/g, (match, k) =>
      k in params ? String(params[k]) : match,
    );
  }
  return str;
}

export function tWithLang(
  lang: string,
  key: string,
  params?: Record<string, string | number>,
): string {
  const dict = LOCALES[lang] ?? {};
  let str = dict[key] ?? key;
  if (params) {
    str = str.replace(/\{(\w+)\}/g, (match, k) =>
      k in params ? String(params[k]) : match,
    );
  }
  return str;
}

export function setLang(code: string, dict?: Record<string, string>): void {
  currentLang = code;
  currentDict = dict ?? LOCALES[code] ?? {};
}

export function getLang(): string {
  return currentLang;
}

export function detectLang(pathname: string): string {
  const rel =
    BASE_PATH && pathname.startsWith(BASE_PATH)
      ? pathname.slice(BASE_PATH.length) || '/'
      : pathname;
  const code = rel.match(/^\/([a-z]{2})(\/|$)/)?.[1];
  return code && code !== 'en' && isSupportedLang(code) ? code : 'en';
}

export function langUrl(code: string): string {
  const search = typeof location !== 'undefined' ? location.search : '';
  const hash = typeof location !== 'undefined' ? location.hash : '';
  const path = code === 'en' ? `${BASE_PATH}/` : `${BASE_PATH}/${code}/`;
  return path + search + hash;
}

function getStoredLang(): string | null {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return isSupportedLang(val) ? val : null;
  } catch {
    return null;
  }
}

function getBrowserLang(): string | null {
  if (typeof navigator === 'undefined') return null;
  for (const l of navigator.languages ?? [navigator.language]) {
    const code = String(l).slice(0, 2).toLowerCase().replace(/^iw$/, 'he');
    if (isSupportedLang(code)) return code;
  }
  return null;
}

export async function initLang(initialLang?: string): Promise<boolean> {
  const detected =
    initialLang && isSupportedLang(initialLang) && initialLang !== 'en'
      ? initialLang
      : typeof location !== 'undefined'
        ? detectLang(location.pathname)
        : initialLang ?? 'en';
  const relPath =
    typeof location !== 'undefined'
      ? BASE_PATH && location.pathname.startsWith(BASE_PATH)
        ? location.pathname.slice(BASE_PATH.length) || '/'
        : location.pathname
      : '/';

  if (detected === 'en' && relPath === '/' && typeof location !== 'undefined') {
    const preferred = getStoredLang() ?? getBrowserLang();
    if (preferred && preferred !== 'en') {
      location.replace(langUrl(preferred));
      return false;
    }
  }

  setLang(detected, LOCALES[detected] ?? {});
  if (typeof document !== 'undefined') {
    document.documentElement.lang = langTag(currentLang);
    document.documentElement.dir = langDir(currentLang);
  }
  return true;
}

export function switchLang(code: string): void {
  if (isSupportedLang(code)) {
    try {
      localStorage.setItem(STORAGE_KEY, code);
    } catch {}
    if (code !== currentLang && typeof location !== 'undefined') {
      location.assign(langUrl(code));
    }
  }
}

const TRANSLATABLE_ATTRS = ['aria-label', 'title', 'alt', 'placeholder'];

export function translateTree(root: HTMLElement): void {
  if (currentLang === 'en') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const val = node.nodeValue?.trim();
    if (val && currentDict[val] && node.nodeValue) {
      node.nodeValue = node.nodeValue.replace(val, currentDict[val]);
    }
  }
  const selector = TRANSLATABLE_ATTRS.map((a) => `[${a}]`).join(',');
  for (const el of Array.from(root.querySelectorAll(selector))) {
    for (const attr of TRANSLATABLE_ATTRS) {
      const val = el.getAttribute(attr);
      if (val && currentDict[val]) {
        el.setAttribute(attr, currentDict[val]);
      }
    }
  }
}

const PASSTHROUGH_KEYS = new Set([
  'id',
  'thumb',
  'sim',
  'anchor',
  'icon',
  'side',
  'approach',
  'key',
  'part',
  'value',
  'type',
  'color',
  'tint',
  'via',
]);

export function translateLesson<T>(
  value: T,
  translator: (key: string) => string = t,
  field = '',
): T {
  if (typeof value === 'string') {
    return (
      field === 'code'
        ? value.replace(/\/\/(\s*)(.+)$/gm, (_, space, comment) => `//${space}${translator(comment.trim())}`)
        : translator(value)
    ) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => translateLesson(item, translator, field)) as unknown as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) {
      if (PASSTHROUGH_KEYS.has(k) || (typeof v !== 'string' && typeof v !== 'object')) {
        out[k] = v;
      } else if (k === 'features' && Array.isArray(v)) {
        out[k] = v.map(([icon, text]: [string, string]) => [icon, translator(text)]);
      } else if (k === 'pinout' && Array.isArray(v)) {
        out[k] = v.map(([a, b, c, d]: [string, string, string, string]) => [
          translator(a),
          translator(b),
          translator(c),
          d,
        ]);
      } else if (k === 'code' && v && typeof v === 'object') {
        out[k] = Object.fromEntries(
          Object.entries(v).map(([ck, cv]) => [ck, translateLesson(cv, translator, 'code')]),
        );
      } else {
        out[k] = translateLesson(v, translator, k);
      }
    }
    return out as T;
  }
  return value;
}
