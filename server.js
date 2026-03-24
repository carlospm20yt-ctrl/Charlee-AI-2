import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import chatRoute from "./routes/chat.js";
import authRoute from "./routes/auth.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/chat", chatRoute);
app.use("/auth", authRoute);

app.listen(3000, () => {
  console.log("🔥 Charlee AI backend running");
});