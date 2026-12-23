export const siteConfig = {
	name: "Evaldas Mackonis",
	title: "Evaldas Mackonis - Full-Stack Developer",
	description:
		"Evaldas Mackonis, full-stack developer. Web, mobile and desktop applications, internal tools and workflow automation.",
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
		name: "HTML5",
		description: "Web markup",
		imageUrl: "/imgs/logos/html5.svg",
		bgColor: "bg-orange-500/20",
	},
	{
		name: "CSS3",
		description: "Web styling",
		imageUrl: "/imgs/logos/css3.svg",
		bgColor: "bg-blue-500/20",
	},
	{
		name: "JavaScript",
		description: "Web programming",
		imageUrl: "/imgs/logos/javascript.svg",
		bgColor: "bg-yellow-400/20",
	},
	{
		name: "TypeScript",
		description: "Typed JavaScript",
		imageUrl: "/imgs/logos/typescript.svg",
		bgColor: "bg-[#3178C6]/20",
	},
	{
		name: "React",
		description: "UI development",
		imageUrl: "/imgs/logos/react.svg",
		bgColor: "bg-[#61DAFB]/20",
	},
	{
		name: "Next.js",
		description: "Full-stack React framework",
		imageUrl: "/imgs/logos/nextjs.svg",
		bgColor: "bg-gray-800/80",
	},
	{
		name: "React Native",
		description: "iOS and Android",
		imageUrl: "/imgs/logos/react.svg",
		bgColor: "bg-[#61DAFB]/20",
	},
	{
		name: "Tailwind CSS",
		description: "Utility-first CSS",
		imageUrl: "/imgs/logos/tailwind.svg",
		bgColor: "bg-[#0EA5E9]/20",
	},
	{
		name: "Python",
		description: "Automation and backend",
		imageUrl: "/imgs/logos/python.svg",
		bgColor: "bg-blue-500/20",
	},
	{
		name: "Flask",
		description: "Python web framework",
		imageUrl: "/imgs/logos/flask.svg",
		bgColor: "bg-slate-400/30",
	},
	{
		name: "Rust",
		description: "Systems development",
		imageUrl: "/imgs/logos/rust.svg",
		bgColor: "bg-orange-500/20",
	},
	{
		name: "Tauri",
		description: "Native desktop apps",
		imageUrl: "/imgs/logos/tauri.svg",
		bgColor: "bg-sky-400/20",
	},
	{
		name: "C++",
		description: "Native applications",
		imageUrl: "/imgs/logos/cplusplus.svg",
		bgColor: "bg-blue-500/20",
	},
	{
		name: "C#",
		description: "Application development",
		imageUrl: "/imgs/logos/csharp.svg",
		bgColor: "bg-purple-500/20",
	},
	{
		name: ".NET WinForms",
		description: "Windows desktop apps",
		imageUrl: "/imgs/logos/dotnetcore.svg",
		bgColor: "bg-violet-500/20",
	},
	{
		name: "PHP",
		description: "Backend development",
		imageUrl: "/imgs/logos/php.svg",
		bgColor: "bg-indigo-500/20",
	},
	{
		name: "Laravel",
		description: "PHP framework",
		imageUrl: "/imgs/logos/laravel.svg",
		bgColor: "bg-red-500/20",
	},
	{
		name: "SQL",
		description: "Database queries",
		imageUrl: "/imgs/logos/sql.svg",
		bgColor: "bg-gray-800/80",
	},
	{
		name: "Git",
		description: "Version control",
		imageUrl: "/imgs/logos/git.svg",
		bgColor: "bg-[#F1502F]/20",
	},
	{
		name: "Bash",
		description: "Shell automation",
		imageUrl: "/imgs/logos/bash.svg",
		bgColor: "bg-slate-400/30",
	},
	{
		name: "PowerShell",
		description: "Windows automation",
		imageUrl: "/imgs/logos/powershell.svg",
		bgColor: "bg-blue-600/20",
	},
	{
		name: "Docker",
		description: "Containers",
		imageUrl: "/imgs/logos/docker.svg",
		bgColor: "bg-blue-500/20",
	},
	{
		name: "Discord Bots",
		description: "Bots and integrations",
		imageUrl: "/imgs/logos/discordjs.svg",
		bgColor: "bg-indigo-500/20",
	},
	{
		name: "Telegram Bots",
		description: "Bots and automation",
		imageUrl: "/imgs/logos/telegram.svg",
		bgColor: "bg-sky-500/20",
	},
	{
		name: "IT Support",
		description: "Troubleshooting",
		imageUrl: "/imgs/logos/it-support.svg",
		bgColor: "bg-gray-500/20",
	},
	{
		name: "Figma",
		description: "Interface design",
		imageUrl: "/imgs/logos/figma-logo.svg",
		bgColor: "bg-[#0ACF83]/20",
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
	sourceCodeUrl?: string;
}

