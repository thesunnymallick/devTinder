require("dotenv").config();
const express = require("express");
const cookieParser=require("cookie-parser")
const cors = require("cors");
const connectDB = require("./config/db");
const authRouter = require("./routes/authRoutes");
const profileRoute = require("./routes/profileRoute");
const connectionRoute = require("./routes/connection");
const feedRoute = require("./routes/feedRoute");

const app = express();
// Comma-separated list of allowed frontend URLs, e.g. "https://a.com,https://b.com"
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser())

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/connection", connectionRoute)
app.use("/api/v1/feed", feedRoute);






connectDB()
  .then(() => {
    console.log("database connection successfully");
    app.listen(8000, () => {
      console.log(`Server starting port ${8000}`);
    });
  })
  .catch((err) => {
    console.log("database connection failed!", err);
});
