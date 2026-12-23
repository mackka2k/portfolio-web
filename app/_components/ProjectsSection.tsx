import { ArrowUpRight } from "lucide-react";
import { portfolioProjects, siteConfig } from "../_lib/constants";
import ProjectCard from "./ProjectCard";

const ProjectsSection = () => (
	<section
		id="work"
		aria-labelledby="projects-heading"
		className="relative z-10 scroll-mt-24 border-t border-neutral-200 py-16 dark:border-dark-300 sm:py-24"
	>
		<div className="mb-8 flex flex-wrap items-end justify-between gap-4">
			<h2
				id="projects-heading"
				className="text-4xl font-bold tracking-tight sm:text-5xl"
			>
				Selected work
				<span className="text-green-600 dark:text-green-400">.</span>
			</h2>
			<a
				href={siteConfig.links.github}
				target="_blank"
				rel="noopener noreferrer"
				className="inline-flex items-center gap-1.5 text-sm font-medium text-dark-200/70 hover:text-green-700 dark:text-stone-400 dark:hover:text-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
			>
				GitHub <ArrowUpRight className="size-4" aria-hidden />
			</a>
		</div>
		<div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
			{portfolioProjects.map((project) => (
				<ProjectCard key={project.id} project={project} />
			))}
		</div>
	</section>
);

export default ProjectsSection;
