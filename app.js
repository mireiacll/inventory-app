require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");

const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemRoutes");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// IMPORTANT (for forms)
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

// ROUTES
app.use("/categories", categoryRoutes);     // homepage = categories
app.use("/items", itemRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Running on " + PORT);
});