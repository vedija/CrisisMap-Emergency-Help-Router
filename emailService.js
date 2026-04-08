const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "hrishitaghorpade01@gmail.com",
    pass: "hqdj jjpl wbxi ltii"
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// Helper: build a styled HTML alert email for any emergency type
// ─────────────────────────────────────────────────────────────────────────────
const TYPE_CONFIG = {
  Medical: {
    emoji:       "🚑",
    label:       "Emergency Medical Alert",
    subLabel:    "Immediate Medical Assistance Required",
    accentColor: "#ff3b3b",
    teamLabel:   "Emergency Response Team",
    rowIcon:     "🏥",
    rowKey:      "Distance to Hospital",
  },
  Police: {
    emoji:       "🚔",
    label:       "Police Emergency Alert",
    subLabel:    "Immediate Police Response Required",
    accentColor: "#1a3a6b",
    teamLabel:   "Police Dispatch Team",
    rowIcon:     "🚔",
    rowKey:      "Distance to Police Station",
  },
  Fire: {
    emoji:       "🔥",
    label:       "Fire Emergency Alert",
    subLabel:    "Immediate Fire Brigade Response Required",
    accentColor: "#e85d04",
    teamLabel:   "Fire Brigade Response Team",
    rowIcon:     "🚒",
    rowKey:      "Distance to Fire Station",
  },
  Accident: {
    emoji:       "🚗",
    label:       "Road Accident Alert",
    subLabel:    "Immediate Accident Response Required",
    accentColor: "#f4a100",
    teamLabel:   "Accident Response Team",
    rowIcon:     "🚑",
    rowKey:      "Distance to Response Unit",
  },
  Earthquake: {
    emoji:       "🌍",
    label:       "Earthquake Emergency Alert",
    subLabel:    "Immediate Disaster Response Required",
    accentColor: "#6d4c41",
    teamLabel:   "Disaster Response Team",
    rowIcon:     "🏚️",
    rowKey:      "Distance to Relief Center",
  },
  Fighting: {
    emoji:       "⚠️",
    label:       "Civil Disturbance Alert",
    subLabel:    "Immediate Police Intervention Required",
    accentColor: "#7b2d8b",
    teamLabel:   "Police Dispatch Team",
    rowIcon:     "🚔",
    rowKey:      "Distance to Police Station",
  },
};

