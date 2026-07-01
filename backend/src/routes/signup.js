import { Router } from "express";
import { SignUpController } from "../controllers/index.js";

export const signupRouter = Router();

signupRouter.post("/signup", SignUpController);