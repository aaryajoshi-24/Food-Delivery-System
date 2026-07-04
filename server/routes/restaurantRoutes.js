const express = require("express");
const router = express.Router();
const {
  getRestaurants,
  searchRestaurants,
  getRestaurantById,
} = require("../controllers/restaurantController");

// Route mappings
router.get("/", getRestaurants);
router.get("/search", searchRestaurants);
router.get("/:id", getRestaurantById);

module.exports = router;
