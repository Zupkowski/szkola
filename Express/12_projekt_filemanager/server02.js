const fs = require("fs");
const path = require("path");

const dirPath = path.join(__dirname, "files", "newdir");

// if (!fs.existsSync(dirPath)) {
//   fs.mkdir(dirPath, (err) => {
//     if (err) throw err;
//     console.log("jest");
//   });
// }

// if (fs.existsSync(dirPath)) {
//   fs.rmdir(dirPath, (err) => {
//     if (err) throw err;
//     console.log("nie ma ");
//   });
// }

// if (!fs.existsSync(dirPath)) {
//   fs.mkdir(dirPath, (err) => {
//     if (err) throw err;
//     console.log("jest");
//     fs.rm(dirPath, { recursive: true, force: true }, (err) => {
//       if (err) throw err;
//       console.log("nie ma ");
//     });
//   });
// }

// fs.readdir(__dirname, (err, files) => {
//   if (err) throw err;
//   console.log("lista", files);
// });

// fs.readdir(path.join(__dirname, "files"), (err, files) => {
//   if (err) throw err;
//   console.log("lista 1 - ", files);

//   fs.mkdir(dirPath, (err) => {
//     if (err) throw err;
//     console.log("dodany");

//     fs.readdir(path.join(__dirname, "files"), (err, files) => {
//       if (err) throw err;
//       console.log("lista 2 - ", files);
//     });
//   });
// });

// CHECKING IF DIR

// fs.readdir(__dirname, (err, files) => {
//   if (err) throw err;

//   files.forEach((file) => {
//     fs.lstat(path.join(__dirname, file), (err, stats) => {
//       if (err) {
//         console.error("błąd odczytu statystyk:", err.message);
//         return;
//       }
//       console.log(file, stats.isDirectory());
//     });
//   });
// });

// SYNC
// try {
//   fs.mkdirSync(path.join(__dirname, "files", "test"));
// } catch (err) {
//   console.log("error", err.message);
// }
