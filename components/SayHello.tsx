import { profile } from "@/lib/data";

const SayHello = () => {
  return (
    <section>
      <h2 className="mb-4 text-muted-foreground">Reach out</h2>
      <p className="text-pretty text-muted-foreground">
        {/* Its own paragraph on small screens; runs on as one from sm up. */}
        <span className="mb-3 block sm:mb-0 sm:inline">
          I read every email, and I&apos;m always happy to talk about work,
          ideas, or the web.
        </span>{" "}
        Write to{" "}
        <a href={`mailto:${profile.email}`} className="inline-link">
          {profile.email}
        </a>
        , or read my{" "}
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="inline-link"
        >
          resume
        </a>
        .
      </p>
    </section>
  );
};

export default SayHello;
