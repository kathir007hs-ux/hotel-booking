
(() => {
    const LOCAL_API =
        "http://localhost:8081/api";

    const PRODUCTION_API =
        "https://hotel-booking-6-an3h.onrender.com/api";

    const isLocal =
        ["localhost", "127.0.0.1"].includes(window.location.hostname);

    window.LUXORA_API_BASE_URL =
        isLocal ? LOCAL_API : PRODUCTION_API;
})();
