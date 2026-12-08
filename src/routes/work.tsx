import type { FC } from "react";
import { useTranslation } from "react-i18next";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/data/projects";

/**
 * Work route at `/:lang/work` — a single column of project cards, one per
 * entry in `src/data/projects.ts`. The heading is visually hidden: the cards
 * carry their own titles, but the page still needs an `h1` for outline/AT.
 *
 * `Record<string, never>` instead of `interface Foo {}` because
 * `@typescript-eslint/no-empty-object-type` flags the latter.
 */
export type WorkProps = Record<string, never>;

export const Work: FC<WorkProps> = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-auto w-11/12 max-w-5xl pb-16 pt-16">
      <h1 className="sr-only">{t("work.heading")}</h1>
      <ul className="flex flex-col gap-8">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
};
