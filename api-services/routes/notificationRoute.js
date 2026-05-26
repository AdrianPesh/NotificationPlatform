const notificationController = require("../controllers/notificationController");

const authMiddleWare = require("../middleware/authMiddleware");
const express = require("express");

const router = express.Router();

router.post("/create",authMiddleWare,notificationController.addNotification);

module.exports = router;