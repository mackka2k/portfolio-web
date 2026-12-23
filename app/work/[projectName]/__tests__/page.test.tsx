import { render, screen } from "@testing-library/react";
import { notFound } from "next/navigation";
import ProjectOverview, {
	generateMetadata,
	generateStaticParams,
} from "../page";

jest.mock("next/navigation", () => ({
	notFound: jest.fn(() => {
		throw new Error("NEXT_NOT_FOUND");
	}),
}));

describe("ProjectOverview page", () => {
	it("generates static params for all portfolio projects", () => {
		const params = generateStaticParams();
		expect(params).toEqual([
			{ projectName: "auto-aktas" },
			{ projectName: "barteree" },
			{ projectName: "repairos" },
			{ projectName: "logistics-crm" },
			{ projectName: "datingapp" },
			{ projectName: "retail-network-explorer" },
			{ projectName: "win-scripts-app" },
			{ projectName: "txt-splitter-app" },
			{ projectName: "dns-changer" },
			{ projectName: "cs16-fps-unlock" },
		]);
	});

	it("generates metadata for a valid project and Not Found for unknown id", () => {
		const valid = generateMetadata({ params: { projectName: "barteree" } });
		expect(valid.title).toBe("Barteree");

		const invalid = generateMetadata({ params: { projectName: "unknown" } });
		expect(invalid.title).toBe("Not Found");
	});

	it("renders project details and highlights for a valid project", () => {
		render(<ProjectOverview params={{ projectName: "barteree" }} />);
		expect(
			screen.getByRole("heading", { level: 1, name: /Barteree/i })
		).toBeInTheDocument();
		expect(screen.getByText("Mobile App (React Native)")).toBeInTheDocument();
		expect(screen.getByText("Key Features")).toBeInTheDocument();
		expect(
			screen.queryByRole("link", { name: /Source Code/i })
		).not.toBeInTheDocument();
		expect(
			screen.getByRole("navigation", { name: "Project navigation" })
		).toBeInTheDocument();
		expect(
			screen.getByRole("link", { name: /Next Project.*RepairOS/i })
		).toHaveAttribute("href", "/work/repairos");
	});

	it("renders public source and demo links only where available", () => {
		const { unmount } = render(
			<ProjectOverview params={{ projectName: "repairos" }} />
		);
		expect(screen.getByRole("link", { name: /Source Code/i })).toHaveAttribute(
			"href",
			"https://github.com/mackka2k/repairos"
		);
		unmount();
		render(<ProjectOverview params={{ projectName: "auto-aktas" }} />);
		expect(screen.getByRole("link", { name: /View Demo/i })).toHaveAttribute(
			"href",
			"https://auto-aktas-lt-demo-83ae4.web.app/"
		);
		expect(
			screen.queryByRole("link", { name: /Source Code/i })
		).not.toBeInTheDocument();
	});

	it("calls notFound when project id does not exist", () => {
		const consoleErrorSpy = jest
			.spyOn(console, "error")
			.mockImplementation(() => {});
		expect(() =>
			render(<ProjectOverview params={{ projectName: "non-existent" }} />)
		).toThrow("NEXT_NOT_FOUND");
		expect(notFound).toHaveBeenCalled();
		consoleErrorSpy.mockRestore();
	});
});
