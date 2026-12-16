import { DOWNLOAD_URL, CONTACT_URL } from '../../site.config.mjs';
import changelogMd from '../../content/CHANGELOG.md?raw';
import releaseDates from '../../content/release-dates.json';
import { parseChangelog } from './changelog.ts';

/** Adresa uvnitř webu s base path: url('stazeni/') → /ClipFarm-web/stazeni/ */
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path.replace(/^\//, '');

export const hasDownload = (DOWNLOAD_URL as string) !== '';
export const downloadUrl = DOWNLOAD_URL;

/** Jazyky webu: čeština v kořeni, angličtina pod /en/ (stejné adresy stránek). Stránky v pages/[...lang]/ se sestaví dvakrát. */
export type Lang = 'cs' | 'en';
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];
export const langOf = (u: URL): Lang => (u.pathname.startsWith(url('en/')) ? 'en' : 'cs');
/** Adresa uvnitř webu v daném jazyce: lurl('en', 'stazeni/') → /en/stazeni/ */
export const lurl = (lang: Lang, path = '') => url((lang === 'en' ? 'en/' : '') + path.replace(/^\//, ''));
/** Cesta stránky bez base a bez jazyka: /en/stazeni/ → stazeni/ (pro přepínač jazyka a hreflang). */
export const pagePath = (u: URL) => u.pathname.slice(url().length).replace(/^en(\/|$)/, '');

/** Kam vedou tlačítka „Stáhnout“: na stránku Stažení, kde stahování začne samo (?stahnout), a s návodem, co dál. */
export const downloadHref = (lang: Lang) => lurl(lang, hasDownload ? 'stazeni/?stahnout#windows' : 'stazeni/#windows');
/** Text tlačítka: dokud není odkaz, neslibuje stažení. */
export const downloadLabel = (lang: Lang) => lang === 'en'
  ? (hasDownload ? 'Download for Windows' : 'How to get ClipFarm')
  : (hasDownload ? 'Stáhnout pro Windows' : 'Jak získat ClipFarm');

export const contactUrl = CONTACT_URL;

/** Údaje o instalačce z nejnovějšího vydání (scripts/fetch-release.mjs při buildu); null = nejsou. */
const releaseInfo = import.meta.glob<{ version: string; size: number; sha256: string | null }>('../../content/latest-release.json', { eager: true, import: 'default' });
export const latestSetup = Object.values(releaseInfo)[0] ?? null;

/** Verze z changelogu; chybějící data doplní content/release-dates.json (z git historie aplikace, npm run sync-changelog). */
const dates: Record<string, string> = releaseDates;
export const releases = parseChangelog(changelogMd).map((r) => ({ ...r, date: r.date ?? dates[r.version] ?? null }));
export const latest = releases[0];

export const NAV = [
  { path: '', cs: 'Úvod', en: 'Home' },
  { path: 'jak-to-funguje/', cs: 'Jak to funguje', en: 'How it works' },
  { path: 'novinky/', cs: 'Novinky', en: 'Changelog' },
  { path: 'napoveda/', cs: 'Nápověda', en: 'Help' },
  { path: 'stazeni/', cs: 'Stažení', en: 'Download' },
];
