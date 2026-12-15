import Link from "next/link";

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/graphique.nitt/", // TODO: replace with your real handle
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Behance",
    href: "https://www.behance.net/graphiqnittri", // TODO: replace with your real handle
    icon: <span className="text-[15px] font-extrabold leading-none">B&#275;</span>,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/graphiquenitt/", // TODO: replace with your real handle
    icon: <span className="text-[15px] font-extrabold leading-none">in</span>,
  },
];

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/#collection" },
  { label: "Cart", href: "/cart" },
];

export default function Footer() {
  return (
    <footer
      id="site-footer"
      className="relative border-t border-cyan-accent/25 bg-space-card/60 px-6 pb-10 pt-16 sm:px-10 lg:px-[110px]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-accent/60 to-transparent" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 sm:grid-cols-3">
        <div>
          <p className="text-[22px] font-extrabold tracking-[3px] text-cyan-accent">
            GRAPHIQUE MERCH
          </p>
          <div className="mt-5 flex gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-accent/40 text-white/80 transition-all duration-200 hover:border-cyan-accent hover:text-cyan-accent hover:shadow-[0_0_16px_rgba(57,255,136,0.6)]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[15px] font-bold tracking-[1.5px] text-white">
            QUICK LINKS
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[14px] text-white/70 transition-colors hover:text-cyan-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[15px] font-bold tracking-[1.5px] text-white">
            CONTACT
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-[14px] text-white/70">
            <li>
              <a href="mailto:core@graphique.club" className="transition-colors hover:text-cyan-accent">
                core@graphique.club
              </a>
            </li>
            <li>
              <a href="tel:+917010748993" className="transition-colors hover:text-cyan-accent">
                +91 70107 48993
              </a>
            </li>
            <li>
              <a href="tel:+916380755032" className="transition-colors hover:text-cyan-accent">
                +91 63807 55032
              </a>
            </li>
            <li>Trichy, India</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
