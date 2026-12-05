const express = require("express");
const app = express();
const PORT = 3000;

const path = require("path");
const { create } = require("express-handlebars");

app.use(express.static("static"));

const hbs = create({
  defaultLayout: "main.hbs",
  extname: ".hbs",
  helpers: {
    shortTitle: (title) => {
      return title.substring(0, 10);
    },
    upperCase: (title) => {
      return title.toUpperCase();
    },
    pauses: (title) => {
      let text = [];
      title.split(" ").forEach((e) => {
        text.push(e.split("").join("-"));
      });
      return text.join(" ");
    },
  },
});

app.engine(".hbs", hbs.engine);
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views"));

let context = require("./data/data10.json");
// console.log(context);

app.get("/", (req, res) => {
  if (req.query.title) {
    context.title = req.query.title;
  }
  res.render("index10.hbs", context);
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
