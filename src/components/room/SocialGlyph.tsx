export type SocialKind =
  | "instagram"
  | "youtube"
  | "spotify"
  | "tiktok"
  | "x"
  | "facebook"
  | "apple"
  | "soundcloud"
  | "bandcamp"
  | "threads"
  | "linkedin"
  | "email"
  | "whatsapp"
  | "website"
  | "link";

const HOSTS: [RegExp, SocialKind][] = [
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)spotify\.com$/, "spotify"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(^|\.)(x\.com|twitter\.com)$/, "x"],
  [/(^|\.)(facebook\.com|fb\.com)$/, "facebook"],
  [/^music\.apple\.com$/, "apple"],
  [/(^|\.)soundcloud\.com$/, "soundcloud"],
  [/(^|\.)bandcamp\.com$/, "bandcamp"],
  [/(^|\.)threads\.(net|com)$/, "threads"],
  [/(^|\.)linkedin\.com$/, "linkedin"],
  [/(^|\.)(wa\.me|whatsapp\.com)$/, "whatsapp"],
];

export function socialKind(href: string): SocialKind {
  if (href.startsWith("mailto:")) return "email";
  if (!URL.canParse(href)) return "link";
  const host = new URL(href).hostname.replace(/^www\./, "");
  return HOSTS.find(([pattern]) => pattern.test(host))?.[1] ?? "link";
}

const STROKE = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Marks({ kind }: { kind: SocialKind }) {
  switch (kind) {
    case "instagram":
      return (
        <>
          <rect x="10" y="10" width="28" height="28" rx="8" {...STROKE} />
          <circle cx="24" cy="24" r="6.5" {...STROKE} />
          <circle cx="32.5" cy="15.5" r="1.4" fill="currentColor" />
        </>
      );
    case "youtube":
      return (
        <>
          <rect x="7" y="13" width="34" height="22" rx="7" {...STROKE} />
          <path d="M21 19 L30 24 L21 29 Z" {...STROKE} fill="currentColor" />
        </>
      );
    case "spotify":
      return (
        <>
          <circle cx="24" cy="24" r="15" {...STROKE} />
          <path d="M15 19.5 Q24 16.5 33 20.5 M16.5 24.6 Q24 22.4 31 25.6 M18 29.4 Q24 27.9 29 30.2" {...STROKE} />
        </>
      );
    case "tiktok":
      return <path d="M27 9 V29.5 a6 6 0 1 1 -6 -6 M27 9 Q28.5 16.5 35.5 17.5" {...STROKE} />;
    case "x":
      return <path d="M11 11 H19 L37 37 H29 Z M36 11 L26.5 22 M21.5 26.5 L12 37" {...STROKE} />;
    case "facebook":
      return (
        <>
          <circle cx="24" cy="24" r="15" {...STROKE} />
          <path d="M27 39 V23 a5 5 0 0 1 5 -5 H33 M21.5 27 H32" {...STROKE} />
        </>
      );
    case "apple":
      return (
        <>
          <path d="M19 33 V14.5 L33 11 V30" {...STROKE} />
          <circle cx="15.5" cy="33" r="3.5" {...STROKE} />
          <circle cx="29.5" cy="30" r="3.5" {...STROKE} />
        </>
      );
    case "soundcloud":
      return <path d="M19 33 H35 a6 6 0 0 0 0.6 -12 A9 9 0 0 0 19 18.5 Z M8 27 V33 M11.5 23.5 V33 M15 21 V33" {...STROKE} />;
    case "bandcamp":
      return <path d="M7 33 L17.5 15 H41 L30.5 33 Z" {...STROKE} />;
    case "threads":
      return (
        <path
          d="M31.5 18.5 C29.5 13.5 25.5 11.5 21 12 C14 12.8 11 18.5 11 24 C11 31 15.5 36 23.5 36 C30 36 35 32 35 26.5 C35 22 31.5 19.5 26.5 19.5 C22 19.5 19.5 22 19.5 24.8 C19.5 27.5 21.8 29 24.3 29 C28.5 29 30.5 25.5 30.5 19"
          {...STROKE}
        />
      );
    case "linkedin":
      return (
        <>
          <rect x="9" y="9" width="30" height="30" rx="5" {...STROKE} />
          <path d="M17 22 V32 M23 32 V22 M23 26.5 a4 4 0 0 1 8 0 V32" {...STROKE} />
          <circle cx="17" cy="17" r="1.4" fill="currentColor" />
        </>
      );
    case "email":
      return (
        <>
          <rect x="8" y="13" width="32" height="22" rx="3" {...STROKE} />
          <path d="M9.5 15 L24 26 L38.5 15" {...STROKE} />
        </>
      );
    case "whatsapp":
      return (
        <>
          <path d="M12 37 L14.2 30.4 A13 13 0 1 1 18.6 34.8 Z" {...STROKE} />
          <path d="M19.5 18.5 C19.5 24.5 23.5 28.5 29.5 28.5 L31 26 L27.8 24.4 L26.3 25.9 C24.4 25 23 23.6 22.1 21.7 L23.6 20.2 L22 17 Z" {...STROKE} />
        </>
      );
    case "website":
      return (
        <>
          <circle cx="24" cy="24" r="15" {...STROKE} />
          <ellipse cx="24" cy="24" rx="6.5" ry="15" {...STROKE} />
          <path d="M10.5 18.5 H37.5 M10.5 29.5 H37.5" {...STROKE} />
        </>
      );
    case "link":
      return <path d="M21 27 L27 21 M19.5 22.5 L15.5 26.5 a5.3 5.3 0 0 0 7.5 7.5 L27 30 M28.5 25.5 L32.5 21.5 a5.3 5.3 0 0 0 -7.5 -7.5 L21 18" {...STROKE} />;
  }
}

export default function SocialGlyph({ kind, className }: { kind: SocialKind; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden focusable="false">
      <Marks kind={kind} />
    </svg>
  );
}
