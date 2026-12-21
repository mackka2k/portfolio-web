import { fireEvent, render, screen } from "@testing-library/react";
import ThemeToggle from "../ui/ThemeToggle";

const mockSetTheme = jest.fn();
let mockResolvedTheme = "dark";

jest.mock("next-themes", () => ({
	useTheme: () => ({
		resolvedTheme: mockResolvedTheme,
		setTheme: mockSetTheme,
	}),
}));

describe("ThemeToggle", () => {
	beforeEach(() => {
		mockSetTheme.mockClear();
		mockResolvedTheme = "dark";
	});

	it("switches from dark to light mode on click", () => {
		render(<ThemeToggle />);
		const button = screen.getByRole("button", {
			name: "Switch to light mode",
		});
		fireEvent.click(button);
		expect(mockSetTheme).toHaveBeenCalledWith("light");
	});

	it("switches from light to dark mode on click", () => {
		mockResolvedTheme = "light";
		render(<ThemeToggle />);
		const button = screen.getByRole("button", {
			name: "Switch to dark mode",
		});
		fireEvent.click(button);
		expect(mockSetTheme).toHaveBeenCalledWith("dark");
	});
});
