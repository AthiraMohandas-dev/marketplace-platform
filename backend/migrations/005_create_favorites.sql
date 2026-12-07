CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,

    listing_id UUID NOT NULL
        REFERENCES listings(id) ON DELETE CASCADE,

    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT unique_user_listing
        UNIQUE (user_id, listing_id)
);

CREATE INDEX idx_favorites_user_id
ON favorites(user_id);