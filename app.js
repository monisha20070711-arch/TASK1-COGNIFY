const express = require("express");
const app = express();

// EJS setup
app.set("view engine", "ejs");

// Form data handle
app.use(express.urlencoded({ extended: true }));

// Show form page
app.get("/", (req, res) => {
    res.render("index");
});

// Handle form submit
app.post("/submit", (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    res.send(`
        <h2>Form Submitted Successfully!</h2>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
    `);
});

// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});