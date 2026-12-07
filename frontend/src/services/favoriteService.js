import api from "./axios";

export const getFavorites = async () => {
    const response = await api.get("/favorites");
    return response.data.data;
};

export const addFavorite = async (listingId) => {
    return api.post(`/favorites/`, { listingId: listingId });
};

export const removeFavorite = async (listingId) => {
    return api.delete(`/favorites/${listingId}`);
};