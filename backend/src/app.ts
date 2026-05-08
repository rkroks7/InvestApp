import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

import routes from "./routes";
import migrationRoutes from "./routes/migration-routes";

import "./utils/database";
import apiResponse from "./utils/apiResponse";

import newsRouter from "./routes/newsRouter";

// ✅ Load env FIRST
dotenv.config();

const app = express();
const port = 8888;

// ✅ CORS OPTIONS
const corsOptions = {
  origin: [
    process.env.FRONTEND_URL || "http://localhost:3000",
    "https://investapp.click",
    "https://www.investapp.click",
    "http://localhost:3001",
    "http://127.0.0.1:3000",
    "http://65.2.169.56:3000",
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization", "token"],
  optionsSuccessStatus: 200,
};

// ✅ VERY IMPORTANT: CORS FIRST
app.use(cors(corsOptions));
app.use("/api/news", newsRouter);
// ✅ Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Logging
app.use(morgan("dev"));

// ✅ Custom middleware
app.use(apiResponse);

// ✅ Routes

app.use("/api", routes);
app.use("/api/migration", migrationRoutes);

// ✅ Root route
app.get("/", (req, res) => {
  res.send("Welcome to you");
});

// ✅ Start server
app.listen(port, () => {
  console.log(`🚀 Server started at http://localhost:${port}`);
  console.log(
    `📊 Health check: http://localhost:${port}/api/health/health`
  );
});