export const portfolioProjects: PortfolioProject[] = [
	{
		id: "auto-aktas",
		heading: "AutoAktas",
		subheading: "Vehicle inspection and handover",
		platform: "Web App / SaaS Prototype",
		description:
			"A browser-based vehicle intake and return workflow for repair shops and rental businesses. The public demo uses sample records and browser-local storage.",
		highlights: [
			"Vehicle condition checklist and interactive damage diagram",
			"Photo attachments, drawn signatures and Lithuanian PDF export",
			"Searchable intake and return records",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["React", "TypeScript", "Supabase"],
		liveDemoUrl: "https://auto-aktas-lt-demo-83ae4.web.app/",
	},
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
	},
	{
		id: "repairos",
		heading: "RepairOS",
		subheading: "Electronics repair tracking",
		platform: "Desktop App",
		description:
			"A local-first desktop tool for organizing electronics repair jobs, parts and notes without an account or external backend.",
		highlights: [
			"Repair tracking, parts inventory and photo attachments",
			"Local SQLite database",
			"Native desktop shell with Tauri",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["Rust", "Tauri", "React", "TypeScript", "SQLite"],
		sourceCodeUrl: "https://github.com/mackka2k/repairos",
	},
	{
		id: "logistics-crm",
		heading: "Logistics CRM",
		subheading: "White-label logistics management",
		platform: "Full-Stack Web App",
		description:
			"A reusable logistics CRM template with a React interface, Express API and shared TypeScript libraries. Its configuration supports white-label deployment.",
		highlights: [
			"Configurable branding and application settings",
			"Separate frontend and authenticated API",
			"Type checks, automated tests and production build workflow",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["React", "TypeScript", "Express", "PostgreSQL"],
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
	},
	{
		id: "retail-network-explorer",
		heading: "Retail Network Explorer",
		subheading: "Internal IT support tool",
		platform: "Desktop App / Internal Project",
		description:
			"A desktop utility for organizing store and device records and supporting routine IT troubleshooting. The project is presented without operational infrastructure details.",
		highlights: [
			"Searchable location and device records",
			"Configurable device grouping",
			"Desktop workflow for IT support",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["Python", "PyInstaller"],
	},
	{
		id: "win-scripts-app",
		heading: "Windows Script Launcher",
		subheading: "Desktop automation hub",
		platform: "Desktop App",
		description:
			"A Windows GUI that discovers and runs Python, batch and PowerShell scripts from one interface.",
		highlights: [
			"Automatic script discovery and search",
			"Live output, cancellation and execution timeouts",
			"Audit logs and confirmation for risky scripts",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["Python", "CustomTkinter", "PowerShell"],
		sourceCodeUrl: "https://github.com/mackka2k/win-scripts-app",
	},
	{
		id: "txt-splitter-app",
		heading: "Text File Splitter",
		subheading: "Text processing utility",
		platform: "Desktop App",
		description:
			"A small Windows application that splits UTF-8 text files into configurable line-count chunks while removing blank lines and comments.",
		highlights: [
			"Configurable lines per chunk",
			"Progress feedback and separate output files",
			"Windows executable build",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["Python", "CustomTkinter", "PyInstaller"],
		sourceCodeUrl: "https://github.com/mackka2k/txt-splitter-app",
	},
	{
		id: "dns-changer",
		heading: "DNS Changer",
		subheading: "DNS configuration utility",
		platform: "Desktop App",
		description:
			"A Windows desktop utility for changing DNS settings on an active network interface.",
		highlights: [
			"Custom primary and secondary DNS",
			"Built-in DNS provider presets",
			"Reset to automatic DNS configuration",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["C++", "wxWidgets"],
		sourceCodeUrl: "https://github.com/mackka2k/dns-changer",
	},
	{
		id: "cs16-fps-unlock",
		heading: "CS 1.6 FPS Unlocker",
		subheading: "Game configuration utility",
		platform: "Desktop App / CLI",
		description:
			"A small Windows tool for adjusting Counter-Strike 1.6 frame-rate and graphics configuration settings.",
		highlights: [
			"GUI and CLI interfaces",
			"Steam installation detection",
			"Configuration backups before changes",
		],
		imageUrl: "/imgs/projects/project-placeholder.svg",
		techStack: ["Python", "Tkinter"],
		sourceCodeUrl: "https://github.com/mackka2k/cs16-fps-unlock",
	},
];
