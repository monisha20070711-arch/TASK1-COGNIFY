const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));

app.get('/form', (req, res) => {
    res.render('form');
});

app.post('/submit', (req, res) => {
    const { name, email } = req.body;
    res.send(`<h2>Form submitted successfully</h2>
              <p>Name: ${name}</p>
              <p>Email: ${email}</p>`);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});