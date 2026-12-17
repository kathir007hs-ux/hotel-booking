const backendOrigin = "http://localhost:8081";
const devServerPorts = ["3000", "5500"];

if (window.location.protocol === "file:") {
  const page = window.location.pathname.split("/").pop() || "index.html";
  window.location.replace(
    `${backendOrigin}/${encodeURIComponent(page)}${window.location.search}${window.location.hash}`
  );
}

window.LUXORA_API_BASE_URL = devServerPorts.includes(window.location.port)
  ? `${backendOrigin}/api`
  : `${window.location.origin}/api`;
