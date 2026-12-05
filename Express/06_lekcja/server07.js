const express = require("express");
const app = express();
const PORT = 3000;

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

const context = require("./data/data07.json");
// console.log(context);

app.get("/", (req, res) => {
  res.render("index07.hbs", context);
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
