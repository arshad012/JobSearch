import { Router } from "express";
import { LogInController } from "../controllers/index.js";

export const loginRouter = Router();

loginRouter.post("/login", LogInController);