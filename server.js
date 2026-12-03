const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const app = express();

const PASSWORD = 'PAINX';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/exec', (req, res) => {
  const { password, command } = req.body;
  if (password !== PASSWORD) {
    return res.json({ output: 'Wrong password' });
  }
  if (!command) {
    return res.json({ output: 'No command' });
  }
  exec(command, { timeout: 10000 }, (error, stdout, stderr) => {
    res.json({ output: stdout + stderr + (error ? '\nError: ' + error.message : '') });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));
