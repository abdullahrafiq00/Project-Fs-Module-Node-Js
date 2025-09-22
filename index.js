const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// PARSER FOR FORM
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

// FOR SETTING VIEWS
app.set('view engine', 'ejs')

// FOR SETTING STATIC FILES
app.use(express.static(path.join(__dirname, 'public')))

// ROUTES

// SENDING FILES AS OBJECT TO index.ejs
app.get("/", function (req, res) {
    fs.readdir("./files", function (err, files) {
        console.log(files)
        res.render("index.ejs", { files: files });
    })
})

// FOR CREATING FILES
app.post("/create", function (req, res) {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.details, function (err) {
        res.redirect("/");
    })
})

// FOR READING THE FILE
app.get("/file/:filename", function (req, res) {
    fs.readFile(`./files/${req.params.filename}`, "utf-8", function (err, filedata) {
        res.render("show.ejs", { filename: req.params.filename, filedata: filedata });
    })
})

// FOR EDITING FILE GET PATH
app.get("/edit/:filename", function (req, res) {
    res.render("edit.ejs", { filename: req.params.filename })
})

// FOR EDITING FILE POST PATH
app.post("/edit", function (req, res) {
    fs.rename(`./files/${req.body.previousname}`, `./files/${req.body.newname}`, function (err) {
        console.log("Its Done");
        res.redirect("/");
    })

    console.log(req.body);
})

// APP RUNNING PORT
app.listen(3000, function () {
    console.log("App Started Running");
})