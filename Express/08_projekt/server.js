const express = require("express");
const app = express();
const PORT = 4000;

const path = require("path");
const { create } = require("express-handlebars");

const hbs = create({
  defaultLayout: "main.hbs", // Domyślny layout: views/layouts/main.hbs
  extname: ".hbs", // rozszerzenie plików szablonów
  helpers: {
    equals: (a, b) => a === b,
  },
});

const Datastore = require("@seald-io/nedb");

const db = new Datastore({
  filename: "db/cars.db",
  autoload: true,
});

const cars = ["Astra", "Golf", "Prius", "Jeep"];

app.use(express.static(path.join(__dirname, "static")));

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.engine(".hbs", hbs.engine); // określenie silnika szablonów
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views"));

//obsluga strony index
app.get("/", function (req, res) {
  res.render("index.hbs");
});

//obsluga strony add
app.get("/add", function (req, res) {
  res.render("add.hbs");
});

app.post("/add", (req, res) => {
  const carObj = {
    model: cars[Math.floor(Math.random() * 4)],
    ubezpieczony: req.body.ubezpieczony == "on" ? "TAK" : "NIE",
    benzyna: req.body.benzyna == "on" ? "TAK" : "NIE",
    uszkodzony: req.body.uszkodzony == "on" ? "TAK" : "NIE",
    naped4x4: req.body.naped4x4 == "on" ? "TAK" : "NIE",
    rocznik: Math.floor(Math.random() * 37) + 1990,
    cena: Math.floor(Math.random() * 800001) + 200000,
  };
  db.insert(carObj, function (err, car) {
    const context = {
      message: `new car (Model: ${car.model} with id = ${car._id} added to database`,
    };
    res.render("add.hbs", context);
  });
});

//obsluga strony list
app.get("/list", function (req, res) {
  db.find({}, function (err, query) {
    res.render("list.hbs", { cars: query });
  });
});

//obsluga strony delete
app.get("/delete", function (req, res) {
  db.find({}, function (err, query) {
    res.render("delete.hbs", { cars: query });
  });
});

app.post("/deleteAll", function (req, res) {
  db.remove({}, { multi: true }, function (err, count) {
    db.find({}, function (err, query) {
      res.render("delete.hbs", {
        cars: query,
        message: `removed ${count} cars`,
      });
    });
  });
});

app.post("/deleteSelected", function (req, res) {
  let count = 0;
  Object.keys(req.body).forEach((e) => {
    count++;
    db.remove({ _id: e }, function (err, count) {});
  });
  db.find({}, function (err, query) {
    res.render("delete.hbs", { cars: query, message: `removed ${count} cars` });
  });
});

app.post("/deleteBtn", function (req, res) {
  db.remove({ _id: Object.keys(req.body)[0] }, function (err, count) {});
  db.find({}, function (err, query) {
    res.render("delete.hbs", { cars: query, message: `removed 1 car` });
  });
});

app.get("/edit", function (req, res) {
  db.find({}, function (err, query) {
    res.render("edit.hbs", { cars: query });
  });
});

app.post("/editBtn", (req, res) => {
  db.find({}, function (err, query) {
    query.forEach((car) => {
      car.toedit = car._id === req.body.id;
    });
    res.render("edit.hbs", { cars: query });
  });
});

app.post("/editUpdate", (req, res) => {
  db.update(
    { _id: req.body._id },
    { $set: req.body },
    {},
    function (err, count) {},
  );
  res.redirect("/edit");
});

app.post("/editCancel", (req, res) => {
  db.find({}, function (err, query) {
    res.redirect("/edit");
  });
});

app.get("/searchCars", function (req, res) {
  if (req.query.criterion && req.query.value) {
    const searchCriteria = req.query.criterion; // np. 'ubezpieczony'
    const searchValue = req.query.value; // np. 'TAK'
    const query = {};
    query[searchCriteria] = searchValue;
    db.find(query, (err, query) => {
      res.render("search.hbs", { cars: query });
    });
  } else {
    db.find({}, function (err, query) {
      res.render("search.hbs", { cars: query });
    });
  }
});

app.post("/generateCars", function (req, res) {
  const count = req.body.count; // ile samochodów wstawić
  let added = 0; // ile już wstawiono

  for (let i = 0; i < count; i++) {
    const car = {
      model: cars[Math.floor(Math.random() * 4)],
      ubezpieczony: Math.random() > 0.5 ? "TAK" : "NIE",
      benzyna: Math.random() > 0.5 ? "TAK" : "NIE",
      uszkodzony: Math.random() > 0.5 ? "TAK" : "NIE",
      naped4x4: Math.random() > 0.5 ? "TAK" : "NIE",
      rocznik: Math.floor(Math.random() * 37) + 1990,
      cena: Math.floor(Math.random() * 800001) + 200000,
    };

    db.insert(car, function (err, newDoc) {
      added++;
      if (added == count) {
        res.redirect("/rangeSearch");
      }
    });
  }
});

app.get("/rangeSearch", (req, res) => {
  const minPrice = req.query.minPrice;
  const maxPrice = req.query.maxPrice;
  const minYear = req.query.minYear;
  const maxYear = req.query.maxYear;

  db.find({}, function (err, docs) {
    const globalMinPrice = Math.min(...docs.map((car) => car.cena));
    const globalMaxPrice = Math.max(...docs.map((car) => car.cena));
    const globalMinYear = Math.min(...docs.map((car) => car.rocznik));
    const globalMaxYear = Math.max(...docs.map((car) => car.rocznik));

    if (minPrice && maxPrice && minYear && maxYear) {
      const query = {
        cena: {
          $gte: parseInt(minPrice),
          $lte: parseInt(maxPrice),
        },
        rocznik: {
          $gte: parseInt(minYear),
          $lte: parseInt(maxYear),
        },
      };
      db.find(query, function (err, docs) {
        let context = {
          cars: docs,
          minPrice: globalMinPrice,
          maxPrice: globalMaxPrice,
          selMinPrice: minPrice,
          selMaxPrice: maxPrice,
          minYear: globalMinYear,
          maxYear: globalMaxYear,
          selMinYear: minYear,
          selMaxYear: maxYear,
        };
        res.render("range.hbs", context);
      });
    } else {
      const query = {
        cena: {
          $gte: parseInt(globalMinPrice),
          $lte: parseInt(globalMaxPrice),
        },
        rocznik: {
          $gte: parseInt(globalMinYear),
          $lte: parseInt(globalMaxYear),
        },
      };
      db.find(query, function (err, docs) {
        let context = {
          cars: docs,
          minPrice: globalMinPrice,
          maxPrice: globalMaxPrice,
          selMinPrice: globalMinPrice,
          selMaxPrice: globalMaxPrice,
          minYear: globalMinYear,
          maxYear: globalMaxYear,
          selMinYear: globalMinYear,
          selMaxYear: globalMaxYear,
        };
        res.render("range.hbs", context);
      });
    }
  });
});

app.listen(PORT, function () {
  console.log("port " + PORT);
});
