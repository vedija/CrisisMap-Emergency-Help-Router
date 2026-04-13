const express = require("express");
const router = express.Router();
const db = require("../db");
const sendEmail = require("../emailService");

router.post("/", (req, res) => {

  const { type, location } = req.body;

  const query = "SELECT * FROM emergency_services WHERE type=? LIMIT 1";

  db.query(query, [type], async (err, result) => {

    if (err) return res.status(500).send(err);

    if (result.length === 0) {
      return res.send({ message: "No service found" });
    }

    const service = result[0];

    await sendEmail(service.email, type, location);

    res.send({
      message: "Emergency request sent",
      service: service.name
    });

  });

});

module.exports = router;