import { Request, Response } from "express";
import { getAllListings } from "../services/listing.service";

export const getListings = async (req: Request, res: Response) => {
  try {
    const listings = await getAllListings();

    return res.status(200).json({
      success: true,
      data: listings,
    });
  } catch (error) {
    console.error("Error fetching listings:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch listings",
    });
  }
};
