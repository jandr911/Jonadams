import type { LinkRow } from "@/lib/content";
import { getContent } from "@/lib/content";
import { indexLabel } from "../city/layout";
import { webHref } from "./contact";
import PagedConsole, { type WallPage } from "./PagedConsole";
import type { ConsoleKey } from "./RoomConsole";
import SiteCredit, { CreditCard, creditLinks } from "./SiteCredit";
import { SocialCard, SocialsSoon } from "./SocialCard";
import SocialGlyph, { socialKind } from "./SocialGlyph";

type Point = [number, number];

interface Strand {
  from: Point;
  ctrl: Point;
  to: Point;
  count: number;
}

const STRANDS: Strand[] = [
  { from: [-20, 30], ctrl: [800, 130], to: [1620, 30], count: 24 },
  { from: [-20, 70], ctrl: [700, 190], to: [1620, 84], count: 22 },
];

function bulbs({ from, ctrl, to, count }: Strand): Point[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const u = 1 - t;
    return [u * u * from[0] + 2 * u * t * ctrl[0] + t * t * to[0], u * u * from[1] + 2 * u * t * ctrl[1] + t * t * to[1]];
  });
}

const LIGHTS = STRANDS.map((s) => ({ wire: `M${s.from.join(" ")} Q${s.ctrl.join(" ")} ${s.to.join(" ")}`, bulbs: bulbs(s) }));

const TORN = [
  { x: 108, y: 132, w: 210, h: 120, r: -4, tone: "var(--pink)" },
  { x: 760, y: 124, w: 240, h: 96, r: 3, tone: "var(--cyan)" },
  { x: 96, y: 560, w: 150, h: 150, r: 2, tone: "var(--amber)" },
  { x: 850, y: 590, w: 170, h: 110, r: -3, tone: "var(--violet)" },
];

const GRATE = [1196, 1212, 1228, 1244, 1260, 1276];

export function SocialsBackdrop() {
  return (
    <svg className="stage__art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden focusable="false">
      <defs>
        <linearGradient id="sc-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--ink)" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="var(--ink)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="sc-floor" gradientUnits="userSpaceOnUse" x1="0" y1="740" x2="0" y2="1000">
          <stop offset="0" stopColor="var(--room-asphalt)" />
          <stop offset="1" stopColor="var(--room-floor)" />
        </linearGradient>
        <linearGradient id="sc-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--room-metal-2)" />
          <stop offset="1" stopColor="var(--room-metal)" />
        </linearGradient>
        <radialGradient id="sc-case" cx="0.5" cy="1" r="0.9">
          <stop offset="0" stopColor="var(--pink)" stopOpacity="0.14" />
          <stop offset="1" stopColor="var(--pink)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sc-vignette" cx="0.5" cy="0.45" r="0.72">
          <stop offset="0.5" stopColor="var(--ink)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--ink)" stopOpacity="0.8" />
        </radialGradient>
        <pattern id="sc-brick" width="56" height="28" patternUnits="userSpaceOnUse">
          <rect width="56" height="28" fill="var(--room-brick)" />
          <rect x="1" y="1" width="26" height="12" fill="var(--room-brick-2)" />
          <rect x="29" y="1" width="26" height="12" fill="var(--room-brick-2)" />
          <rect x="-13" y="15" width="26" height="12" fill="var(--room-brick-2)" />
          <rect x="15" y="15" width="26" height="12" fill="var(--room-brick-2)" />
          <rect x="43" y="15" width="26" height="12" fill="var(--room-brick-2)" />
        </pattern>
        <clipPath id="sc-mural">
          <rect x="1040" y="160" width="480" height="570" />
        </clipPath>
        <filter id="sc-blur-s" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="sc-blur-l" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
      </defs>

      <rect width="1600" height="1000" fill="url(#sc-brick)" />
      <rect width="1600" height="1000" fill="url(#sc-shade)" />

      {TORN.map((t) => (
        <g key={`${t.x}-${t.y}`} transform={`rotate(${t.r} ${t.x + t.w / 2} ${t.y + t.h / 2})`}>
          <rect x={t.x} y={t.y} width={t.w} height={t.h} fill="var(--paper)" opacity="0.12" />
          <rect x={t.x + 10} y={t.y + 10} width={t.w - 20} height={t.h * 0.45} fill={t.tone} opacity="0.16" />
          <line x1={t.x + 12} y1={t.y + t.h - 18} x2={t.x + t.w * 0.6} y2={t.y + t.h - 18} stroke="var(--paper)" strokeOpacity="0.2" strokeWidth="3" />
        </g>
      ))}

      <rect x="120" y="140" width="880" height="560" fill="var(--pink)" opacity="0.05" filter="url(#sc-blur-l)" />
      <rect x="128" y="150" width="864" height="540" rx="4" fill="url(#sc-metal)" stroke="var(--room-metal-2)" strokeWidth="2" />
      <rect x="136" y="158" width="848" height="524" fill="none" stroke="var(--gold)" strokeOpacity="0.45" />
      <rect x="144" y="166" width="832" height="508" fill="var(--room-screen)" />
      <rect x="144" y="166" width="832" height="508" fill="url(#sc-case)" />

      <rect x="1030" y="150" width="500" height="590" rx="4" fill="url(#sc-metal)" />
      <g clipPath="url(#sc-mural)">
        <rect x="1040" y="160" width="480" height="570" fill="var(--room-wall)" />
        <circle cx="1440" cy="250" r="170" fill="var(--pink)" opacity="0.22" />
        <rect x="1040" y="420" width="480" height="38" fill="var(--cyan)" opacity="0.14" />
        <rect x="1040" y="474" width="480" height="18" fill="var(--cyan)" opacity="0.1" />
        <path d="M1040 730 L1230 520 L1330 620 L1420 540 L1520 650 V730 Z" fill="var(--amber)" opacity="0.14" />
      </g>
      <rect x="1040" y="160" width="480" height="570" fill="var(--ink)" opacity="0.42" />
      <rect x="1040" y="160" width="480" height="570" fill="none" stroke="var(--gold)" strokeOpacity="0.3" />
      <text x="1280" y="262" textAnchor="middle" fill="var(--pink)" fillOpacity="0.7" fontFamily="var(--font-serif), serif" fontSize="58" fontWeight="600" letterSpacing="10">
        THE BELT
      </text>
      <line x1="1110" y1="284" x2="1450" y2="284" stroke="var(--pink)" strokeOpacity="0.4" strokeWidth="2" />

      {LIGHTS.map((light) => (
        <g key={light.wire}>
          <path d={light.wire} fill="none" stroke="var(--room-cable)" strokeWidth="2" />
          <g filter="url(#sc-blur-s)" opacity="0.55">
            {light.bulbs.map(([x, y]) => (
              <circle key={x} cx={x} cy={y + 6} r="9" fill="var(--room-lamp)" />
            ))}
          </g>
          {light.bulbs.map(([x, y]) => (
            <g key={x}>
              <line x1={x} y1={y - 2} x2={x} y2={y + 2} stroke="var(--room-cable)" strokeWidth="2" />
              <circle cx={x} cy={y + 6} r="4" fill="var(--room-lamp)" />
            </g>
          ))}
        </g>
      ))}

      <rect x="0" y="740" width="1600" height="260" fill="url(#sc-floor)" />
      <line x1="0" y1="740" x2="1600" y2="740" stroke="var(--paper)" strokeOpacity="0.08" strokeWidth="2" />
      <ellipse cx="560" cy="860" rx="380" ry="40" fill="var(--pink)" opacity="0.07" filter="url(#sc-blur-l)" />
      <ellipse cx="1280" cy="900" rx="260" ry="26" fill="var(--room-lamp)" opacity="0.06" filter="url(#sc-blur-l)" />
      <g stroke="var(--paper)" strokeOpacity="0.12" strokeWidth="2">
        <rect x="1180" y="842" width="120" height="44" rx="3" fill="var(--room-cable)" />
        {GRATE.map((x) => (
          <line key={x} x1={x} y1="848" x2={x} y2="880" />
        ))}
      </g>

      <rect width="1600" height="1000" fill="url(#sc-vignette)" />
    </svg>
  );
}

