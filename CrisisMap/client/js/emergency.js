
// function initMap(lat, lng) {

//     const map = L.map('map').setView([lat, lng], 15);

//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//         attribution: '© OpenStreetMap'
//     }).addTo(map);

//     L.marker([lat, lng])
//         .addTo(map)
//         .bindPopup("You are here")
//         .openPopup();
// }

// navigator.geolocation.getCurrentPosition(

//     function(position) {

//         const lat = position.coords.latitude;
//         const lng = position.coords.longitude;

//         initMap(lat, lng);

//     },

//     function(error) {

//         // If location blocked, show default location
//         console.log("Location blocked, using default");

//         initMap(18.5204, 73.8567); // Pune location

//     }

// );
// Initialize map
const map = L.map("map").setView([20.5937, 78.9629], 5);

// OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

// Get victim location
navigator.geolocation.getCurrentPosition((position) => {

  const victimLat = position.coords.latitude;
  const victimLng = position.coords.longitude;

  const victimLocation = [victimLat, victimLng];

  // Victim marker
  const victimMarker = L.marker(victimLocation)
    .addTo(map)
    .bindPopup("Victim Location 📍")
    .openPopup();

  map.setView(victimLocation, 14);

  // Fake nearest hospital (for demo)
  const hospitalLocation = [
    victimLat + 0.01,
    victimLng + 0.01
  ];

  const hospitalMarker = L.marker(hospitalLocation)
    .addTo(map)
    .bindPopup("Nearest Hospital 🏥");

  // Draw route line
  const route = L.polyline(
    [hospitalLocation, victimLocation],
    { color: "red" }
  ).addTo(map);

  // Ambulance marker
  const ambulanceIcon = L.icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2967/2967350.png",
    iconSize: [40, 40]
  });

  const ambulance = L.marker(hospitalLocation, {
    icon: ambulanceIcon
  }).addTo(map);

  // Animate ambulance movement
  let progress = 0;

  const interval = setInterval(() => {

    progress += 0.02;

    const lat =
      hospitalLocation[0] +
      (victimLocation[0] - hospitalLocation[0]) * progress;

    const lng =
      hospitalLocation[1] +
      (victimLocation[1] - hospitalLocation[1]) * progress;

    ambulance.setLatLng([lat, lng]);

    if (progress >= 1) {
      clearInterval(interval);
      ambulance.bindPopup("Ambulance arrived 🚑").openPopup();
    }

  }, 500);

});