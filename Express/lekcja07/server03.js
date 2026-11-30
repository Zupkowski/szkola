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

const USERS = [
  { username: "admin", password: "123", role: "admin" },
  { username: "user", password: "123", role: "user" },
];

app.get("/", function (req, res) {
  res.render("ex3.hbs");
});

app.post("/login", function (req, res) {
  USERS.forEach((u) => {
    if (u.password == req.body.pass && u.username == req.body.login) {
    }
  });
  res.redirect("/");
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
