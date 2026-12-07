import pool from "../config/database";

export const getAllListings = async () => {
  const query = `
        SELECT
            l.id,
            l.title,
            l.description,
            l.price,
            l.location,
            l.condition,
            l.created_at,

            json_build_object(
                'id', c.id,
                'name', c.name,
                'slug', c.slug
            ) AS category,

            li.image_url

        FROM listings l

        INNER JOIN categories c
            ON l.category_id = c.id

        LEFT JOIN LATERAL (
            SELECT image_url
            FROM listing_images
            WHERE listing_id = l.id
            ORDER BY is_primary DESC, display_order ASC
            LIMIT 1
        ) li ON TRUE

        WHERE l.status = 'active'

        ORDER BY l.created_at DESC

        LIMIT 20;
    `;

  const result = await pool.query(query);

  return result.rows;
};
