// ─── Socket.IO Setup ──────────────────────────────────────────────────────────
const socket = io("http://localhost:5000");

// ─── Show logged-in user name ────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  const name = localStorage.getItem("userName");
  const el = document.getElementById("welcomeMsg");
  if (name && el) el.textContent = `👋 Welcome, ${name}`;
});

// ─── Map State ───────────────────────────────────────────────────────────────
let map;
let userLocation  = {};
let userMarker;
let vehicleMarker;
let routeLine;

// Custom vehicle icon
const vehicleIcon = L.divIcon({
  className: "",
  html: `<div style="
    font-size: 2rem;
    filter: drop-shadow(0 2px 6px rgba(0,0,0,0.4));
    animation: pulse 1.2s infinite;
  ">🚨</div>`,
  iconSize:   [40, 40],
  iconAnchor: [20, 20],
});

// ─── Real-Time Vehicle Updates ───────────────────────────────────────────────
socket.on("vehicle-update", (data) => {
  const { lat, lng, step, totalSteps, arrived } = data;
  const secondsLeft = (totalSteps - step) * 2;

  // Move vehicle marker
  if (vehicleMarker) {
    vehicleMarker.setLatLng([lat, lng]);
  }

  // Update route line from vehicle current pos to user
  if (routeLine && userLocation.lat) {
    routeLine.setLatLngs([
      [lat, lng],
      [userLocation.lat, userLocation.lng]
    ]);
  }

  // Update ETA in status popup
  const statusMsg = document.getElementById("statusMessage");
  if (statusMsg) {
    const etaText = arrived
      ? `<span style="color:#2ecc71; font-size:1.1rem;">✅ Help has arrived!</span>`
      : `<span style="color:#ff6b6b;">🕐 ETA: ~${secondsLeft} seconds</span>`;

    const baseText = statusMsg.getAttribute("data-base") || statusMsg.innerHTML;
    if (!statusMsg.getAttribute("data-base")) {
      statusMsg.setAttribute("data-base", baseText);
    }
    statusMsg.innerHTML = statusMsg.getAttribute("data-base") + `<br><br>${etaText}`;
  }
});

// ─── Trigger Emergency ───────────────────────────────────────────────────────
async function triggerEmergency(type) {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  navigator.geolocation.getCurrentPosition(async function (position) {
    userLocation = {
      lat: position.coords.latitude,
      lng: position.coords.longitude
    };

    try {
      const response = await fetch("http://localhost:5000/api/emergency", {
        method: "POST",
        headers: {
          "Content-Type":  "application/json",
          "Authorization": localStorage.getItem("token") || ""
        },
        body: JSON.stringify({
          type,
          location:   userLocation,
          victimName: localStorage.getItem("userName") || "",
          socketId:   socket.id        // ← send socket ID so server knows who to emit to
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Hide buttons, show status popup
        document.querySelector(".emergency-buttons").style.display = "none";
        document.querySelector(".subtitle").style.display = "none";

        const popup    = document.getElementById("statusPopup");
        const statusMsg = document.getElementById("statusMessage");
        popup.style.display = "block";

        const baseHTML = `Your help is on the way!<br>
          <strong>${data.service}</strong> is assisting you.<br>
          <small>${data.serviceAddress}</small><br>
          <em>Distance: ${data.distanceStr}</em>`;
        statusMsg.innerHTML = baseHTML;
        statusMsg.setAttribute("data-base", baseHTML);

        // Initialise map
        const mapContainer = document.getElementById("mapContainer");
        mapContainer.style.display = "block";

        if (!map) {
          map = L.map("map").setView([userLocation.lat, userLocation.lng], 14);
          L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
            attribution: "© OpenStreetMap contributors, © CARTO"
          }).addTo(map);
        } else {
          map.setView([userLocation.lat, userLocation.lng], 14);
          if (vehicleMarker) map.removeLayer(vehicleMarker);
          if (routeLine)     map.removeLayer(routeLine);
        }

        // User marker (pulsing dot)
        if (userMarker) {
          userMarker.setLatLng([userLocation.lat, userLocation.lng]);
        } else {
          userMarker = L.circleMarker([userLocation.lat, userLocation.lng], {
            radius:      10,
            fillColor:   "#3498db",
            color:       "#fff",
            weight:      3,
            fillOpacity: 1
          }).addTo(map).bindPopup("📍 Your Location").openPopup();
        }

        // Vehicle marker starts at the service location
        vehicleMarker = L.marker(
          [data.serviceLocation.lat, data.serviceLocation.lng],
          { icon: vehicleIcon }
        ).addTo(map)
          .bindPopup(`🚨 ${data.service} is on the way!`);

        // Route line (dashed, will update as vehicle moves)
        routeLine = L.polyline(
          [
            [data.serviceLocation.lat, data.serviceLocation.lng],
            [userLocation.lat, userLocation.lng]
          ],
          { color: "#ff4757", dashArray: "10, 8", weight: 3, opacity: 0.8 }
        ).addTo(map);

        // Fit both markers in view
        map.fitBounds(routeLine.getBounds(), { padding: [60, 60] });

      } else {
        alert("Failed to send emergency request: " + (data.message || data.error));
      }

    } catch (error) {
      console.error(error);
      alert("Error sending emergency request. Please call emergency services directly!");
    }

  }, function () {
    alert("Unable to retrieve your location. Please allow location access.");
  });
}

// ─── Logout ───────────────────────────────────────────────────────────────────
function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  window.location.href = "index.html";
}