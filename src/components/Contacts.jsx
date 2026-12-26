import { SiGithub, SiMailgun } from "react-icons/si";
import { SlSocialLinkedin } from "react-icons/sl";

export default function Contacts() {
  return (
    <section
      id="contact"
      className="max-w-4xl mx-auto space-y-4 py-10"
      aria-labelledby="contact-heading"
    >
      <h2 id="contact-heading" className="text-2xl font-semibold">
        Let's Connect
      </h2>
      <p className="text-base">
        If you are interested in working together or just want to chat about
        tech, kindly reach out!
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="mailto:adamskiptalam0@gmail.com"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted p-2 text-text-muted transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <SiMailgun size={14} aria-hidden="true" />
          Email <span aria-hidden="true">↗</span>
        </a>
        <a
          href="https://github.com/kiptalam1"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted p-2 text-text-muted transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <SiGithub size={14} aria-hidden="true" />
          GitHub <span aria-hidden="true">↗</span>
        </a>
        <a
          href="https://linkedin.com/in/adams-kiptalam"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-muted p-2 text-text-muted transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <SlSocialLinkedin color="#0A66C2" size={14} aria-hidden="true" />
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
