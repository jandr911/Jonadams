export const SITE = {
  name: "Adams UniverseCity",
  surname: "Adams",
  cityName: "UniverseCity",
  artist: "Jonathan Adams",
  nickname: "Jonn",
  city: "Detroit, Michigan",
  year: 2026,
  submitEmail: "Jonathanadams@jonnadams-music-llc.com",
  phone: "+1 888-404-4019",
  whatsapp: "",
  bookingEmail: "",
  pressEmail: "",
  joinHref: "/club#join",
  navLocked: false,
};

export const MUSIC = {
  src: "/audio/tied.mp3",
  title: "",
};

export const TAGLINE: string = "Music · Art · The Creatives";

export const IN_DEVELOPMENT = false;

export const SITE_URL = "https://jonnadams.com";

export const GEO = { lat: 42.33, lon: -83.05 };

export const COORDINATES = `${GEO.lat}° N, ${-GEO.lon}° W`;

export const EQ_BARS = [0.55, 0.9, 0.7, 1, 0.6];

export const CITY_HUD = {
  districtsHint: "{count} districts · Hover to preview · Click to fly in",
  lockedHint: "{count} districts · Opening soon",
  readout: "All districts online · Sky lanes active",
  geo: "Downtown Detroit · {coordinates}",
  mouseHint: "Drag to orbit · Scroll to zoom · Shift‑drag or arrows to move · Q/E up and down",
  touchHint: "One finger to look · Two fingers to move · Pinch to zoom",
  padCue: "Press & hold to move",
  playMusic: "Play music",
  stopMusic: "Stop music",
  localTime: "Local time",
  preview: "Preview",
  changeTime: "{mode} {phase}, change time of day",
  phases: { sunrise: "SUNRISE", day: "DAYTIME", dusk: "DUSK", night: "NIGHT" },
  districtsNav: "City districts",
  padLabel: "Camera controls",
  padHold: "{title}, press and hold",
  pad: {
    forward: "Move forward (W / ↑)",
    left: "Move left (A / ←)",
    home: "Reset view (R)",
    right: "Move right (D / →)",
    back: "Move back (S / ↓)",
    up: "Move up (E / PageUp)",
    down: "Move down (Q / PageDown)",
    in: "Zoom in (+)",
    out: "Zoom out (−)",
  },
};

export const LOADER = {
  stages: {
    skyline: "Lighting the skyline",
    neon: "Warming up the neon",
    doors: "Opening the doors",
  },
  welcome: "Welcome to the city",
  welcomeBack: "Welcome back",
  enter: "Enter the city",
  established: "Est. {year} · {city}",
  nowEntering: "Now entering",
  presents: "{artist} presents",
  caps: "A city built on music · Downtown Detroit",
};

export const JOIN = {
  title: "Join the list",
  tapNote: "Tap one, hit send, and you're on the list. First word on every drop.",
  soon: "List opens soon",
  plaque: "First word on every drop",
  close: "Close",
  subject: "Add me to the {name} list",
  message: "Hi Jonathan, add me to the {name} list.",
  whatsapp: { label: "WhatsApp", action: "Message on WhatsApp" },
  phone: { label: "Text", action: "Call instead", join: "Text to join" },
  email: { label: "Email", join: "Email to join" },
  copy: "Copy",
  copied: "Copied",
  copyBlocked: "Copy blocked, text selected",
};

export const HEADER = {
  nav: "Primary",
  home: "{name}, home",
  join: "Join the list",
  joinShort: "Join",
  back: "Back to the city",
  backShort: "Back",
  openMenu: "Open menu",
  closeMenu: "Close menu",
};

export const CONTACT = {
  booking: "Booking",
  press: "Press",
  elsewhere: "Elsewhere",
  follow: "Follow {artist}",
};

export const DISTRICT_EYEBROW: string = "District {index}";

export const CITY_FALLBACK: string = "This browser can't draw the 3D city. The districts below still take you everywhere.";

export const ALTER_EGO = {
  name: "",
  note: "Jonathan Adams' alter ego",
};

export const ALTER_EGO_ART = { standing: "/alter-ego/standing.png", smoke: "/alter-ego/smoke.png", walking: "/alter-ego/walking.png" };

export const DESCRIPTION: string = "Step into the world of Jonathan Adams. Music, art, and the creatives of Detroit.";

export const SEARCH = {
  home: "{artist}, Detroit musician and artist",
  role: "Musician and visual artist",
  rooms: {
    club: "Club Adams, the world of {artist}",
    listen: "Listen to {artist}",
    watch: "Watch {artist}: official videos",
    creatives: "The Creatives, picked by {artist}",
    merch: "{artist} merch from Detroit",
    blog: "{artist} blog",
    socials: "Follow {artist}",
  },
  llms: {
    about: "The official site of {artist}, known as {nickname}, a musician and visual artist from {city}.",
    rooms: "Rooms",
  },
};

