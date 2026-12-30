import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "./App";

test("renders the linear regression app", () => {
  render(<App />);
  expect(screen.getByText(/linear regression results/i)).toBeInTheDocument();
});
