const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

const images = [
  '/img1.jpg',
  '/img2.jpg',
  '/img3.jpg',
  '/img4.jpg',
  '/img5.jpg',
];

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang=\"pl\">
    <head>
      <meta charset=\"UTF-8\">
      <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
      <title>Losowy obrazek</title>
      <link rel=\"stylesheet\" href=\"/style.css\">
    </head>
    <body>
      <div class=\"container\">
        <h1>Losowy obrazek</h1>
        <form method=\"GET\" action=\"/obrazek\">
          <button type=\"submit\" class=\"btn\">Wylosuj obrazek</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

app.get('/obrazek', (req, res) => {
  const img = images[Math.floor(Math.random() * images.length)];
  res.send(`
    <!DOCTYPE html>
    <html lang=\"pl\">
    <head>
      <meta charset=\"UTF-8\">
      <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
      <title>Losowy obrazek</title>
      <link rel=\"stylesheet\" href=\"/style.css\">
    </head>
    <body>
      <div class=\"container\">
        <h1>Losowy obrazek</h1>
        <img src=\"${img}\" alt=\"Losowy obrazek\" class=\"random-img\" />
        <a href=\"/\" class=\"btn\">Wróć</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Serwis działa na http://localhost:${PORT}`);
});
