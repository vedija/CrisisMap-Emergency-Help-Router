const db = require("./db");
const { sendAlertEmail } = require("./emailService");

const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

// ─── Socket.IO connection ───────────────────────────────────────────────────
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  socket.on("disconnect", () => console.log("Client disconnected:", socket.id));
});

// ─── Helper: reverse geocode via Nominatim ───────────────────────────────────
async function reverseGeocode(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`;
    const resp = await fetch(url, { headers: { "User-Agent": "CrisisMapApp/1.0" } });
    const data = await resp.json();
    return data.display_name || `Lat ${lat}, Lng ${lng}`;
  } catch (e) {
    return `Lat ${lat}, Lng ${lng}`;
  }
}

// ─── Helper: simulate vehicle moving from service → victim in 30 steps ───────
function simulateVehicle(socketId, fromLat, fromLng, toLat, toLng) {
  const TOTAL_STEPS = 30;
  const INTERVAL_MS = 2000; // 2s per step → ~60s journey
  let step = 0;

  const interval = setInterval(() => {
    step++;
    const progress = step / TOTAL_STEPS;
    const lat = fromLat + (toLat - fromLat) * progress;
    const lng = fromLng + (toLng - fromLng) * progress;
    const arrived = step >= TOTAL_STEPS;

    io.to(socketId).emit("vehicle-update", {
      lat, lng, step, totalSteps: TOTAL_STEPS, arrived
    });

    if (arrived) clearInterval(interval);
  }, INTERVAL_MS);
}

// ─── REGISTER ────────────────────────────────────────────────────────────────
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;

  const checkUserQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkUserQuery, [email], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const insertUserQuery = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(insertUserQuery, [name, email, password], (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      const token = Buffer.from(email).toString("base64");
      res.json({ message: "Registration successful", token });
    });
  });
});

// ─── LOGIN ───────────────────────────────────────────────────────────────────
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  const query = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });

    if (results.length === 0) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = Buffer.from(email).toString("base64");
    res.json({
      message: "Login successful",
      token,
      name: results[0].name
    });
  });
});

// ─── EMERGENCY ───────────────────────────────────────────────────────────────
app.post("/api/emergency", (req, res) => {
  const { type, location, victimName: clientVictimName, socketId } = req.body;

  console.log("Emergency received:", type, location);

  if (!location || !location.lat || !location.lng) {
    return res.status(400).json({ error: "Location is required" });
  }

  const query = `
    SELECT *,
    ( 3959 * acos( cos( radians(?) ) * cos( radians( lat ) ) * cos( radians( lng ) - radians(?) ) + sin( radians(?) ) * sin( radians( lat ) ) ) ) AS distance
    FROM emergency_services
    WHERE type=?
    ORDER BY distance
    LIMIT 1;
  `;

  db.query(query, [location.lat, location.lng, location.lat, type], async (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.length === 0) {
      return res.json({ message: "No service found nearby." });
    }

    const service = result[0];
    const distanceStr = service.distance.toFixed(2) + " miles away";

    try {
      // 1. Resolve victim name
      let victimName = clientVictimName || "Unknown User";
      if (!clientVictimName) {
        const token = req.headers.authorization;
        if (token) {
          try {
            const userEmail = Buffer.from(token, "base64").toString("utf-8");
            const [rows] = await db.promise().query("SELECT name FROM users WHERE email = ?", [userEmail]);
            if (rows.length > 0) victimName = rows[0].name;
          } catch (lookupErr) {
            console.warn("Could not look up victim name:", lookupErr.message);
          }
        }
      }

      // 2. Reverse geocode for human-readable location
      const placeAddress = await reverseGeocode(location.lat, location.lng);

      // 3. Send styled alert email to nearest station
      await sendAlertEmail(victimName, location, distanceStr, type, service.email, placeAddress);
      console.log(`[${type}] Alert sent to ${service.name} (${service.email}) for victim: ${victimName}`);

      // 4. Send HTTP response immediately
      res.json({
        message: "Emergency request sent successfully",
        service: service.name,
        serviceAddress: service.address,
        distanceStr: distanceStr,
        serviceLocation: { lat: service.lat, lng: service.lng }
      });

      // 5. Start real-time vehicle simulation via socket
      if (socketId) {
        simulateVehicle(
          socketId,
          parseFloat(service.lat), parseFloat(service.lng),
          location.lat, location.lng
        );
      }

    } catch (error) {
      console.error("Error processing emergency:", error);
      res.status(500).json({ error: "Failed to process emergency request" });
    }
  });
});

// ─── Start ───────────────────────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
