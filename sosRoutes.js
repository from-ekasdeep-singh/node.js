const express = require("express");
const router = express.Router();
const { sendSOS, getHistory } = require("../controllers/soscontroller");

router.post("/send", sendSOS);
router.get("/history", getHistory);

module.exports = router;

