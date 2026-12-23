"use client";

import { Github, ArrowUpRight, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "../_lib/constants";
import ProjectTechnologiesMini from "./ProjectTechnologiesMini";
import ProjectPlaceholder from "./ProjectPlaceholder";

interface ProjectCardProps {
	project: PortfolioProject;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
	const {
		id,
		heading,
		platform,
		subheading,
		imageUrl,
		techStack,
		sourceCodeUrl,
		liveDemoUrl,
	} = project;

	return (
		<article className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-colors hover:border-green-500/60 dark:border-dark-300 dark:bg-dark-200 dark:hover:border-green-400/50">
			<Link
				href={`/work/${id}`}
				className="block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
				aria-label={`Open ${heading} project details`}
			>
				{imageUrl.endsWith("/project-placeholder.svg") ? (
					<ProjectPlaceholder />
				) : (
					<Image
						src={imageUrl}
						width={1600}
						height={1000}
						alt={`${heading} project cover`}
						className="aspect-[8/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
						loading="lazy"
						sizes="(max-width: 900px) 100vw, 50vw"
					/>
				)}
			</Link>
			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<p className="mb-2 text-xs font-medium uppercase tracking-wide text-green-700 dark:text-green-400">
					{platform}
				</p>
				<h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
					<Link
						href={`/work/${id}`}
						className="hover:text-green-600 dark:hover:text-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
					>
						{heading}
					</Link>
				</h3>
				<p className="mb-5 mt-2 text-sm leading-relaxed text-dark-200/70 dark:text-stone-400">
					{subheading}
				</p>
				<div className="mb-5">
					<ProjectTechnologiesMini techStack={techStack} />
				</div>
				<div className="mt-auto flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-4 dark:border-dark-300">
					<Link
						href={`/work/${id}`}
						className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
					>
						Project details <ArrowUpRight className="size-4" aria-hidden />
					</Link>
					{sourceCodeUrl && (
						<a
							href={sourceCodeUrl}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={`View ${heading} source code on GitHub`}
							className="ml-auto inline-flex items-center gap-1.5 text-sm text-dark-200/70 hover:text-dark-200 dark:text-stone-400 dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
						>
							<Github className="size-4" aria-hidden /> Code
						</a>
					)}
					{liveDemoUrl && (
						<a
							href={liveDemoUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="ml-auto inline-flex items-center gap-1.5 text-sm text-dark-200/70 hover:text-dark-200 dark:text-stone-400 dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-500"
						>
							<Globe className="size-4" aria-hidden /> Live demo
						</a>
					)}
				</div>
			</div>
		</article>
	);
};

export default ProjectCard;
