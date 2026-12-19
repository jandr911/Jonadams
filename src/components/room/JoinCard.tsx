import { fill, type SiteCopy } from "@/content/copy";
import { getContent } from "@/lib/content";
import { mailHref, phoneDigits, smsHref, telHref, webHref, whatsappHref } from "./contact";
import CopyValue from "./CopyValue";
import JoinDialog from "./JoinDialog";
import SiteCredit from "./SiteCredit";
import SocialGlyph, { socialKind } from "./SocialGlyph";

interface ContactLink {
  label: string;
  href: string;
}

interface ContactRow {
  label: string;
  value: string;
  display: string;
  join: ContactLink;
  external: boolean;
  other?: ContactLink;
}

function formatPhone(digits: string) {
  const groups: string[] = [];
  let rest = digits;
  for (const size of [4, 3, 3]) {
    if (rest.length <= size) break;
    groups.unshift(rest.slice(-size));
    rest = rest.slice(0, -size);
  }
  return `+${[rest, ...groups].join(" ")}`;
}

function contactRows({ JOIN, SITE }: SiteCopy): ContactRow[] {
  const rows: ContactRow[] = [];
  const message = fill(JOIN.message, { name: SITE.name });
  const digits = phoneDigits(SITE.whatsapp);
  if (digits) {
    rows.push({
      label: JOIN.whatsapp.label,
      value: `+${digits}`,
      display: formatPhone(digits),
      join: { label: JOIN.whatsapp.action, href: whatsappHref(digits, message) },
      external: true,
    });
  }
  const phone = phoneDigits(SITE.phone);
  if (phone) {
    rows.push({
      label: JOIN.phone.label,
      value: `+${phone}`,
      display: formatPhone(phone),
      join: { label: JOIN.phone.join, href: smsHref(SITE.phone, message) },
      external: false,
      other: { label: JOIN.phone.action, href: telHref(SITE.phone) },
    });
  }
  if (SITE.submitEmail) {
    rows.push({
      label: JOIN.email.label,
      value: SITE.submitEmail,
      display: SITE.submitEmail,
      join: { label: JOIN.email.join, href: mailHref(SITE.submitEmail, fill(JOIN.subject, { name: SITE.name }), message) },
      external: false,
    });
  }
  return rows;
}

export default async function JoinCard() {
  const { copy, links: allLinks } = await getContent();
  const links = allLinks
    .filter((l) => l.href)
    .map((l) => {
      const href = webHref(l.href);
      return { label: l.label, href, kind: socialKind(href) };
    })
    .sort((a, b) => Number(b.kind === "instagram") - Number(a.kind === "instagram"));
  const { CONTACT, JOIN, SITE } = copy;
  const rows = contactRows(copy);
  const contacts = [
    { label: CONTACT.booking, email: SITE.bookingEmail },
    { label: CONTACT.press, email: SITE.pressEmail },
  ].filter((c) => c.email);
  return (
    <JoinDialog>
      <h2 id="join-title" className="join-card__title">
        {JOIN.title}
      </h2>
      <p className="join-card__note">{JOIN.tapNote}</p>
      {rows.length ? (
        <ul className="join-card__contacts">
          {rows.map((row) => (
            <li key={row.label} className="join-contact">
              <span className="join-contact__label">{row.label}</span>
              <a className="join-contact__join" href={row.join.href} target={row.external ? "_blank" : undefined} rel={row.external ? "noreferrer" : undefined}>
                {row.join.label}
              </a>
              <CopyValue value={row.value} display={row.display} />
              {row.other && (
                <a className="join-contact__action" href={row.other.href}>
                  {row.other.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <span className="join-card__soon">{JOIN.soon}</span>
      )}
      {links.length > 0 && (
        <nav className="join-card__follow" aria-label={fill(CONTACT.follow, { artist: SITE.artist })}>
          <span className="join-card__follow-label">{fill(CONTACT.follow, { artist: SITE.artist })}</span>
          <span className="join-card__follow-links">
            {links.map((l) => (
              <a key={l.label} className="join-card__follow-link" href={l.href} target="_blank" rel="noreferrer">
                <SocialGlyph kind={l.kind} className="join-card__follow-glyph" />
                {l.label}
              </a>
            ))}
          </span>
        </nav>
      )}
      {contacts.length > 0 && (
        <nav className="join-card__links" aria-label={CONTACT.elsewhere}>
          {contacts.map((c) => (
            <a key={c.label} href={`mailto:${c.email}`}>
              {c.label}
            </a>
          ))}
        </nav>
      )}
      <span className="join-card__meta">
        © {SITE.year} {SITE.artist} · {SITE.city}
      </span>
      <SiteCredit copy={copy} className="site-credit--join" />
    </JoinDialog>
  );
}
