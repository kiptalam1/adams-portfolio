export default function About() {
  return (
    <section className="mx-auto max-w-4xl space-y-3 py-8" aria-labelledby="about-heading">
      <h2 id="about-heading" className="text-2xl font-semibold text-text">
        About
      </h2>
      <p>
        I'm a full-stack software developer focused on building useful web
        applications from the user interface through to the backend.
      </p>
      <p>
        I work with React, TypeScript, Node.js, and relational and document
        databases. I enjoy solving application-level engineering problems,
        particularly authentication and authorization, role-based access
        control, REST APIs, multi-tenant data models, and real-time features.
      </p>
      <p>
        I value clear architecture, maintainable code, and understanding the
        trade-offs behind the systems I build.
      </p>
    </section>
  );
}
