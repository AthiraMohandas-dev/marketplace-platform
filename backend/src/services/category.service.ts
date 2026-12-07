import pool from "../config/database";

export const getAllCategories = async () => {
  const query = `
        SELECT id, name, slug, image_url
        FROM categories
        ORDER BY id ASC
    `;

  const result = await pool.query(query);

  return result.rows;
};
