import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import { ComplaintProvider } from "../context/ComplaintContext";
import Complaints from "../pages/Complaints";

/**
 * Helper function to render the Complaints page wrapped with required providers.
 */
function renderComplaintsPage() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <ComplaintProvider>
            <Complaints />
          </ComplaintProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("Complaints Page - Status Filtering", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // Test 1: Checks that complaints load initially and can be filtered by "Resolved" status
  test("filters complaints when the Resolved status button is clicked", async () => {
    renderComplaintsPage();

    // Wait for initial sample complaints (page 1, sorted newest first) to finish loading
    expect(
      await screen.findByText(/Damaged classroom chairs with exposed screws/i)
    ).toBeInTheDocument();

    // Click the "Resolved" status filter chip button
    const resolvedFilterBtn = screen.getByRole("button", { name: "Resolved" });
    fireEvent.click(resolvedFilterBtn);

    // Resolved complaint should remain visible
    expect(
      screen.getByText(/Water dispenser 20L bottle empty in Central Library/i)
    ).toBeInTheDocument();

    // Pending complaint should no longer be displayed
    expect(
      screen.queryByText(/Damaged classroom chairs with exposed screws/i)
    ).not.toBeInTheDocument();
  });

  // Test 2: Checks filtering by "Pending" and resetting back to "All"
  test("filters by Pending status and restores all complaints when All is clicked", async () => {
    renderComplaintsPage();

    // Wait for sample complaints to load
    expect(
      await screen.findByText(/Damaged classroom chairs with exposed screws/i)
    ).toBeInTheDocument();

    // Click the "Pending" status filter button
    fireEvent.click(screen.getByRole("button", { name: "Pending" }));

    // Pending complaint is visible; Resolved complaint is hidden
    expect(
      screen.getByText(/Damaged classroom chairs with exposed screws/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Water dispenser 20L bottle empty in Central Library/i)
    ).not.toBeInTheDocument();

    // Click "All" to show complaints of every status again
    fireEvent.click(screen.getAllByRole("button", { name: "All" })[0]);

    expect(
      screen.getByText(/Water dispenser 20L bottle empty in Central Library/i)
    ).toBeInTheDocument();
  });
});
