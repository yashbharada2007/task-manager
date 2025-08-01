const express = require("express");
const path = require("path");
const app = express();
const fs = require("fs");

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, res) {
  fs.readdir(`./files`, function (err, files) {
    res.render("index", { files: files });
  });
});

app.get("/file/:filename", function (req, res) {
  const filepath = path.join(__dirname, "files", req.params.filename + ".txt");

  fs.readFile(filepath, "utf-8", function (err, filedata) {
    if (err) {
      return res.send("File not found or could not be read.");
    }
    res.render("show", {
      filename: req.params.filename,
      filedata: filedata,
    });
  });
});

app.post("/create", function (req, res) {
  fs.writeFile(
    `files/${req.body.title.split(" ").join(" ")}.txt`,
    req.body.details,
    function (err) {
      res.redirect("/");
    }
  );
});

app.listen(3000);
