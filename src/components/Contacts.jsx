import { SiGithub, SiMailgun } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/kiptalam1",
    Icon: SiGithub,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/adams-kiptalam",
    Icon: SlSocialLinkedin,
  },
];

export default function Contacts() {
  return (
    <section
      id="contact"
      className="mx-auto grid max-w-6xl gap-8 border-t border-border py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
      aria-labelledby="contact-heading"
    >
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Contact
        </p>
        <h2
          id="contact-heading"
          className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
        >
          Have a project in mind?
        </h2>
        <p className="max-w-sm text-base leading-7 text-text-muted">
          I'm open to software development opportunities, collaborations, and
          conversations about building useful products.
        </p>
      </div>

      <div className="rounded-2xl border border-card-border bg-surface p-6 shadow-sm sm:p-8">
        <p className="text-sm font-medium text-text-muted">
          The best way to reach me
        </p>
        <a
          href="mailto:adamskiptalam0@gmail.com"
          className="mt-2 inline-flex flex-wrap items-center gap-2 text-lg font-semibold tracking-tight text-text transition-colors hover:text-primary focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-xl"
        >
          <SiMailgun size={19} aria-hidden="true" />
          adamskiptalam0@gmail.com
          <span className="text-primary" aria-hidden="true">↗</span>
        </a>

        <div className="my-6 border-t border-border" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-text-muted">Elsewhere on the web</p>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-2 text-sm font-medium text-text-muted transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon size={15} aria-hidden="true" />
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
