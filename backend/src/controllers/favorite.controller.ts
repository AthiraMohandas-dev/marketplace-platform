import { Request, Response } from "express";
import {
  addFavorite,
  removeFavorite,
  getUserFavorites,
} from "../services/favorite.service";

// Add favorite
export const createFavorite = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    const { listingId } = req.body;

    const result = await addFavorite(userId, listingId);

    return res.status(200).json({
      success: true,
      message: result.alreadyFavorited
        ? "Already added to favorites"
        : "Added to favorites",
      data: result.favorite,
    });
  } catch (error: any) {
    if (error.message === "LISTING_NOT_FOUND") {
      return res.status(404).json({
        success: false,
        message: "Listing not found",
      });
    }

    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to add favorite",
    });
  }
};

// Remove favorite
export const deleteFavorite = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    const { listingId } = req.params;

    const deleted = await removeFavorite(userId, listingId);

    return res.status(200).json({
      success: true,
      message: deleted ? "Removed from favorites" : "Favorite not found",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove favorite",
    });
  }
};

// Get logged-in user's favorites
export const getFavorites = async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;

    const favorites = await getUserFavorites(userId);

    return res.status(200).json({
      success: true,
      data: favorites,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch favorites",
    });
  }
};
