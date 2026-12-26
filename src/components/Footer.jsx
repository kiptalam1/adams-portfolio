const footerLinks = [
  { label: "About", href: "#about-heading" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-6xl border-t border-border py-7 sm:py-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span
            className="grid size-9 place-items-center rounded-lg bg-primary text-xs font-bold tracking-tight text-primary-foreground"
            aria-hidden="true"
          >
            AK
          </span>
          <div>
            <p className="text-sm font-semibold text-text">Adams Kiptalam</p>
            <p className="text-xs text-text-muted">
              Full-Stack Software Developer
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-text-muted">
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
                className="rounded-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <p className="text-xs text-text-muted">
          © {currentYear} Adams Kiptalam. Built with React and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
