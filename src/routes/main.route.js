import { Router } from "express";
const router = Router();

router.get("/", (req, res) => {
  res
    .status(200)
    .send("Welcome to the TODO APP API- developed by Leandro Córdoba");
});

export default router;
