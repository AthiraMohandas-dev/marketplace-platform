import pool from "../config/database";

export const addFavorite = async (userId: string, listingId: string) => {
  // Check whether listing exists and is active
  const listing = await pool.query(
    `SELECT id FROM listings
         WHERE id = $1 AND status = 'active'`,
    [listingId],
  );

  if (listing.rowCount === 0) {
    throw new Error("LISTING_NOT_FOUND");
  }

  const query = `
        INSERT INTO favorites (user_id, listing_id)
        VALUES ($1, $2)
        ON CONFLICT (user_id, listing_id) DO NOTHING
        RETURNING id, user_id, listing_id, created_at
    `;

  const result = await pool.query(query, [userId, listingId]);

  return {
    alreadyFavorited: result.rowCount === 0,
    favorite: result.rows[0] || null,
  };
};

export const removeFavorite = async (userId: string, listingId: string) => {
  const query = `
        DELETE FROM favorites
        WHERE user_id = $1 AND listing_id = $2
        RETURNING id
    `;

  const result = await pool.query(query, [userId, listingId]);

  return (result.rowCount ?? 0) > 0;
};

export const getUserFavorites = async (userId: string) => {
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

            li.image_url,
            f.created_at AS favorited_at

        FROM favorites f

        INNER JOIN listings l
            ON f.listing_id = l.id

        INNER JOIN categories c
            ON l.category_id = c.id

        LEFT JOIN LATERAL (
            SELECT image_url
            FROM listing_images
            WHERE listing_id = l.id
            ORDER BY is_primary DESC, display_order ASC
            LIMIT 1
        ) li ON TRUE

        WHERE f.user_id = $1
          AND l.status = 'active'

        ORDER BY f.created_at DESC
    `;

  const result = await pool.query(query, [userId]);

  return result.rows;
};
