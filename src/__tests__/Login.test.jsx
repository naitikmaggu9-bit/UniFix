import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ToastProvider } from "../context/ToastContext";
import { AuthProvider } from "../context/AuthContext";
import Login from "../pages/Login";
import Navbar from "../components/Navbar";
import App from "../App";

function renderLoginPage() {
  return render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );
}

describe("Login Page - Student / Admin Role Switcher & Entry Flow", () => {
  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });

  // Test 1: Checks that opening the app shows the Login page with both role switch buttons
  test("displays the Login page on initial app load with Student and Admin switch options", () => {
    render(<App />);

    expect(screen.getByText("Sign In to UniFix")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Switch to Student/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Switch to Admin/i })
    ).toBeInTheDocument();
  });

  // Test 2: Checks switching between Student and Admin modes directly on the Login page
  test("toggles between Student and Admin mode when switch buttons are clicked", () => {
    renderLoginPage();

    const studentBtn = screen.getByRole("button", { name: /Switch to Student/i });
    const adminBtn = screen.getByRole("button", { name: /Switch to Admin/i });

    // Student is selected by default
    expect(studentBtn).toHaveAttribute("aria-pressed", "true");
    expect(adminBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByLabelText(/Student Campus Email/i)).toBeInTheDocument();

    // Switch to Admin
    fireEvent.click(adminBtn);
    expect(adminBtn).toHaveAttribute("aria-pressed", "true");
    expect(studentBtn).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByLabelText(/Administrator Email/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Sign In as Admin/i })
    ).toBeInTheDocument();

    // Switch back to Student
    fireEvent.click(studentBtn);
    expect(studentBtn).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: /Sign In as Student/i })
    ).toBeInTheDocument();
  });

  // Test 3: Checks validation when submitting Login form without an email
  test("shows validation error when email is empty", () => {
    renderLoginPage();

    fireEvent.click(
      screen.getByRole("button", { name: /Sign In as Student/i })
    );

    expect(
      screen.getByText(/Please enter your campus email address\./i)
    ).toBeInTheDocument();
  });

  // Test 4: Checks that Admin Portal link is hidden in Navbar for Student users and visible for Admin users
  test("shows Admin Portal link in Navbar only when signed in as Admin", () => {
    const { rerender } = render(
      <MemoryRouter>
        <ToastProvider>
          <AuthProvider>
            <Navbar />
          </AuthProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    // Default user is Student -> Admin Portal must be hidden
    expect(screen.queryByRole("link", { name: /Admin Portal/i })).not.toBeInTheDocument();

    // Now store Admin user and remount AuthProvider + Navbar
    localStorage.setItem(
      "unifix_auth_user_v2",
      JSON.stringify({ name: "Dr. Sandeep Chauhan", email: "admin@chitkara.edu.in", role: "admin" })
    );
    rerender(
      <MemoryRouter>
        <ToastProvider>
          <AuthProvider key="admin-session">
            <Navbar />
          </AuthProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: /Admin Portal/i })).toBeInTheDocument();
  });

  // Test 5: Checks that the Dark Mode toggle button in Navbar updates data-theme and localStorage
  test("toggles dark mode from the Navbar button", () => {
    document.documentElement.removeAttribute("data-theme");
    render(
      <MemoryRouter>
        <ToastProvider>
          <AuthProvider>
            <Navbar />
          </AuthProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    const themeBtn = screen.getByRole("button", { name: /Toggle dark mode/i });
    fireEvent.click(themeBtn);

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("unifix_theme")).toBe("dark");

    fireEvent.click(themeBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBeNull();
    expect(localStorage.getItem("unifix_theme")).toBe("light");
  });
});
