import { act, render, screen } from "@testing-library/react";
import { Navbar, type NavItem } from "../ui/Navbar";

let scrollChangeCallback: ((_current: number) => void) | undefined;
let previousValue = 0;

jest.mock("framer-motion", () => {
	const React = require("react");
	return {
		AnimatePresence: ({ children }: { children: React.ReactNode }) => (
			<>{children}</>
		),
		motion: {
			nav: ({
				children,
				animate,
				...rest
			}: {
				children: React.ReactNode;
				animate?: { y?: number; opacity?: number };
				[key: string]: unknown;
			}) => (
				<nav
					data-visible={animate?.opacity === 1 ? "true" : "false"}
					{...rest}
				>
					{children}
				</nav>
			),
		},
		useScroll: () => ({
			scrollYProgress: {
				getPrevious: () => previousValue,
			},
		}),
		useMotionValueEvent: (
			_value: unknown,
			_event: string,
			cb: (_current: number) => void
		) => {
			scrollChangeCallback = cb;
		},
	};
});

const navItems: NavItem[] = [
	{ name: "Home", link: "#home" },
	{ name: "Work", link: "#work" },
	{ name: "Contact", link: "#contact" },
];

describe("Navbar", () => {
	beforeEach(() => {
		scrollChangeCallback = undefined;
		previousValue = 0;
	});

	it("renders all navigation items", () => {
		render(<Navbar navItems={navItems} />);
		expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
			"href",
			"#home"
		);
		expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute(
			"href",
			"#work"
		);
		expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute(
			"href",
			"#contact"
		);
	});

	it("hides on scroll down past threshold and shows on scroll up", () => {
		render(<Navbar navItems={navItems} />);
		const nav = screen.getByRole("navigation", { name: "Primary" });
		expect(nav).toHaveAttribute("data-visible", "true");

		act(() => {
			previousValue = 0.1;
			scrollChangeCallback?.(0.2);
		});
		expect(nav).toHaveAttribute("data-visible", "false");

		act(() => {
			previousValue = 0.2;
			scrollChangeCallback?.(0.15);
		});
		expect(nav).toHaveAttribute("data-visible", "true");
	});
});
