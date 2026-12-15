import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import { ComplaintProvider, useComplaints } from "../context/ComplaintContext";
import ComplaintCard from "../components/ComplaintCard";

/**
 * Small wrapper that reads the first complaint from ComplaintContext
 * so Upvote button clicks update live state just like in the app.
 */
function LiveComplaintCardWrapper({ onQuickView }) {
  const { complaints, loading } = useComplaints();
  if (loading || complaints.length === 0) {
    return <div>Loading...</div>;
  }
  return <ComplaintCard complaint={complaints[0]} onQuickView={onQuickView} />;
}

function renderComplaintCard(onQuickView = jest.fn()) {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <ComplaintProvider>
            <LiveComplaintCardWrapper onQuickView={onQuickView} />
          </ComplaintProvider>
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("ComplaintCard Component - Rendering and Button Clicks", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  // Test 1: Checks that clicking the Upvote button increments the upvote count
  test("increments upvote count when the Upvote button is clicked", async () => {
    renderComplaintCard();

    // Wait for the first sample complaint card to load (initial upvotes = 24)
    expect(
      await screen.findByText(/Wi-Fi disconnecting frequently in Hostel Block 3/i)
    ).toBeInTheDocument();

    const upvoteButton = screen.getByRole("button", { name: /Upvote/i });
    expect(upvoteButton).toHaveTextContent("24");
    expect(upvoteButton).toHaveAttribute("aria-pressed", "false");

    // Click the Upvote button and verify count updates from 24 to 25
    fireEvent.click(upvoteButton);

    await waitFor(() => {
      expect(upvoteButton).toHaveTextContent("25");
      expect(upvoteButton).toHaveAttribute("aria-pressed", "true");
    });
  });

  // Test 2: Checks that clicking the Quick View button triggers the onQuickView callback
  test("calls onQuickView handler when Quick View button is clicked", async () => {
    const handleQuickView = jest.fn();
    renderComplaintCard(handleQuickView);

    expect(
      await screen.findByText(/Wi-Fi disconnecting frequently in Hostel Block 3/i)
    ).toBeInTheDocument();

    const quickViewBtn = screen.getByRole("button", { name: /Quick View/i });
    fireEvent.click(quickViewBtn);

    expect(handleQuickView).toHaveBeenCalledTimes(1);
    expect(handleQuickView).toHaveBeenCalledWith(
      expect.objectContaining({
        title: "Wi-Fi disconnecting frequently in Hostel Block 3"
      })
    );
  });
});
