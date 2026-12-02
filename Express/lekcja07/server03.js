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
  { username: "scalak", password: "123", role: "admin" },
  { username: "octoturge", password: "123", role: "user" },
];

app.get("/", function (req, res) {
  if (req.signedCookies.user) {
    res.render("ex3.hbs", req.signedCookies.user);
  } else {
    res.render("ex3.hbs");
  }
});

app.post("/login", function (req, res) {
  const login = USERS.find(
    (u) => u.password == req.body.pass && u.username == req.body.user,
  );
  if (login) {
    res.cookie(
      "user",
      { username: login.username, role: login.role },
      { signed: true },
    );
    res.redirect("/");
  } else {
    res.render("ex3.hbs", { wrong: true });
  }
});

app.post("/logout", function (req, res) {
  res.clearCookie("user");
  res.redirect("/");
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
