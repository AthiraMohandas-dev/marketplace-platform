import api from "./axios";

export const getListings = async () => {
    const response = await api.get("/listings");
    return response.data.data;
};