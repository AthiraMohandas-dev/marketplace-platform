import { Router } from "express";
import { register, login } from "../controllers/auth.controller";
import validate from "../middlewares/validate.middleware";
import { registerSchema, loginSchema } from "../validations/auth.validations";
import { getCurrentUser } from "../controllers/auth.controller";
import authenticate from "../middlewares/auth.middleware";
import {
  loginLimiter,
  registerLimiter,
} from "../middlewares/rateLimit.middleware";

const router = Router();

router.post("/register", registerLimiter, validate(registerSchema), register);
router.post("/login", loginLimiter, validate(loginSchema), login);
router.get("/me", authenticate, getCurrentUser);

export default router;
