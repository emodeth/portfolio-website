import { IoMdMail } from "react-icons/io";
import { profile } from "@/lib/data";

/**
 * Inline link with a 14px logo tile in front of the label. The tile and the
 * label never wrap apart; `after` (e.g. a period) sticks to the label too.
 */
const InlineLink = ({
  href,
  mark,
  children,
  after,
}: {
  href: string;
  mark: React.ReactNode;
  children: React.ReactNode;
  after?: string;
}) => {
  const isExternal = !href.startsWith("mailto:");

  return (
    <span className="ml-0.5 whitespace-nowrap">
      <a
        href={href}
        {...(isExternal && { target: "_blank", rel: "noreferrer" })}
        className="inline-link"
      >
        <span className="inline-link-body">
          <span className="inline-link-mark" aria-hidden="true">
            {mark}
          </span>
          {children}
        </span>
      </a>
      {after}
    </span>
  );
};

/** 14px static icon; next/image adds nothing at this size. */
const Img = ({ src }: { src: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt="" width={14} height={14} />
);

const AboutMe = () => {
  return (
    <section>
      <header>
        <h1 className="font-medium text-foreground">{profile.name}</h1>
        <p className="text-muted-foreground">{profile.role}</p>
      </header>

      <div className="mt-8 space-y-3 text-pretty text-prose">
        <p className="text-foreground">
          I&apos;m a frontend-focused software engineer at{" "}
          <InlineLink
            href={profile.company.href}
            mark={<Img src={profile.company.icon} />}
          >
            {profile.company.name}
          </InlineLink>
          , an app studio in Istanbul, where I build consumer apps.
        </p>

        <p>
          Engineering is my strong side, but I&apos;m a little obsessed with the
          small details: the interactions and polish that make something feel
          good to use. I just like building nice things.
        </p>

        <p>
          I live in Istanbul, and you can find me on{" "}
          <InlineLink
            href={profile.linkedin}
            mark={<Img src="/logos/linkedin.png" />}
          >
            LinkedIn
          </InlineLink>{" "}
          and{" "}
          <InlineLink
            href={profile.github}
            mark={<Img src="/logos/github.png" />}
          >
            GitHub
          </InlineLink>
          , or send me an{" "}
          <span className="ml-0.5 whitespace-nowrap">
            <a href={`mailto:${profile.email}`} className="inline-link">
              <span className="inline-link-body">
                {/* Plain glyph, not a tile: there is no brand logo for email. */}
                <IoMdMail
                  aria-hidden="true"
                  className="mr-[5px] inline-block size-3.5 align-[-2px]"
                />
                email
              </span>
            </a>
            .
          </span>
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
