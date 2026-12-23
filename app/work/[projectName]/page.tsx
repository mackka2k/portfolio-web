import Footer from "@/app/_components/Footer";
import ProjectTechnologiesMini from "@/app/_components/ProjectTechnologiesMini";
import ProjectPlaceholder from "@/app/_components/ProjectPlaceholder";
import SiteNavbar from "@/app/_components/SiteNavbar";
import GridBackground from "@/app/_components/ui/GridBackground";
import ShinyButton from "@/app/_components/ui/ShinyButton";
import { portfolioProjects } from "@/app/_lib/constants";
import {
	ArrowLeft,
	ArrowRight,
	Check,
	Code,
	Globe,
	MoveDown,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProjectPageProps {
	params: { projectName: string };
}

export function generateStaticParams() {
	return portfolioProjects.map((project) => ({
		projectName: project.id,
	}));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
	const project = portfolioProjects.find(
		(candidate) => candidate.id === params.projectName
	);

	if (!project) return { title: "Not Found" };

	return {
		title: project.heading,
		description: project.description,
		openGraph: {
			title: `${project.heading} — ${project.subheading}`,
			description: project.description,
			images: [project.imageUrl],
		},
	};
}

const ProjectOverview = ({ params }: ProjectPageProps) => {
	const projectIndex = portfolioProjects.findIndex(
		(candidate) => candidate.id === params.projectName
	);
	const project = portfolioProjects[projectIndex];

	if (!project) notFound();

	const totalProjects = portfolioProjects.length;
	const previousProject =
		totalProjects > 1
			? portfolioProjects[(projectIndex - 1 + totalProjects) % totalProjects]
			: null;
	const nextProject =
		totalProjects > 1
			? portfolioProjects[(projectIndex + 1) % totalProjects]
			: null;

	const {
		heading,
		subheading,
		platform,
		description,
		highlights,
		imageUrl,
		techStack,
		liveDemoUrl,
		sourceCodeUrl,
	} = project;

	return (
		<main id="main-content" className="flex flex-col px-5 sm:px-10 relative">
			<div className="max-w-7xl mx-auto w-full">
				<SiteNavbar basePath="/" />

				<article className="pt-36">
					<GridBackground />

					<div className="relative z-10">
						<p className="text-center text-xs sm:text-sm uppercase tracking-widest font-semibold text-green-500 mb-3">
							{platform}
						</p>
						<h1 className="text-[40px] md:text-6xl lg:text-7xl text-center max-w-5xl leading-normal tracking-wide uppercase mx-auto">
							<span className="font-black">{heading}</span>
							<br />
							{subheading}
						</h1>

						<div className="flex items-center justify-center my-24">
							<Link
								href="#image"
								aria-label="Scroll to project image"
								className="focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-full"
							>
								<MoveDown className="size-16" strokeWidth={1} aria-hidden />
							</Link>
						</div>

						<div className="rounded-lg overflow-hidden" id="image">
							{imageUrl.endsWith("/project-placeholder.svg") ? (
								<ProjectPlaceholder />
							) : (
								<Image
									src={imageUrl}
									width={2000}
									height={1000}
									alt={`${heading} — ${subheading}`}
									sizes="100vw"
									priority
								/>
							)}
						</div>

						<div className="mt-8 mb-32 flex flex-col md:flex-row gap-10 md:gap-8 justify-between">
							<div className="flex-1">
								<h2 className="text-3xl min-[430px]:text-4xl md:text-5xl dark:text-stone-200 mb-5">
									Project Overview
								</h2>

								<ProjectTechnologiesMini techStack={techStack} />

								<div className="flex flex-wrap items-center gap-4 mt-10">
									{liveDemoUrl && (
										<ShinyButton
											href={liveDemoUrl}
											icon={<Globe aria-hidden />}
											iconPosition="left"
										>
											View Demo
										</ShinyButton>
									)}

									{sourceCodeUrl && (
										<ShinyButton
											href={sourceCodeUrl}
											icon={<Code aria-hidden />}
											iconPosition="left"
										>
											Source Code
										</ShinyButton>
									)}
								</div>
							</div>

							<div className="flex-1 space-y-6">
								<p className="leading-relaxed text-dark-200/80 dark:text-stone-200/80">
									{description}
								</p>
								{highlights.length > 0 && (
									<div>
										<h3 className="text-lg font-semibold mb-3 dark:text-stone-200">
											Key Features
										</h3>
										<ul className="space-y-2 list-none p-0">
											{highlights.map((item) => (
												<li
													key={item}
													className="flex items-start gap-2.5 text-sm sm:text-base text-dark-200/80 dark:text-stone-200/80"
												>
													<Check
														className="size-4 text-green-500 mt-1 shrink-0"
														aria-hidden
													/>
													<span>{item}</span>
												</li>
											))}
										</ul>
									</div>
								)}
							</div>
						</div>

						{(previousProject || nextProject) && (
							<nav
								aria-label="Project navigation"
								className="mb-20 pt-8 border-t border-neutral-200 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
							>
								{previousProject ? (
									<Link
										href={`/work/${previousProject.id}`}
										className="group flex items-center gap-3 p-4 rounded-lg border border-neutral-200 dark:border-dark-400 hover:border-green-500 dark:hover:border-green-500 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
									>
										<ArrowLeft
											className="size-5 text-green-500 group-hover:-translate-x-1 transition-transform"
											aria-hidden
										/>
										<div className="flex flex-col">
											<span className="text-xs uppercase tracking-wider text-dark-200/60 dark:text-stone-200/60">
												Previous Project
											</span>
											<span className="font-semibold dark:text-stone-200">
												{previousProject.heading}
											</span>
										</div>
									</Link>
								) : (
									<div />
								)}

								{nextProject && (
									<Link
										href={`/work/${nextProject.id}`}
										className="group flex items-center justify-end gap-3 p-4 rounded-lg border border-neutral-200 dark:border-dark-400 hover:border-green-500 dark:hover:border-green-500 transition-colors text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
									>
										<div className="flex flex-col">
											<span className="text-xs uppercase tracking-wider text-dark-200/60 dark:text-stone-200/60">
												Next Project
											</span>
											<span className="font-semibold dark:text-stone-200">
												{nextProject.heading}
											</span>
										</div>
										<ArrowRight
											className="size-5 text-green-500 group-hover:translate-x-1 transition-transform"
											aria-hidden
										/>
									</Link>
								)}
							</nav>
						)}
					</div>
				</article>

				<Footer />
			</div>
		</main>
	);
};

export default ProjectOverview;
