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
  let theme = req.cookies.theme ?? "light";
  res.cookie("theme", theme);
  res.render("ex2.hbs", { theme: theme });
});

app.post("/changeTheme", function (req, res) {
  res.cookie("theme", req.cookies.theme == "light" ? "dark" : "light");
  res.redirect("/");
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
