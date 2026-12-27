import { getMiniProjects } from "@/data/mini-projects";
import { getProjects } from "@/lib/projects";
import ProjectsPageClient from "./projects-client";

export default function ProjectsPage() {
  const projects = getProjects();
  const miniProjects = getMiniProjects();

  return (
    <ProjectsPageClient projects={projects} miniProjects={miniProjects} />
  );
}
