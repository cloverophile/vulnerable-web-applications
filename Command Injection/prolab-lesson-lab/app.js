const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    res.render('index', { input: '', output: '' });
});

app.post('/prettify', (req, res) => {
    const jsonInput = req.body.jsonInput;

    exec(`echo '${jsonInput}' | jq .`, (error, stdout, stderr) => {
        if (error) {
            return res.render('index', { input: jsonInput, output: `Error: ${stderr}` });
        }
        res.render('index', { input: jsonInput, output: stdout });
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
