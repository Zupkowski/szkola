const express = require("express");
const app = express();
const PORT = 3000;

const path = require("path");

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use(express.static("static"));

const { create } = require("express-handlebars");

const hbs = create({
  defaultLayout: "main.hbs", // Domyślny layout: views/layouts/main.hbs
  extname: ".hbs", // rozszerzenie plików szablonów
  helpers: {
    fixPrice(price) {
      return parseFloat(price).toFixed(2) + " $";
    },
    firstLetter(product) {
      return product.slice(0, 1);
    },
  },
});

app.engine(".hbs", hbs.engine); // określenie silnika szablonów
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views")); // ustalamy katalog views

const data = require("./data/data.json");

app.get("/", function (req, res) {
  let categories = [];
  data.products.forEach((e) => {
    if (!categories.includes(e.category)) {
      categories.push(e.category);
    }
  });
  res.render("index.hbs", {
    products: data.products,
    categories: categories.map((e) => {
      return { category: e };
    }),
  }); // nie podajemy ścieżki tylko nazwę pliku
});

app.get("/filter", (req, res) => {
  const cat = req.query.category;
  const radio = req.query.radio;
  console.log(cat, radio);

  let context = [];
  data.products.forEach((e) => {
    if (cat && radio) {
      if (e.category == cat && e.title.slice(0, 1) == radio) {
        context.push(e);
      }
    } else {
      if (e.category == cat || e.title.slice(0, 1) == radio) {
        context.push(e);
      }
    }
  });
  console.log(context);

  res.render("filter.hbs", { products: context });
});

app.post("/add", (req, res) => {
  const title = req.body.title;
  const category = req.body.category;
  const price = req.body.price;

  const product = {
    title: title,
    slogan: "",
    description: "",
    stars: 0,
    category: category,
    img_url: "",
    price: price,
  };

  data.products.push(product);
  res.render("add.hbs", product);
});

app.listen(PORT, function () {
  console.log("start serwera na porcie " + PORT);
});
