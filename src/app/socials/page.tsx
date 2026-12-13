import type { Metadata } from "next";
import Room, { roomLinks, roomMetadata } from "@/components/Room";
import { indexLabel, placeById } from "@/components/city/layout";
import { CreditCard, creditLinks } from "@/components/room/SiteCredit";
import { SocialCard, SocialsSoon } from "@/components/room/SocialCard";
import SocialsScene from "@/components/room/SocialsScene";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { copy } = await getContent();
  return roomMetadata(copy, "socials", copy.ROOMS.socials.description);
}

export default async function SocialsPage() {
  const { copy, links: allLinks } = await getContent();
  const links = allLinks.filter((l) => l.href);
  const credit = creditLinks(copy).length > 0 && (
    <li>
      <CreditCard copy={copy} className="social-card--phone" />
    </li>
  );
  const phone = (
    <>
      {links.length === 0 && <SocialsSoon copy={copy} className="merch-soon--phone" />}
      {(links.length > 0 || credit) && (
        <ul className="stage__list">
          {links.map((l, i) => (
            <li key={l.id}>
              <SocialCard link={l} index={indexLabel(i)} copy={copy} className="social-card--phone" />
            </li>
          ))}
          {credit}
        </ul>
      )}
    </>
  );
  return (
    <Room
      district="socials"
      scene={{
        art: <SocialsScene links={links} />,
        phone,
        plaques: copy.SOCIALS_DESK,
        links: roomLinks(["club", "listen", "watch", "creatives", "merch", "blog"]),
        sign: { eyebrow: copy.SOCIALS.eyebrow, title: placeById("socials").label },
      }}
    />
  );
}
