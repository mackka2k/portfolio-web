import { Navbar, type NavItem } from "@/app/_components/ui/Navbar";
import {
	BriefcaseBusiness,
	Contact as ContactIcon,
	House,
	UserRound,
} from "lucide-react";

interface SiteNavbarProps {
	basePath?: "" | "/";
}

const SiteNavbar = ({ basePath = "" }: SiteNavbarProps) => {
	const navItems: NavItem[] = [
		{ name: "Home", link: basePath === "/" ? "/" : "#home", icon: <House /> },
		{
			name: "Work",
			link: `${basePath}#work`,
			icon: <BriefcaseBusiness />,
		},
		{ name: "About", link: `${basePath}#about`, icon: <UserRound /> },
		{ name: "Contact", link: `${basePath}#contact`, icon: <ContactIcon /> },
	];

	return <Navbar navItems={navItems} />;
};

export default SiteNavbar;
