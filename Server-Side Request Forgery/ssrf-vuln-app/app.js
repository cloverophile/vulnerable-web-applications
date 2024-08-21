const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as the template engine
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index');
});

app.post('/fetch-image', async (req, res) => {
  const imageUrl = req.body.url;
  try {
    // Fetch the image from the user-provided URL
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
    const base64Image = Buffer.from(response.data, 'binary').toString('base64');
    const mimeType = response.headers['content-type'];

    // Render the result template with the fetched image
    res.render('result', { imageUrl: `data:${mimeType};base64,${base64Image}` });
  } catch (error) {
    res.render('result', { error: 'There was an error fetching the image. Please try again.' });
  }
});

app.listen(port, () => {
  console.log(`SSRF Demo app listening at http://localhost:${port}`);
});