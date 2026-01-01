const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.get('/api/testdata', (req, res) => {
  res.json([
    { nombre: 'item1' },
    { nombre: 'item2' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
