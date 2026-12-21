import { ChevronRight, Download } from "lucide-react";
import GridBackground from "./ui/GridBackground";
import ShinyButton from "./ui/ShinyButton";

const HeroSection = () => {
	return (
		<>
			<GridBackground />

			<section
				id="home"
				aria-label="Introduction"
				className="pb-20 pt-36 sm:p-0 sm:min-h-screen flex flex-col items-center justify-center relative"
			>
				<div className="flex flex-col justify-center items-center relative z-10 text-center">
					<p className="uppercase font-bold text-sm tracking-widest">
						Based in Lithuania
					</p>
					<h1 className="text-[40px] md:text-6xl lg:text-7xl font-bold text-center max-w-5xl leading-snug tracking-wide">
						Quality{" "}
						<span className="text-green-500">Web &amp; Mobile</span>{" "}
						Development
					</h1>
					<p className="pt-5 pb-8 text-sm sm:text-base md:text-lg text-dark-200 dark:text-stone-200/70">
						Hi, I&apos;m Evaldas — I build intuitive, high-performance web and
						mobile applications with React, Next.js, and React Native.
					</p>
					<div className="flex flex-col sm:flex-row items-center gap-4">
						<ShinyButton href="#work" icon={<ChevronRight aria-hidden />}>
							See My Work
						</ShinyButton>
						<a
							href="/resume/CV_en.pdf"
							download
							className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 rounded-md"
						>
							<Download className="text-green-500" aria-hidden />
							<span className="group-hover:text-dark-200/70 dark:group-hover:text-white/70 transition-colors duration-200 font-semibold">
								Download CV
							</span>
						</a>
					</div>
				</div>
			</section>
		</>
	);
};

export default HeroSection;
