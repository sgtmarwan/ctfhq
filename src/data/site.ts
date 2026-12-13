export interface SocialLink {
  /** Lowercase label shown in the footer and /about links list (e.g. 'github', 'ctftime', 'x'). */
  label: string;
  /** Display handle or path shown in the /about elsewhere table (e.g. 'marwan', 'team/0xdeadbeef'). */
  value: string;
  /** Full URL to the profile. */
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  lang: string;
  /** Lowercase name used in the home hero, subpage meta bar, page titles, and RSS feed. */
  name: string;
  /** Title-case name used in <meta name="author"> and schema.org Person metadata. */
  fullName: string;
  /** Lowercase role shown in the home page meta bar and home <title>. */
  role: string;
  /** Optional title-case role for schema.org Person.jobTitle. Leave empty to omit. */
  jobTitle?: string;
  /** Optional organization or CTF team name for schema.org Person.worksFor. Leave empty to omit. */
  company?: string;
  tagline: string;
  description: string;
  /** Optional contact email; set to '' or omit to hide from footer and /about. */
  email?: string;
  /** Optional GitHub usernames queried at build time (requires GITHUB_TOKEN) for the home commit field. */
  githubUsers: readonly string[];
  /** Show a deterministic sample commit field when githubUsers is empty. Omit or set to false to hide. */
  sampleCommits?: boolean;
  /** Social profiles rendered in the footer, /about elsewhere list, and schema.org sameAs. */
  socials: readonly SocialLink[];
  nav: readonly NavItem[];
}

/** The writeups archive in one line: used as the description of /writeups and the second sentence of the site's. */
const tagline =
  'Binary exploitation writeups, reverse engineering advisories, and low-level.';

export const SITE: SiteConfig = {
  lang: 'en',
  name: 'Marwan HQ',
  fullName: 'Marwan',
  role: 'ctf player · pwn · rev',
  jobTitle: 'Student & CTF Player',
  company: '',
  tagline,
  description: `CTF portfolio of Marwan — binary exploitation (pwn) and reverse engineering (rev). ${tagline}`,
  email: 'marwanhomri@protonmail.com',
  githubUsers: [],
  sampleCommits: true,
  socials: [
    { label: 'HackTheBox', value: 'sgtmarwan', url: 'https://hackthebox.com' },
  ],
  nav: [
    { label: 'about', href: '/about' },
    { label: 'writeups', href: '/writeups' },
    { label: 'trace', href: '/trace' }
  ]
};
