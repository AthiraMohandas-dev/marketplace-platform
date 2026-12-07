import { Router } from "express";
import {
  createFavorite,
  deleteFavorite,
  getFavorites,
} from "../controllers/favorite.controller";

import authenticate from "../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

router.get("/", getFavorites);
router.post("/", createFavorite);
router.delete("/:listingId", deleteFavorite);

export default router;
