const express = require("express");

const app = express();

const noteRoutes = require("./routes/noteRoutes");

app.use(express.json());

app.use("/api/notes", noteRoutes);

module.exports = app;