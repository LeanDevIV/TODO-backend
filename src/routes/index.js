import { Router } from "express";
import mainRoutes from "./main.route.js";

const router = Router();

router.use("/main", mainRoutes);

export default router;
