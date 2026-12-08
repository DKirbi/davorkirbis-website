import type { FC, ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { IconBrandGithubFilled } from "@tabler/icons-react";
import { Trans, useTranslation } from "react-i18next";

const ZA_GOVOR_URL = "https://dkirbi.github.io/za-govor/";
const WORLD_HISTORIAN_URL = "https://github.com/DKirbi/world-historian";
const SKETCHFLOW_URL = "https://github.com/DKirbi/SketchFlow-AI";

interface ProjectLinkProps {
  href: string;
  /** Prefix the label with the GitHub mark — for links that go to a repo. */
  github?: boolean;
  /** Injected by `<Trans>` from the tag's inner text in the translation. */
  children?: ReactNode;
}

/**
 * External project link for use as a `<Trans>` component. Trans replaces an
 * element's children with the translated label, so the icon lives here rather
 * than as a child of the element passed in `components`.
 */
const ProjectLink: FC<ProjectLinkProps> = ({ href, github = false, children }) => (
  // Inline (not inline-flex) so the label shares the sentence's baseline;
  // nowrap keeps the icon from being orphaned at a line end.
  <a
    className="sportradar-link whitespace-nowrap"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {github && (
      <IconBrandGithubFilled aria-hidden size={18} className="mr-1.5 inline-block align-[-0.2em]" />
    )}
    {children}
  </a>
);

/**
 * Bio card on the About Me page: current role, past hats, the game in progress
 * (Za govor!) and side projects (world-historian, SketchFlow-AI).
 *
 * No props — copy is owned by `react-i18next` and the external link targets
 * are stable. `Record<string, never>` instead of `interface Foo {}` because
 * `@typescript-eslint/no-empty-object-type` flags the latter.
 */
export type AboutMeBioProps = Record<string, never>;

export const AboutMeBio: FC<AboutMeBioProps> = () => {
  // `<Trans>` alone does not re-render on `languageChanged`; the hook does,
  // and passing its `t` keeps every paragraph bound to the active language.
  const { t } = useTranslation();

  return (
    <Card>
      <CardContent className="p-6">
        {/* Current role at Sportradar */}
        <p className="text-lg leading-relaxed">
          <Trans
            t={t}
            i18nKey="aboutMe.ExperienceParagraph.p1"
            components={{
              strong: <strong />,
              a: (
                <a
                  className="sportradar-link"
                  href="https://sportradar.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              ),
            }}
          />
        </p>
        {/* Past Product Designer + Design System Tech Lead hats */}
        <p className="text-lg leading-relaxed">
          <Trans
            t={t}
            i18nKey="aboutMe.ExperienceParagraph.p2"
            components={{ strong: <strong /> }}
          />
        </p>
        {/* Current project: Za govor! (live game, not a repo) */}
        <p className="text-lg leading-relaxed">
          <Trans
            t={t}
            i18nKey="aboutMe.ExperienceParagraph.p3"
            components={{ game: <ProjectLink href={ZA_GOVOR_URL} /> }}
          />
        </p>
        {/* Side projects: both link to GitHub repos */}
        <p className="text-lg leading-relaxed">
          <Trans
            t={t}
            i18nKey="aboutMe.ExperienceParagraph.p4"
            components={{
              historian: <ProjectLink href={WORLD_HISTORIAN_URL} github />,
              sketchflow: <ProjectLink href={SKETCHFLOW_URL} github />,
            }}
          />
        </p>
      </CardContent>
    </Card>
  );
};
