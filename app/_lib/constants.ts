export const siteConfig = {
	name: "Evaldas Mackonis",
	title: "Evaldas - Web & Mobile Developer",
	description:
		"Evaldas Mackonis, full-stack web and mobile developer. Building intuitive, high-performance applications with React, Next.js, React Native, TypeScript, and Firebase.",
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://evaldas-portfolio.com",
	email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "mackonis777@gmail.com",
	links: {
		github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/mackka2k",
		linkedin:
			process.env.NEXT_PUBLIC_LINKEDIN_URL ??
			"https://www.linkedin.com/in/evaldas-mackonis",
		instagram: "https://www.instagram.com/mackka_777/",
	},
} as const;

export interface TechCardItem {
	name: string;
	description: string;
	imageUrl: string;
	bgColor: string;
}

export const techCardsItems: TechCardItem[] = [
	{
		name: "Figma",
		description: "Design Tool",
		imageUrl: "/imgs/logos/figma-logo.svg",
		bgColor: "bg-[#0ACF83]/20",
	},
	{
		name: "TypeScript",
		description: "JavaScript but better",
		imageUrl: "/imgs/logos/typescript.svg",
		bgColor: "bg-[#3178C6]/20",
	},
	{
		name: "React",
		description: "Web & React Native UI",
		imageUrl: "/imgs/logos/react.svg",
		bgColor: "bg-[#61DAFB]/20",
	},
	{
		name: "NextJS",
		description: "React framework",
		imageUrl: "/imgs/logos/nextjs.svg",
		bgColor: "bg-gray-800/80",
	},
	{
		name: "Tailwind",
		description: "CSS framework",
		imageUrl: "/imgs/logos/tailwind.svg",
		bgColor: "bg-[#0EA5E9]/20",
	},
	{
		name: "Git",
		description: "Version control",
		imageUrl: "/imgs/logos/git.svg",
		bgColor: "bg-[#F1502F]/20",
	},
	{
		name: "Firebase",
		description: "Backend platform",
		imageUrl: "/imgs/logos/firebase.svg",
		bgColor: "bg-yellow-400/20",
	},
	{
		name: "SQL",
		description: "Database language",
		imageUrl: "/imgs/logos/sql.svg",
		bgColor: "bg-gray-800/80",
	},
];

export interface PortfolioProject {
	id: string;
	heading: string;
	subheading: string;
	platform: string;
	description: string;
	highlights: string[];
	imageUrl: string;
	techStack: string[];
	liveDemoUrl?: string;
	sourceCodeUrl: string;
}

export const portfolioProjects: PortfolioProject[] = [
	{
		id: "barteree",
		heading: "Barteree",
		subheading: "a modern item exchange app",
		platform: "Mobile App (React Native)",
		description:
			"A modern mobile app for exchanging items locally and securely. Users can browse listings, add their own items, favorite offers, chat in real time, and verify their identity with OTP phone authentication. The app is built with React Native, TypeScript, Firebase, Zustand, and NativeWind.",
		highlights: [
			"OTP phone authentication and user verification via Firebase",
			"Real-time chat between buyers and sellers",
			"State management with Zustand and styling with NativeWind",
			"Item listing creation, browsing, and favorites",
		],
		imageUrl: "/imgs/projects/portfolio-mockup1.jpg",
		techStack: [
			"ReactNative",
			"Zustand",
			"TypeScript",
			"Firebase",
			"NativeWind",
		],
		sourceCodeUrl: "https://github.com/mackka2k/barteree-app",
	},
	{
		id: "datingapp",
		heading: "Swiperr",
		subheading: "a simple dating application",
		platform: "Mobile App (React Native)",
		description:
			"A mobile app that helps users connect and meet new people. Includes secure authentication, real-time chat, and a swipe-based interface for a modern dating experience.",
		highlights: [
			"Swipe-based matching interface built with React Native",
			"Secure user authentication backed by Firebase",
			"Real-time messaging between matched users",
			"Responsive mobile UI styled with NativeWind",
		],
		imageUrl: "/imgs/projects/portfolio-mockup2.jpg",
		techStack: ["ReactNative", "TypeScript", "Firebase", "NativeWind"],
		sourceCodeUrl: "https://github.com/mackka2k/swiperr-app",
	},
];
