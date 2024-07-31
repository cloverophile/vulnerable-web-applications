const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/count', (req, res) => {
  const inputText = req.body.inputText;

  // Command injection vulnerability: inputText is passed to the shell command
  exec(`echo ${inputText} | wc -m`, (err, stdout, stderr) => {
    if (err) {
      return res.send(`Error: ${err.message}`);
    }
    if (stderr) {
      return res.send(`Error: ${stderr}`);
    }

    const charCount = parseInt(stdout.trim());

    // Redirect to result.html with query parameters
    res.redirect(`/result.html?inputText=${encodeURIComponent(inputText)}&charCount=${charCount}`);
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
