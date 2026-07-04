const db = require("../config/db");

class RestaurantModel {
  /**
   * Fetch all restaurants from the database sorted by rating
   */
  static async getAll() {
    const query = "SELECT * FROM restaurants ORDER BY rating DESC, name ASC";
    const { rows } = await db.query(query);
    return rows;
  }

  /**
   * Fetch a single restaurant by its unique ID
   * @param {number} id 
   */
  static async getById(id) {
    const query = "SELECT * FROM restaurants WHERE id = $1";
    const { rows } = await db.query(query, [id]);
    return rows[0] || null;
  }

  /**
   * Search restaurants by name, cuisine type, or description content (case-insensitive)
   * @param {string} searchTerm 
   */
  static async search(searchTerm) {
    const query = `
      SELECT * FROM restaurants 
      WHERE name ILIKE $1 
         OR cuisine ILIKE $1 
         OR description ILIKE $1 
      ORDER BY rating DESC, name ASC
    `;
    const wildcardSearch = `%${searchTerm}%`;
    const { rows } = await db.query(query, [wildcardSearch]);
    return rows;
  }
}

module.exports = RestaurantModel;
