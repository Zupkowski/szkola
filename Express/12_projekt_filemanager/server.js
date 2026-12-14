const express = require("express");
const app = express();
const PORT = 3000;

const fs = require("fs");
const path = require("path");

const { create } = require("express-handlebars");

app.use(express.static("static"));

const hbs = create({
  defaultLayout: "main.hbs",
  extname: ".hbs",
});

app.engine(".hbs", hbs.engine);
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  res.render("filemanager.hbs");
});

app.listen(PORT, function () {
  console.log("port " + PORT);
});
