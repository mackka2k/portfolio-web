import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";
import GridBackground from "./ui/GridBackground";

const HeroSection = () => (
	<>
		<GridBackground />

		<section
			id="home"
			aria-label="Introduction"
			className="relative flex min-h-[65vh] flex-col justify-center pb-16 pt-36 sm:min-h-[72vh] sm:pb-20 sm:pt-28"
		>
			<div className="relative z-10 max-w-4xl">
				<p className="mb-5 flex items-center gap-2 text-sm font-medium tracking-wide text-dark-200/70 dark:text-stone-300">
					<span className="size-2 rounded-full bg-green-500" aria-hidden />
					Evaldas Mackonis · Lithuania
				</p>
				<h1 className="text-[clamp(2.8rem,8vw,5.75rem)] font-bold leading-[1.05] tracking-tight">
					Full-stack{" "}
					<span className="text-green-600 dark:text-green-400">developer.</span>
				</h1>
				<p className="mt-6 max-w-xl text-base leading-relaxed text-dark-200/70 dark:text-stone-400 sm:text-xl">
					Web, mobile and desktop applications, internal tools and automation.
				</p>
				<div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
					<Link
						href="#work"
						className="inline-flex h-12 items-center gap-2 rounded-lg bg-green-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500 dark:bg-green-400 dark:text-dark-100 dark:hover:bg-green-300"
					>
						View my work <ArrowDownRight className="size-4" aria-hidden />
					</Link>
					<Link
						href="#contact"
						className="inline-flex h-12 items-center gap-2 rounded-lg border border-neutral-300 px-5 text-sm font-semibold transition-colors hover:border-green-500 dark:border-dark-400 dark:hover:border-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500"
					>
						Contact <ArrowUpRight className="size-4" aria-hidden />
					</Link>
					<a
						href="/resume/CV_en.pdf"
						download
						className="inline-flex h-12 items-center gap-2 rounded-lg border border-neutral-300 px-5 text-sm font-semibold text-dark-200 transition-colors hover:border-green-500 dark:border-dark-400 dark:text-stone-200 dark:hover:border-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-500"
					>
						<Download
							className="size-4 text-green-600 dark:text-green-400"
							aria-hidden
						/>{" "}
						Download CV
					</a>
				</div>
			</div>
		</section>
	</>
);

export default HeroSection;
