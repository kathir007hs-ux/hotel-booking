
const API_BASE_URL = window.LUXORA_API_BASE_URL || "http://localhost:8081/api";

async function readResponse(response) {
  const body = await response.text();
  if (!body.trim()) return null;

  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`Backend returned invalid JSON (HTTP ${response.status}).`);
  }
}

document.querySelectorAll(".toggle-password").forEach(button => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);

    input.type = input.type === "password" ? "text" : "password";
    button.textContent = input.type === "password" ? "Show" : "Hide";
  });
});

document.getElementById("adminLoginForm").addEventListener("submit", async event => {
  event.preventDefault();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;
  const message = document.getElementById("authMessage");

  message.textContent = "Verifying administrator...";
  message.className = "auth-message";

  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await readResponse(response);

    if (!response.ok) {
      throw new Error(
        data?.message || `Admin login failed (HTTP ${response.status}).`
      );
    }

    if (!data?.token) {
      throw new Error("The backend did not return an authentication token.");
    }

    if (String(data.role).toUpperCase() !== "ADMIN") {
      throw new Error("Access denied. Administrator account required.");
    }

    sessionStorage.setItem("luxoraAdminToken", data.token);

    message.textContent = "Admin login successful.";
    message.className = "auth-message success";

    window.location.href = "admin-dashboard.html";

  } catch (error) {
    message.textContent = error.message;
    message.className = "auth-message error";
  }
});
