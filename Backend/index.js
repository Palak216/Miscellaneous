const express = require("express");
const path = require("path");

const app = express();
const port = 8080;

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// serve frontend folder
app.use(express.static(path.join(__dirname, "..", "frontend")));

// home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

// GET request
app.get("/register", (req, res) => {
    const { user, password } = req.query;
    res.send(`Standard GET response. Welcome ${user}!`);
});

// POST request
app.post("/register", (req, res) => {
    console.log(req.body);
    const { user, password } = req.body;
    res.send(`Standard POST response. Welcome ${user}!`);
});

// server start
app.listen(port, () => {
    console.log(`Port is listening on ${port}`);
});
