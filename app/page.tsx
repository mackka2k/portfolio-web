import Footer from "@/app/_components/Footer";
import HeroSection from "@/app/_components/HeroSection";
import ProjectsSection from "@/app/_components/ProjectsSection";
import SiteNavbar from "@/app/_components/SiteNavbar";
import Skills from "@/app/_components/Skills";

const Homepage = () => {
	return (
		<main
			id="main-content"
			className="flex flex-col px-5 sm:px-10 relative"
		>
			<div className="max-w-7xl mx-auto w-full">
				<SiteNavbar />
				<HeroSection />
				<Skills />
				<ProjectsSection />
				<Footer />
			</div>
		</main>
	);
};

export default Homepage;
