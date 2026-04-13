document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token");
  const path = window.location.pathname;

  // Pages that logged-in users should NOT see (redirect to dashboard)
  const isPublicPage =
    path.endsWith("/") ||
    path.endsWith("index.html") ||
    path.endsWith("login.html") ||
    path.endsWith("register.html");

  // Pages that require login
  const isProtectedPage =
    path.endsWith("dashboard.html") ||
    path.endsWith("emergency.html");

  if (token && isPublicPage) {
    // Already logged in — skip login/register, go straight to dashboard
    window.location.href = "dashboard.html";
  } else if (!token && isProtectedPage) {
    // Not logged in — protect the dashboard/emergency pages
    window.location.href = "login.html";
  }
});

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  window.location.href = "index.html";
}