export const SHARE_IMAGE = {
  alt: "{name}, the world of {artist} in downtown Detroit",
  type: "image/png",
  width: 1200,
  height: 630,
};

export const ROOMS = {
  club: {
    description: "Inside Club Adams, the front door to Jonathan Adams' Detroit: music, visuals and the city's creatives.",
  },
  listen: {
    description: "Listen to Jonathan Adams: singles, the latest release and live sessions, plus official videos and behind the scenes.",
    pending: "Arriving soon",
    play: "Play {title}",
    openYoutube: "Open on YouTube",
    console: "Tracks on the desk",
    more: "More · {page}/{pages}",
    moreLabel: "Show more tracks, page {next} of {pages}",
  },
  watch: {
    description: "Watch Jonathan Adams: official videos and behind the scenes, screened in Michigan Central Station.",
    pending: "Arriving soon",
    console: "Reels in the hall",
    more: "More · {page}/{pages}",
    moreLabel: "Show more reels, page {next} of {pages}",
  },
  creatives: {
    description: "The Creatives: a curated wall of Detroit artists, builders and makers, picked by Jonathan Adams.",
    console: "Frames on the wall",
    open: "Your name here",
    openCraft: "Open",
    viewProfile: "View profile",
    frames: 6,
    more: "More · {page}/{pages}",
    moreLabel: "Show more creatives, page {next} of {pages}",
  },
  merch: {
    description: "Jonathan Adams merch: tees, hoodies and joggers from Detroit. Pick a size and order straight from the artist.",
    console: "Pieces on the rack",
    frames: 6,
    more: "More · {page}/{pages}",
    moreLabel: "Show more pieces, page {next} of {pages}",
  },
  blog: {
    description: "Jonathan Adams' blog: notes, photos and videos from the studio and the streets of Detroit.",
    console: "Posts on the board",
    frames: 6,
    more: "More · {page}/{pages}",
    moreLabel: "Show more posts, page {next} of {pages}",
  },
  socials: {
    description: "Follow Jonathan Adams: every account he posts on, pasted up in The Belt, downtown Detroit's mural alley.",
    console: "Posters on the wall",
    frames: 6,
    more: "More · {page}/{pages}",
    moreLabel: "Show more accounts, page {next} of {pages}",
  },
};

export const MERCH = {
  eyebrow: "Eastern Market",
  soon: "Dropping soon",
  soonNote: "The first drop lands here. Join the list and hear about it first.",
  join: "Join the list",
  kinds: { tee: "T-shirt", hoodie: "Hoodie", joggers: "Joggers", other: "Merch" },
  sizes: "Sizes",
  oneSize: "One size",
  pickSize: "Pick a size to order",
  soldOut: "Sold out",
  sizeSoldOut: "{size}, sold out",
  whatsapp: "Order on WhatsApp",
  call: "Call to order",
  email: "Order by email",
  orderSoon: "Ordering opens soon",
  subject: "Merch order: {item}",
  message: "Hi Jonathan, I'd like to order the {item} ({kind}), size {size}, {price}. Where do I pay?",
  messageOneSize: "Hi Jonathan, I'd like to order the {item} ({kind}), {price}. Where do I pay?",
  photo: "{item}, {kind}",
};

export const MERCH_DESK = [
  { label: "Listen", note: "Back to the booth", href: "/listen" },
  { label: "Club Adams", note: "Back to the front door", href: "/club" },
];

export const BLOG = {
  eyebrow: "Free Press Building",
  soon: "First post soon",
  soonNote: "Notes, photos and videos from Jonathan land here. Join the list and hear about the first one.",
  join: "Join the list",
  read: "Read the post",
  readBelow: "Read below",
  watchBelow: "Watch the full video below",
  fullVideo: "Full video below",
  cover: "Cover photo for {title}",
  back: { label: "Blog", note: "All posts", href: "/blog" },
};

export const COMMENT_LIMITS = { name: 60, body: 1500 };

export const COMMENTS = {
  title: "Comments",
  count: "{count} comments",
  one: "1 comment",
  empty: "No comments yet. Start the conversation.",
  name: "Your name",
  body: "Your comment",
  submit: "Post comment",
  sending: "Posting…",
  posted: "Thanks, your comment is up.",
  missing: "Please add your name and a comment.",
  tooLong: "Please keep it under {max} characters.",
  nameTooLong: "Please keep your name under {max} characters.",
  tooQuick: "Take a moment, then post it again.",
  noLinks: "Links can't be posted in comments.",
  failed: "That didn't go through. Please try again.",
};

export const BLOG_DESK = [
  { label: "Listen", note: "Back to the booth", href: "/listen" },
  { label: "Club Adams", note: "Back to the front door", href: "/club" },
];

