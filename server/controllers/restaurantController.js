const RestaurantModel = require("../models/restaurantModel");

/**
 * @desc    Get all restaurants
 * @route   GET /api/restaurants
 * @access  Public
 */
const getRestaurants = async (req, res) => {
  try {
    const restaurants = await RestaurantModel.getAll();
    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    console.error("Error in getRestaurants controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve restaurants due to server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Get single restaurant details
 * @route   GET /api/restaurants/:id
 * @access  Public
 */
const getRestaurantById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate id is integer-like
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid restaurant ID format. Must be an integer.",
      });
    }

    const restaurant = await RestaurantModel.getById(parseInt(id));

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: `Restaurant with ID ${id} was not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    console.error(`Error in getRestaurantById for ID ${req.params.id}:`, error);
    res.status(500).json({
      success: false,
      message: "Failed to retrieve restaurant details due to server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Search restaurants by name, cuisine, or description
 * @route   GET /api/restaurants/search
 * @access  Public
 */
const searchRestaurants = async (req, res) => {
  try {
    const { q } = req.query;

    if (q === undefined || q.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Search keyword query parameter 'q' is required and cannot be empty",
      });
    }

    const restaurants = await RestaurantModel.search(q.trim());
    res.status(200).json({
      success: true,
      count: restaurants.length,
      data: restaurants,
    });
  } catch (error) {
    console.error("Error in searchRestaurants controller:", error);
    res.status(500).json({
      success: false,
      message: "Failed to search restaurants due to server error",
      error: error.message,
    });
  }
};

module.exports = {
  getRestaurants,
  getRestaurantById,
  searchRestaurants,
};
