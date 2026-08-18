const routes = require("./routes/index.route")
const express = require('express');
const cookieParser = require("cookie-parser");
const path = require('path')
const app = express();
//for flash messages
const flash = require('express-flash');
const session = require("express-session");

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")))
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: { maxAge: 60000 }}));
app.use(flash())
app.use('/',routes);

module.exports = app;