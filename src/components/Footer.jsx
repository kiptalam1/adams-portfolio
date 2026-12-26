const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl border-t border-border py-8 sm:py-10">
      <div className="flex flex-col items-start gap-6 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <a
          href="#top"
          aria-label="Adams Kiptalam, back to top"
          className="group inline-flex items-center gap-3 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-sm font-bold tracking-tight text-primary-foreground"
            aria-hidden="true"
          >
            AK
          </span>
          <span className="text-left">
            <span className="block text-sm font-semibold text-text">
              Adams Kiptalam
            </span>
            <span className="mt-0.5 block text-xs text-text-muted">
              Full-Stack Software Developer
            </span>
          </span>
        </a>

        <nav aria-label="Footer navigation" className="self-center sm:self-auto">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-medium text-text-muted">
            {footerLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="rounded-sm transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#top"
                className="rounded-sm text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-7 border-t border-border pt-5 text-center sm:mt-8">
        <p className="text-xs text-text-muted">
          © {currentYear} Adams Kiptalam. Built with React and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
