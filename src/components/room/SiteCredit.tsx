import { fill, type SiteCopy } from "@/content/copy";
import { mailHref, phoneDigits, webHref, whatsappHref } from "./contact";
import SocialGlyph, { type SocialKind } from "./SocialGlyph";

interface CreditLink {
  kind: SocialKind;
  label: string;
  href: string;
  external: boolean;
}

function creditLinks({ CREDIT, SITE }: SiteCopy): CreditLink[] {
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
  const { CREDIT } = copy;
  return (
    <aside className={`site-credit ${className}`} aria-label={CREDIT.label}>
      <span className="site-credit__by">
        {CREDIT.label}
        {CREDIT.name && <span className="site-credit__name"> {CREDIT.name}</span>}
      </span>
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
