const express = require("express");
const cors = require("cors");

const app = express();

const noteRoutes = require("./routes/noteRoutes");

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

app.use(express.json());

app.use("/api/notes", noteRoutes);

module.exports = app;