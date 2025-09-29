const express = require('express');
const app = express();
const images = ['/img1.jpg','/img2.jpg','/img3.jpg','/img4.jpg','/img5.jpg'];
app.use(express.static('public'));
const head = '<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><link rel="stylesheet" href="/style.css"></head>';
app.get('/', (req, res) =>
  res.send(`<html>${head}<body><div class="container"><h1>Losowy obrazek</h1><form action="/obrazek"><button class="btn">Wylosuj obrazek</button></form></div></body></html>`)
);
app.get('/obrazek', (req, res) => {
  const img = images[Math.floor(Math.random() * images.length)];
  res.send(`<html>${head}<body><div class="container"><h1>Losowy obrazek</h1><img src="${img}" class="random-img"><br><a href="/" class="btn">Wróć</a></div></body></html>`);
});
app.listen(3000);
