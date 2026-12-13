import { fill, type SiteCopy } from "@/content/copy";
import type { LinkRow } from "@/lib/content";
import { webHref } from "./contact";
import SocialGlyph, { socialKind } from "./SocialGlyph";

interface SocialCardProps {
  link: LinkRow;
  index: string;
  copy: SiteCopy;
  className: string;
  mirrorsKey?: boolean;
}

export function SocialCard({ link, index, copy, className, mirrorsKey = false }: SocialCardProps) {
  const mirror = mirrorsKey ? { tabIndex: -1, "aria-hidden": true } : undefined;
  return (
    <a className={`social-card ${className}`} href={webHref(link.href)} target="_blank" rel="noreferrer" {...mirror}>
      <span className="social-card__index">{index}</span>
      <SocialGlyph kind={socialKind(webHref(link.href))} className="social-card__glyph" />
      <span className="social-card__name">{link.label}</span>
      {link.handle && <span className="social-card__handle">{link.handle}</span>}
      {link.note && <span className="social-card__note">{link.note}</span>}
      <span className="social-card__follow">{fill(copy.SOCIALS.follow, { name: link.label })}</span>
    </a>
  );
}

export function SocialsSoon({ copy, className }: { copy: SiteCopy; className: string }) {
  const { SOCIALS } = copy;
  return (
    <div className={`merch-soon ${className}`}>
      <div className="merch-soon__rack" aria-hidden>
        <SocialGlyph kind="link" />
      </div>
      <h2 className="merch-soon__title">{SOCIALS.soon}</h2>
      <p className="merch-soon__note">{SOCIALS.soonNote}</p>
      <a href="#join" className="merch-order__link">
        {SOCIALS.join}
      </a>
    </div>
  );
}
