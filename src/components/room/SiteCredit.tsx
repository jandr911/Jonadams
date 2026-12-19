import { fill, type SiteCopy } from "@/content/copy";
import { mailHref, phoneDigits, webHref, whatsappHref } from "./contact";
import SocialGlyph, { type SocialKind } from "./SocialGlyph";

interface CreditLink {
  kind: SocialKind;
  label: string;
  href: string;
  external: boolean;
}

export function creditLinks({ CREDIT, SITE }: SiteCopy): CreditLink[] {
  const links: CreditLink[] = [];
  if (CREDIT.instagram) links.push({ kind: "instagram", label: CREDIT.instagramLabel, href: webHref(CREDIT.instagram), external: true });
  if (CREDIT.email) links.push({ kind: "email", label: CREDIT.emailLabel, href: mailHref(CREDIT.email, fill(CREDIT.subject, { name: SITE.name })), external: false });
  const digits = phoneDigits(CREDIT.whatsapp);
  if (digits) links.push({ kind: "whatsapp", label: CREDIT.whatsappLabel, href: whatsappHref(digits, fill(CREDIT.message, { name: SITE.name })), external: true });
  if (CREDIT.website) links.push({ kind: "website", label: CREDIT.websiteLabel, href: webHref(CREDIT.website), external: true });
  return links;
}

export default function SiteCredit({ copy, className = "" }: { copy: SiteCopy; className?: string }) {
  const links = creditLinks(copy);
  if (!links.length) return null;
  const { CREDIT, SITE } = copy;
  const owner = fill(CREDIT.owner, { artist: SITE.artist });
  return (
    <aside className={`site-credit ${className}`} aria-label={CREDIT.label}>
      <span className="site-credit__by">
        {CREDIT.label}
        {owner && <span className="site-credit__name"> {owner}</span>}
      </span>
      {CREDIT.name && (
        <span className="site-credit__by">
          {CREDIT.composed}
          <span className="site-credit__name"> {CREDIT.name}</span>
        </span>
      )}
      <span className="site-credit__links">
        {links.map((l) => (
          <a key={l.kind} className="site-credit__link" href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noreferrer" : undefined}>
            <SocialGlyph kind={l.kind} className="site-credit__glyph" />
            {l.label}
          </a>
        ))}
      </span>
    </aside>
  );
}

interface CreditCardProps {
  copy: SiteCopy;
  index?: string;
  className: string;
  mirrorsKey?: boolean;
}

export function CreditCard({ copy, index, className, mirrorsKey = false }: CreditCardProps) {
  const links = creditLinks(copy);
  const [first] = links;
  if (!first) return null;
  const { CREDIT, SITE } = copy;
  const owner = fill(CREDIT.owner, { artist: SITE.artist });
  return (
    <div className={`social-card credit-card ${className}`} aria-hidden={mirrorsKey || undefined}>
      {index && <span className="social-card__index">{index}</span>}
      <SocialGlyph kind={first.kind} className="social-card__glyph" />
      <span className="credit-card__by">
        {CREDIT.label}
        {owner && <span className="credit-card__who"> {owner}</span>}
      </span>
      {CREDIT.name && (
        <span className="credit-card__by credit-card__by--composed">
          {CREDIT.composed}
          <span className="credit-card__who"> {CREDIT.name}</span>
        </span>
      )}
      <span className="credit-card__links">
        {links.map((l) => {
          const body = (
            <>
              <SocialGlyph kind={l.kind} className="site-credit__glyph" />
              {l.label}
            </>
          );
          return mirrorsKey ? (
            <span key={l.kind} className="site-credit__link">
              {body}
            </span>
          ) : (
            <a key={l.kind} className="site-credit__link" href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noreferrer" : undefined}>
              {body}
            </a>
          );
        })}
      </span>
    </div>
  );
}
