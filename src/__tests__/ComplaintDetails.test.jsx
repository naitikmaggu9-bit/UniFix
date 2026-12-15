import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import { ComplaintProvider } from "../context/ComplaintContext";
import ComplaintDetails from "../pages/ComplaintDetails";

/**
 * Helper to render ComplaintDetails for a given complaint ID route.
 */
function renderComplaintDetails(complaintId) {
  return render(
    <MemoryRouter initialEntries={[`/complaints/${complaintId}`]}>
      <ToastProvider>
        <AuthProvider>
          <ComplaintProvider>
            <Routes>
              <Route path="/complaints/:id" element={<ComplaintDetails />} />
            </Routes>
          </ComplaintProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("ComplaintDetails - Student Feedback Rating & Reopen Ticket", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // Test 1: Checks that a Resolved complaint allows submitting a 1-5 star rating and comment
  test("submits a star rating and comment on a Resolved complaint", async () => {
    // Sample complaint #8 has status "Resolved"
    renderComplaintDetails(8);

    expect(
      await screen.findByText(/Resolution Feedback & Verification/i)
    ).toBeInTheDocument();

    // Select 5 stars and add a comment
    fireEvent.click(
      screen.getByRole("button", { name: /Rate 5 out of 5 stars/i })
    );
    fireEvent.change(screen.getByLabelText(/Feedback comment/i), {
      target: { value: "Replaced quickly and cleanly." }
    });

    fireEvent.click(screen.getByRole("button", { name: /Submit Rating/i }));

    // Verify feedback summary and timeline update appear
    expect(await screen.findByText(/Rated 5 \/ 5/i)).toBeInTheDocument();
    expect(
      screen.getByText(/“Replaced quickly and cleanly\.”/i)
    ).toBeInTheDocument();
  });

  // Test 2: Checks that clicking "Not Fixed? Reopen Ticket" moves status back to Pending
  test("reopens a Resolved ticket back to Pending and records reason in timeline", async () => {
    renderComplaintDetails(8);

    expect(
      await screen.findByText(/Resolution Feedback & Verification/i)
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Not Fixed\? Reopen Ticket/i })
    );

    fireEvent.change(screen.getByLabelText(/Why are you reopening this ticket/i), {
      target: { value: "Dispenser is empty again." }
    });

    fireEvent.click(screen.getByRole("button", { name: /Confirm Reopen/i }));

    // Timeline should include the reopen note and feedback section should disappear
    expect(
      await screen.findByText(/Dispenser is empty again\./i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Resolution Feedback & Verification/i)
    ).not.toBeInTheDocument();
  });

  // Test 3: Checks that Pending complaints do not display the Resolved feedback panel
  test("does not show feedback panel for Pending complaints", async () => {
    // Sample complaint #2 has status "Pending"
    renderComplaintDetails(2);

    expect(
      await screen.findByText(/Broken ceiling fan sparking in Galileo Block 304/i)
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/Resolution Feedback & Verification/i)
    ).not.toBeInTheDocument();
  });
});
