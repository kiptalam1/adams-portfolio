import { useEffect, useRef, useState } from "react";

export default function ProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isImageModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsImageModalOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageModalOpen]);

  const descriptionIsLong = project.description.length > 180;
  const visibleDescription =
    isExpanded || !descriptionIsLong
      ? project.description
      : `${project.description.slice(0, 180).trimEnd()}…`;

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
        <button
          type="button"
          onClick={() => setIsImageModalOpen(true)}
          className="relative block aspect-[16/9] w-full overflow-hidden bg-surface-muted text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
          aria-label={`View larger image of ${project.title}`}
        >
          <img
            loading="lazy"
            src={project.image}
            alt={`${project.title} application preview`}
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/65 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
            View image
          </span>
        </button>

        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold tracking-tight text-text">
              {project.title}
            </h3>
            <p className="text-sm leading-7 text-text-muted">
              {visibleDescription}
            </p>
            {descriptionIsLong && (
              <button
                type="button"
                onClick={() => setIsExpanded((current) => !current)}
                aria-expanded={isExpanded}
                className="rounded text-xs font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {isExpanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>

          <ul
            className="flex flex-wrap gap-2"
            aria-label={`${project.title} technologies`}
          >
            {project.tech.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-medium text-text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-border pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </article>

      {isImageModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-fadeIn"
          onClick={() => setIsImageModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-image-title"
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsImageModalOpen(false)}
              className="mb-3 ml-auto block rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Close <span aria-hidden="true">×</span>
            </button>
            <img
              src={project.image}
              alt={`${project.title} application preview enlarged`}
              className="mx-auto max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <h3
              id="project-image-title"
              className="mt-3 text-center text-base font-semibold text-white"
            >
              {project.title}
            </h3>
          </div>
        </div>
      )}
    </>
  );
}
