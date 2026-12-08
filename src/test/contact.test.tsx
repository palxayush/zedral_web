import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { expect, it } from "vitest";
import ContactUs from "@/pages/ContactUs";

it("validates an empty contact form before sending", async () => {
  render(<HelmetProvider><MemoryRouter><ContactUs /></MemoryRouter></HelmetProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
  expect(await screen.findByText("Name is required")).toBeVisible();
  expect(screen.getByText("Please enter a valid email address")).toBeVisible();
});