interface WallEntry {
  key: ConsoleKey;
  screen: React.ReactNode;
}

export default async function SocialsScene({ links }: { links: LinkRow[] }) {
  const { copy } = await getContent();
  const { ROOMS, CREDIT } = copy;
  const PAGE = ROOMS.socials.frames;
  const entries: WallEntry[] = links.map((l, i) => ({
    key: {
      id: l.id,
      index: indexLabel(i),
      label: l.label,
      href: webHref(l.href),
      external: true,
      glyph: <SocialGlyph kind={socialKind(webHref(l.href))} className="stage__key-glyph" />,
    },
    screen: <SocialCard key={l.id} link={l} index={indexLabel(i)} copy={copy} className="social-card--screen" mirrorsKey />,
  }));
  const [creditFirst] = creditLinks(copy);
  if (creditFirst && entries.length > 0) {
    const index = indexLabel(entries.length);
    entries.push({
      key: {
        id: "credit",
        index,
        label: CREDIT.name || CREDIT.label,
        href: creditFirst.href,
        external: creditFirst.external,
        glyph: <SocialGlyph kind={creditFirst.kind} className="stage__key-glyph" />,
      },
      screen: <CreditCard key="credit" copy={copy} index={index} className="social-card--screen" mirrorsKey />,
    });
  }
  const pages: WallPage[] = Array.from({ length: Math.ceil(entries.length / PAGE) }, (_, p) => {
    const items = entries.slice(p * PAGE, (p + 1) * PAGE);
    return { keys: items.map((e) => e.key), screens: items.map((e) => e.screen) };
  });
  return (
    <>
      <SocialsBackdrop />
      {pages.length > 0 ? (
        <PagedConsole pages={pages} label={ROOMS.socials.console} more={ROOMS.socials.more} moreLabel={ROOMS.socials.moreLabel} />
      ) : (
        <div className="stage__screen">
          <SocialsSoon copy={copy} className="merch-soon--screen" />
        </div>
      )}
      <SiteCredit copy={copy} className="site-credit--stage" />
    </>
  );
}
