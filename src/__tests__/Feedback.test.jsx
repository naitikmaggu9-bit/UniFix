import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import Feedback from "../pages/Feedback";

function renderFeedbackPage() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Feedback />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("Feedback Page - Student Views & Upgrade Suggestions", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // Test 1: Checks that the Feedback page renders the form, toggle buttons, and initial student reviews
  test("renders feedback form and recent student reviews", () => {
    renderFeedbackPage();

    expect(
      screen.getByText("Campus Facility & Work Feedback")
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Facility \/ Service Area/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Yes, Liked It/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Needs Upgrade/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Turing Block washroom taps were unclogged/i)
    ).toBeInTheDocument();
  });

  // Test 2: Checks validation when submitting without sharing views
  test("shows validation error when views field is empty or too short", () => {
    renderFeedbackPage();

    fireEvent.click(screen.getByRole("button", { name: /Submit Feedback/i }));

    expect(
      screen.getByText(/Please share your views on the work or facility/i)
    ).toBeInTheDocument();
  });

  // Test 3: Checks submitting student feedback with upgrade suggestion adds it to the list
  test("submits feedback with liked toggle, rating, views, and upgrade suggestion", () => {
    renderFeedbackPage();

    fireEvent.change(screen.getByLabelText(/Facility \/ Service Area/i), {
      target: { value: "Classrooms & Labs" }
    });
    fireEvent.click(screen.getByRole("button", { name: /Needs Upgrade/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /Rate 4 out of 5 stars/i })
    );
    fireEvent.change(screen.getByLabelText(/Your Views on the Work/i), {
      target: { value: "Lab computers work well after the recent repair." }
    });
    fireEvent.change(screen.getByLabelText(/Upgradation Needed/i), {
      target: { value: "Please install brighter LED projectors in Lab 2." }
    });

    fireEvent.click(screen.getByRole("button", { name: /Submit Feedback/i }));

    expect(
      screen.getByText(/Lab computers work well after the recent repair\./i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Please install brighter LED projectors in Lab 2\./i)
    ).toBeInTheDocument();
  });
});
