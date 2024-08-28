const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// For PowerShell content:
const mysqlPassword = "mysql_p@ss2024";

const blacklist = ['whoami', 'cat', 'ls', ';', '|', '&', '`', '/', '!', '&&', '||'];

function isSafeInput(input) {
  return !blacklist.some(blacklistedItem => input.includes(blacklistedItem));
}

app.get('/', (req, res) => {
  res.render('index', { result: null, error: null });
});

app.post('/ping', (req, res) => {
  const { address } = req.body;
  if (!isSafeInput(address)) {
    res.render('index', { result: null, error: 'Invalid input.' });
    return;
  }

  exec(`ping -c 4 ${address}`, (error, stdout, stderr) => {
    if (error) {
      res.render('index', { result: stderr, error: null });
    } else {
      res.render('index', { result: stdout, error: null });
    }
  });
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
