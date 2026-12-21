import { fireEvent, render, screen } from "@testing-library/react";
import ErrorBoundary from "../ErrorBoundary";

const ThrowingComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
	if (shouldThrow) {
		throw new Error("Test crash");
	}
	return <div>Recovered content</div>;
};

describe("ErrorBoundary", () => {
	let consoleErrorSpy: jest.SpyInstance;

	beforeEach(() => {
		consoleErrorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
	});

	afterEach(() => {
		consoleErrorSpy.mockRestore();
	});

	it("renders children when there is no error", () => {
		render(
			<ErrorBoundary>
				<ThrowingComponent shouldThrow={false} />
			</ErrorBoundary>
		);
		expect(screen.getByText("Recovered content")).toBeInTheDocument();
	});

	it("renders default fallback UI and resets error state on retry", () => {
		let shouldThrow = true;
		const DynamicChild = () => <ThrowingComponent shouldThrow={shouldThrow} />;

		render(
			<ErrorBoundary>
				<DynamicChild />
			</ErrorBoundary>
		);

		expect(screen.getByRole("alert")).toBeInTheDocument();
		expect(screen.getByText("Something went wrong")).toBeInTheDocument();
		expect(screen.getByText("Test crash")).toBeInTheDocument();

		shouldThrow = false;
		fireEvent.click(screen.getByRole("button", { name: "Try again" }));

		expect(screen.getByText("Recovered content")).toBeInTheDocument();
	});

	it("renders custom fallback when provided", () => {
		render(
			<ErrorBoundary
				fallback={(error, reset) => (
					<div>
						<span>Custom: {error.message}</span>
						<button type="button" onClick={reset}>
							Reset
						</button>
					</div>
				)}
			>
				<ThrowingComponent shouldThrow={true} />
			</ErrorBoundary>
		);

		expect(screen.getByText("Custom: Test crash")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
	});
});
