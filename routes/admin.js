// routes/admin.js
const express = require("express");
const {
  adminLogin,
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
} = require("../controllers/adminController");
const { adminProtect } = require("../middleware/auth");

const router = express.Router();

router.post("/login", adminLogin);
router.get("/dashboard", adminProtect, getDashboardStats);
router.get("/orders", adminProtect, getAllOrders);
router.patch("/orders/:id/status", adminProtect, updateOrderStatus);
router.get("/users", adminProtect, getAllUsers);

module.exports = router;
