const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const PASSWORD = process.env.PAINMUX_PASSWORD || 'painmux123';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/exec', (req, res) => {
  const { password, command } = req.body;
  if (password !== PASSWORD) return res.json({ output: 'Wrong password' });
  if (!command) return res.json({ output: '' });
  exec(command, { timeout: 10000 }, (err, stdout, stderr) => {
    res.json({ output: stdout + stderr + (err ? '\nError: ' + err.message : '') });
  });
});

app.listen(PORT, () => console.log('PAINMUSK running on ' + PORT));
