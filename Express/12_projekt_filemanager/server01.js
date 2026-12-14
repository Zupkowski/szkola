const fs = require("fs");
const path = require("path");

// WRITING (+ CREATING) FILE
// fs.writeFile(
//   path.join(__dirname, "files", "file01.txt"),
//   "dowolny tekst",
//   (err) => {
//     if (err) throw err;
//     console.log("plik utworzony");
//   },
// );

// READING FILE
// fs.readFile(
//   path.join(__dirname, "files", "file01.txt"),
//   "utf8",
//   (err, data) => {
//     if (err) throw err;
//     console.log(data);
//   },
// );

// FILEPATHS IN CONST
const filepath = path.join(__dirname, "files", "file01.txt");
const filepath2 = path.join(__dirname, "files", "file02.txt");

// fs.writeFile(filepath2, "tekst do wpisania", (err) => {
//   if (err) throw err;
//   console.log("plik nadpisany");
// });

// APPENDING TO FILE
// fs.appendFile(filepath2, "\n\ntekst do dopisania", (err) => {
//   if (err) throw err;
//   console.log("dopisano do pliku");
// });

// DELETING FILE
// fs.unlink(filepath, (err) => {
//   if (err) throw err;
//   console.log("czas 1: " + new Date().getMilliseconds());
// });

// CHECK FILES EXISTANCE
// if (fs.existsSync(filepath)) {
//   console.log("plik istnieje");
// } else {
//   console.log("plik nie istnieje");
// }

const filepath3 = path.join(__dirname, "files", "file03.txt");

// CALLBACKS & ORDER OF EXECUTION
fs.writeFile(filepath3, "tekst do zapisania", (err) => {
  if (err) throw err;
  console.log("plik utworzony - czas 1: " + new Date().getMilliseconds());

  fs.appendFile(filepath3, "\n\ntekst do dopisania", (err) => {
    if (err) throw err;
    console.log("plik zmodyfikowany - czas 2: " + new Date().getMilliseconds());
  });
});


