const express = require("express");
const app = express();
const PORT = 3000;

const path = require("path");
const cookieParser = require("cookie-parser");
const COOKIE_SECRET = "cookie_secret_key";

const { create } = require("express-handlebars");

const hbs = create({
  defaultLayout: "main.hbs", // Domyślny layout: views/layouts/main.hbs
  extname: ".hbs", // rozszerzenie plików szablonów
});

app.use(cookieParser(COOKIE_SECRET));

app.engine(".hbs", hbs.engine); // określenie silnika szablonów
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views")); // ustalamy katalog views

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.get("/", function (req, res) {
  counter = req.cookies.counter | 0;
  counter++;
  res.cookie("counter", counter);
  const obj = { counter: counter };
  res.render("ex1.hbs", obj);
});

app.post("/reset", function (req, res) {
  res.clearCookie("counter");
  res.redirect("/");
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
