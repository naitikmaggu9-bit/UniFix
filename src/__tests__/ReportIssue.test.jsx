import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import { ComplaintProvider } from "../context/ComplaintContext";
import ReportIssue from "../pages/ReportIssue";

/**
 * Helper function to render ReportIssue with all required React Context providers
 * and a router, matching how the component is used in the real application.
 */
function renderReportIssue() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <ComplaintProvider>
            <ReportIssue />
          </ComplaintProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("ReportIssue Page - Form Rendering and Validation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // Test 1: Checks that the complaint form renders its heading, inputs, and Next button
  test("renders the complaint form with title, category, priority fields and Next button", () => {
    renderReportIssue();

    expect(screen.getByText("Report a Campus Grievance")).toBeInTheDocument();
    expect(screen.getByLabelText(/Issue Title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Campus Category/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Urgency \/ Priority/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Next: Add Details & Location/i })
    ).toBeInTheDocument();
  });

  // Test 2: Checks Step 1 validation when the Issue Title is left empty
  test("shows validation error if user clicks Next without entering an issue title", () => {
    renderReportIssue();

    const nextButton = screen.getByRole("button", {
      name: /Next: Add Details & Location/i
    });
    fireEvent.click(nextButton);

    expect(screen.getByText(/Issue title is required\./i)).toBeInTheDocument();
  });

  // Test 3: Checks Step 1 validation when the Issue Title is shorter than 6 characters
  test("shows validation error when issue title is shorter than 6 characters", () => {
    renderReportIssue();

    const titleInput = screen.getByLabelText(/Issue Title/i);
    fireEvent.change(titleInput, { target: { value: "WiFi" } });

    const nextButton = screen.getByRole("button", {
      name: /Next: Add Details & Location/i
    });
    fireEvent.click(nextButton);

    expect(
      screen.getByText(/Title must be at least 6 characters\./i)
    ).toBeInTheDocument();
  });

  // Test 4: Checks button click navigation to Step 2 and Step 2 field validation
  test("moves to Step 2 with valid title and validates location and description", () => {
    renderReportIssue();

    // Fill a valid Step 1 title and proceed
    const titleInput = screen.getByLabelText(/Issue Title/i);
    fireEvent.change(titleInput, {
      target: { value: "Broken projector in Galileo Block" }
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Next: Add Details & Location/i })
    );

    // Verify Step 2 heading is now displayed
    expect(
      screen.getByText(/Step 2: Location, Description & Evidence/i)
    ).toBeInTheDocument();

    // Try advancing from Step 2 without filling location or description
    fireEvent.click(
      screen.getByRole("button", { name: /Next: Review & Submit/i })
    );

    expect(
      screen.getByText(/Campus block or room location is required\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Detailed issue description is required\./i)
    ).toBeInTheDocument();
  });
});