export const SOCIALS = {
  eyebrow: "The Belt",
  soon: "Accounts coming soon",
  soonNote: "Jonathan's accounts get pasted up here. Join the list and hear first.",
  join: "Join the list",
  follow: "Follow on {name}",
};

export const SOCIALS_DESK = [
  { label: "Blog", note: "Notes from Jonathan", href: "/blog" },
  { label: "Club Adams", note: "Back to the front door", href: "/club" },
];

export const CREDIT = {
  label: "Website by",
  owner: "{artist}",
  composed: "Composed by",
  key: "Credits",
  name: "",
  instagram: "",
  email: "",
  whatsapp: "",
  website: "",
  instagramLabel: "Instagram",
  emailLabel: "Email",
  whatsappLabel: "WhatsApp",
  websiteLabel: "Website",
  subject: "About a website like {name}",
  message: "Hi, I found you through {name}.",
};

export const GET_LISTED = {
  ask: "Want on the wall?",
  pitch: "Email or call Jonathan. No uploads, no forms — a short note and a link is enough.",
  pitchEmpty: "No uploads, no forms. When submissions open, a short note and a link will be all it takes.",
  soon: "Submissions open soon",
  whatsapp: "WhatsApp Jonathan",
  call: "Call Jonathan",
  email: "Email Jonathan",
  subject: "Feature me on The Creatives",
  intro: "Hi Jonathan, I'd like to be on The Creatives wall.",
  fields: ["Name", "Craft", "City", "Short bio", "Photo link", "YouTube", "Instagram / website"],
};

export const PROFILE = {
  watch: "Watch on YouTube",
  links: "Elsewhere",
  portrait: "Portrait of {name}",
  back: { label: "The Creatives", note: "Back to the wall", href: "/creatives" },
  description: "{name}, {craft} from {city}, on The Creatives wall at {site}.",
};

export const NOT_FOUND = {
  title: "Page not found",
  eyebrow: "404",
  heading: "Dead end",
  body: "Nothing stands at this address. Head back downtown and pick a room.",
  back: "Back to the city",
};

export const CLUB_WALLS = [
  { district: "listen", label: "The Sound", note: "Music, straight from the booth" },
  { district: "watch", label: "The Screen", note: "Videos and visuals" },
  { district: "creatives", label: "The Wall", note: "Creatives on display" },
];

export const CLUB_DESK = [
  { label: "Lead single", note: "Press play in Listen", href: "/listen" },
  { label: "Get on the wall", note: "Pitch The Creatives", href: "/creatives" },
];

export const LISTEN_DESK = [
  { label: "Watch", note: "Videos in Michigan Central", href: "/watch" },
  { label: "The Creatives", note: "Faces on the wall", href: "/creatives" },
];

export const WATCH_DESK = [
  { label: "Listen", note: "Back to the booth", href: "/listen" },
  { label: "The Creatives", note: "Faces on the wall", href: "/creatives" },
];

export const CREATIVES_DESK = [
  { label: "Watch", note: "Videos in Michigan Central", href: "/watch" },
  { label: "Club Adams", note: "Back to the front door", href: "/club" },
];

export const ROOM_NAV = {
  console: "Walls of the club",
  rooms: "Rooms",
  desk: "Front desk",
};

export interface SiteLink {
  label: string;
  href: string;
}

export type VideoKind = "single" | "release" | "live" | "video";

export const VIDEO_KINDS: VideoKind[] = ["single", "release", "live", "video"];

export interface VideoSlot {
  uid: string;
  id: string;
  title: string;
  kind: VideoKind;
}

export interface Creative {
  id: string;
  slug: string;
  name: string;
  craft: string;
  city: string;
  bio: string;
  photo: string;
  youtube: string;
  links: SiteLink[];
}

export type MerchKind = "tee" | "hoodie" | "joggers" | "other";

export const MERCH_KINDS: MerchKind[] = ["tee", "hoodie", "joggers", "other"];

export const MERCH_SIZES = ["XS", "S", "M", "L", "XL", "2XL", "3XL"];

export interface MerchSize {
  size: string;
  soldOut: boolean;
}

export interface MerchItem {
  id: string;
  name: string;
  kind: MerchKind;
  price: string;
  note: string;
  photo: string;
  sizes: MerchSize[];
}

export type PostBlock =
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  | { kind: "photo"; src: string; caption: string }
  | { kind: "video"; youtube: string; caption: string };

export type PostBlockKind = PostBlock["kind"];

export const POST_BLOCK_KINDS: PostBlockKind[] = ["text", "heading", "photo", "video"];

export interface PostComment {
  id: string;
  postId: string;
  name: string;
  body: string;
  createdAt: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  published: boolean;
  summary: string;
  cover: string;
  blocks: PostBlock[];
}
