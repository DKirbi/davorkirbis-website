import type { FC } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IconArrowUpRight, IconBrandGithubFilled } from "@tabler/icons-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useColorScheme, type ColorScheme } from "@/lib/color-scheme";
import { supportedLanguages, type SupportedLanguages } from "@/i18n";
import type { Project } from "@/data/projects";

/**
 * Live URL with the visitor's context attached: theme + locale for targets
 * that share this site's appearance protocol, and the UI language for targets
 * that read it from their own query param (only when they support it).
 */
const buildLiveHref = (
  project: Project,
  theme: ColorScheme,
  locale: SupportedLanguages,
): string | undefined => {
  if (!project.liveUrl) return undefined;
  const url = new URL(project.liveUrl);
  if (project.forwardsAppearance) {
    url.searchParams.set("theme", theme);
    url.searchParams.set("locale", locale);
  }
  const { languageParam } = project;
  if (languageParam?.locales.includes(locale)) {
    url.searchParams.set(languageParam.name, locale);
  }
  return url.toString();
};

export interface ProjectCardProps {
  project: Project;
}

/**
 * Work page card: clickable screenshot (left on `md+`, on top below) and the
 * project's status, title, description, stack and links.
 *
 * The screenshot is the primary hit area. It opens the live site, or the repo
 * when there is no deployment, so it is never a dead image. The whole card
 * lifts on hover and on keyboard focus (`focus-within`); the "Live site" pill
 * on the image only appears on hover-capable pointers and is always visible on
 * touch, where there is no hover to reveal it.
 */
export const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const { t } = useTranslation();
  const { lang } = useParams<{ lang: string }>();
  const { colorScheme } = useColorScheme();

  const locale: SupportedLanguages = supportedLanguages.includes(lang as SupportedLanguages)
    ? (lang as SupportedLanguages)
    : "en";

  const title = t(`work.projects.${project.id}.title`);
  const liveHref = buildLiveHref(project, colorScheme, locale);
  const liveLabel = t("work.openLive", { name: title });
  const repoLabel = t("work.openRepo", { name: title });

  return (
    <Card className="group/card overflow-hidden shadow-sm transition-[box-shadow,border-color] duration-200 hover:shadow-lg focus-within:shadow-lg motion-reduce:transition-none dark:hover:border-primary/40 dark:focus-within:border-primary/40 md:grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      {/* Primary hit area: screenshot → live site (or repo when not deployed) */}
      <a
        href={liveHref ?? project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={liveHref ? liveLabel : repoLabel}
        className="group/image relative block aspect-[16/10] overflow-hidden border-b bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:aspect-auto md:border-b-0 md:border-r md:before:block md:before:pt-[62.5%] md:before:content-['']"
      >
        {/* Below md: plain 16:10 box. On md+ the 62.5% `::before` spacer sets a
            16:10 minimum height while the grid row stretches the link to the
            text column's height; the image is absolutely positioned so it
            fills that box without widening the track (`aspect-ratio` on a
            stretched grid item derives width from height and overflows). */}
        <img
          src={project.screenshot}
          alt=""
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-left-top transition-transform md:absolute md:inset-0 duration-300 ease-out motion-safe:group-hover/image:scale-[1.03]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md border bg-card px-2.5 py-1 text-xs font-semibold text-card-foreground shadow-sm transition-opacity duration-200 group-focus-visible/image:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/image:opacity-100"
        >
          {liveHref ? (
            t("work.liveSite")
          ) : (
            <>
              <IconBrandGithubFilled size={14} className="shrink-0" />
              {t("work.github")}
            </>
          )}
          <IconArrowUpRight size={14} className="shrink-0" />
        </span>
      </a>

      <div className="flex flex-col gap-3 p-6">
        <Badge variant="secondary" className="self-start">
          {t(`work.status.${project.status}`)}
        </Badge>
        <h2 className="text-xl font-semibold leading-tight">{title}</h2>
        <p className="leading-relaxed text-muted-foreground">
          {t(`work.projects.${project.id}.description`)}
        </p>
        <ul className="flex flex-wrap gap-1.5" aria-label={t("work.stack")}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge variant="outline" className="font-medium">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-2">
          {liveHref && (
            <a
              className="sportradar-link inline-flex items-center gap-1"
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={liveLabel}
            >
              {t("work.liveSite")}
              <IconArrowUpRight aria-hidden size={16} className="shrink-0" />
            </a>
          )}
          <a
            className="sportradar-link inline-flex items-center gap-1.5"
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={repoLabel}
          >
            <IconBrandGithubFilled aria-hidden size={16} className="shrink-0" />
            {t("work.github")}
          </a>
        </div>
      </div>
    </Card>
  );
};
