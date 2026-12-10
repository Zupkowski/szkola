const express = require("express");
const app = express();
const PORT = 3000;

const fs = require("fs");

app.use(express.static("static"));

app.get("/", function () {});

app.get("/fetchme", function (req, res) {
  let lekcje = {
    folders: [
      "lekcja01 - serwer i directives",
      "lekcja02 - arrays - methods - computed",
      "lekcja03 - events - methods",
      "lekcja04 - forms - json",
      "lekcja05-components",
    ],
    lessons: [
      fs.readdirSync(__dirname + "/static/cwiczenia/lekcja01"),
      fs.readdirSync(__dirname + "/static/cwiczenia/lekcja02"),
      fs.readdirSync(__dirname + "/static/cwiczenia/lekcja03"),
      fs.readdirSync(__dirname + "/static/cwiczenia/lekcja04 - forms - json"),
      fs.readdirSync(__dirname + "/static/cwiczenia/lekcja05-components"),
    ],
  };
  res.send(JSON.stringify(lekcje, null, 5));
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
