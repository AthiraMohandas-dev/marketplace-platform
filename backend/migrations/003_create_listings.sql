CREATE TABLE listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL REFERENCES users(id),
    category_id UUID NOT NULL REFERENCES categories(id),

    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(12, 2) NOT NULL CHECK (price >= 0),

    location VARCHAR(150) NOT NULL,

    condition VARCHAR(20) NOT NULL
        CHECK (condition IN ('new', 'used')),

    status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'sold', 'inactive')),

    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX listings_category_id_idx ON listings(category_id);
CREATE INDEX listings_user_id_idx ON listings(user_id);
CREATE INDEX listings_status_created_at_idx
ON listings(status, created_at DESC);