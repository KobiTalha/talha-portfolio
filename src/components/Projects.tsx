import { projects } from "@/data/projects";
import type { ProjectStatus } from "@/lib/types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const statusDot: Record<ProjectStatus, string> = {
  live: "dot-live",
  "in progress": "dot-progress",
  shipped: "dot-shipped",
};

export default function Projects() {
  return (
    <section id="work" className="section wrap">
      <SectionHeading label="stuff i made" />
      <div className="projects">
        {projects.map((project, i) => (
          <Reveal
            key={project.title}
            delay={Math.min(i * 0.05, 0.25)}
            className={project.featured ? "project-featured" : ""}
          >
            <article className="project">
              <div className="project-top">
                <h3>{project.title}</h3>
                <span className="project-index">
                  {String(i + 1).padStart(2, "0")} / {project.year}
                </span>
              </div>
              {project.status ? (
                <p className="project-status">
                  <span className={`dot ${statusDot[project.status]}`} aria-hidden="true" />
                  {project.status}
                </p>
              ) : null}
              <p>{project.description}</p>
              <ul className="project-stack">
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              {project.links ? (
                <div className="project-links">
                  {project.links.live ? (
                    <a
                      className="tlink"
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      live site ↗
                    </a>
                  ) : null}
                  {project.links.github ? (
                    <a
                      className="tlink"
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      github ↗
                    </a>
                  ) : null}
                </div>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
