import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import router from "./src/routes/index.js";
import connectDB from "./src/config/db.js";

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use("/api", router);

app.listen(process.env.PORT, () => {
  console.log("Server is running on port ", process.env.PORT);
});