function buildAlertEmail(victimName, location, distanceStr, type, placeAddress) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG["Medical"];

  const now = new Date();
  const timestamp = now.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const locationDisplay = placeAddress || `Lat ${location.lat}, Lng ${location.lng}`;
  const mapsLink = `https://maps.google.com/?q=${location.lat},${location.lng}`;
  const accent = cfg.accentColor;
  const lightBg = accent + "14"; // very light tint for warning strip

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${cfg.label}</title>
</head>
<body style="margin:0; padding:2rem; background:#f5f5f5; font-family:'Helvetica Neue',Arial,sans-serif;">

  <div style="max-width:580px; margin:0 auto;">

    <!-- EMAIL CARD -->
    <div style="background:#ffffff; border-radius:2px; overflow:hidden; box-shadow:0 0 0 1px #e0e0e0, 8px 8px 0 0 ${accent};">

      <!-- Header -->
      <div style="background:${accent}; padding:1.4rem 2rem; display:flex; align-items:center; gap:1rem;">
        <div style="font-size:1.6rem; flex-shrink:0;">${cfg.emoji}</div>
        <div>
          <div style="font-family:'Helvetica Neue',Arial,sans-serif; font-size:1.05rem; font-weight:800; color:#fff; letter-spacing:0.06em; text-transform:uppercase;">
            ${cfg.label}
          </div>
          <div style="font-size:0.65rem; color:rgba(255,255,255,0.75); letter-spacing:0.15em; margin-top:2px;">
            ${cfg.subLabel}
          </div>
        </div>
      </div>

      <!-- Priority bar -->
      <div style="background:#1a1a1a; padding:0.5rem 2rem; display:flex; align-items:center; justify-content:space-between;">
        <span style="font-size:0.6rem; letter-spacing:0.18em; color:${accent}; text-transform:uppercase; font-family:monospace;">
          ⬥ Priority: Critical
        </span>
        <span style="font-size:0.6rem; color:#666; letter-spacing:0.1em; font-family:monospace;">
          ${timestamp}
        </span>
      </div>

      <!-- Body -->
      <div style="padding:2rem; font-family:'Helvetica Neue',Arial,sans-serif;">

        <div style="font-size:0.72rem; color:#888; letter-spacing:0.12em; text-transform:uppercase; margin-bottom:0.8rem; font-family:monospace;">
          To the ${cfg.teamLabel},
        </div>

        <div style="font-size:0.88rem; color:#1a1a1a; line-height:1.7; margin-bottom:1.8rem; border-left:3px solid ${accent}; padding-left:0.9rem;">
          An emergency has been reported via CrisisMap. Please dispatch
          assistance immediately. Details of the victim are listed below.
        </div>

        <!-- Data rows -->
        <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border:1px solid #e8e8e8; border-radius:2px; overflow:hidden; margin-bottom:1.8rem;">
          <!-- Victim Name -->
          <tr>
            <td style="padding:0.9rem 1.1rem; background:#fff; border-bottom:1px solid #e8e8e8; vertical-align:top; width:30px; font-size:1rem;">
              👤
            </td>
            <td style="padding:0.9rem 1.1rem; background:#fff; border-bottom:1px solid #e8e8e8; vertical-align:top;">
              <div style="font-size:0.58rem; letter-spacing:0.18em; text-transform:uppercase; color:#999; margin-bottom:0.25rem; font-family:monospace;">Victim Name</div>
              <div style="font-size:0.88rem; color:#111; font-weight:500;">${victimName}</div>
            </td>
          </tr>
          <!-- Victim Location -->
          <tr>
            <td style="padding:0.9rem 1.1rem; background:#fff; border-bottom:1px solid #e8e8e8; vertical-align:top; width:30px; font-size:1rem;">
              📍
            </td>
            <td style="padding:0.9rem 1.1rem; background:#fff; border-bottom:1px solid #e8e8e8; vertical-align:top;">
              <div style="font-size:0.58rem; letter-spacing:0.18em; text-transform:uppercase; color:#999; margin-bottom:0.25rem; font-family:monospace;">Victim Location</div>
              <div style="font-size:0.88rem; color:#111; font-weight:500;">
                <a href="${mapsLink}" style="color:#111; text-decoration:underline;">${locationDisplay}</a>
              </div>
            </td>
          </tr>
          <!-- Distance -->
          <tr>
            <td style="padding:0.9rem 1.1rem; background:#fff; vertical-align:top; width:30px; font-size:1rem;">
              ${cfg.rowIcon}
            </td>
            <td style="padding:0.9rem 1.1rem; background:#fff; vertical-align:top;">
              <div style="font-size:0.58rem; letter-spacing:0.18em; text-transform:uppercase; color:#999; margin-bottom:0.25rem; font-family:monospace;">${cfg.rowKey}</div>
              <div style="font-size:0.88rem; color:${accent}; font-weight:500;">${distanceStr}</div>
            </td>
          </tr>
        </table>

        <!-- Warning strip -->
        <div style="background:${lightBg}; border:1px solid ${accent}55; border-radius:2px; padding:1rem 1.1rem; margin-bottom:1.8rem; font-size:0.75rem; color:${accent}; line-height:1.5;">
          ⚠️ Please respond <strong>immediately</strong>. This alert was
          auto-generated by the CrisisMap emergency response system. Do not reply to
          this email — contact the on-call dispatcher directly.
        </div>

        <!-- Footer -->
        <div style="border-top:1px solid #ebebeb; padding-top:1.2rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
          <span style="font-family:'Helvetica Neue',Arial,sans-serif; font-size:0.7rem; font-weight:800; color:#1a1a1a; letter-spacing:0.1em; text-transform:uppercase;">
            CrisisMap App
          </span>
          <span style="font-size:0.6rem; color:#bbb; letter-spacing:0.08em; font-family:monospace;">
            Auto-generated alert &middot; Do not ignore
          </span>
        </div>

      </div>
    </div>

  </div>

</body>
</html>
`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Plain-text email to the nearest service center (all types)
// ─────────────────────────────────────────────────────────────────────────────
function sendEmergencyEmail(to, type, location) {
  const mailOptions = {
    from: transporter.options.auth.user,
    to: to,
    subject: "🚨 Emergency Alert",
    text: `
Emergency Type: ${type}

Victim Location:
https://maps.google.com/?q=${location.lat},${location.lng}

Please respond immediately.
`
  };
  return transporter.sendMail(mailOptions);
}

// ─────────────────────────────────────────────────────────────────────────────
// Styled HTML alert emails — one per emergency type
// ─────────────────────────────────────────────────────────────────────────────
const SUBJECT = {
  Medical:    "🚨 Emergency Medical Alert — Immediate Assistance Required",
  Police:     "🚔 Police Emergency Alert — Immediate Response Required",
  Fire:       "🔥 Fire Emergency Alert — Immediate Response Required",
  Accident:   "🚗 Road Accident Alert — Immediate Response Required",
  Earthquake: "🌍 Earthquake Emergency Alert — Disaster Response Required",
  Fighting:   "⚠️ Civil Disturbance Alert — Immediate Intervention Required",
};

function sendAlertEmail(victimName, location, distanceStr, type, recipientEmail, placeAddress) {
  const htmlBody = buildAlertEmail(victimName, location, distanceStr, type, placeAddress);
  const mailOptions = {
    from: transporter.options.auth.user,
    to: recipientEmail,
    subject: SUBJECT[type] || "🚨 Emergency Alert — Immediate Response Required",
    html: htmlBody,
  };
  return transporter.sendMail(mailOptions);
}

// Keep old function name as alias for backward compatibility
function sendMedicalAlertEmail(victimName, location, distanceStr) {
  return sendAlertEmail(victimName, location, distanceStr, "Medical", transporter.options.auth.user);
}

module.exports = { sendEmergencyEmail, sendMedicalAlertEmail, sendAlertEmail };