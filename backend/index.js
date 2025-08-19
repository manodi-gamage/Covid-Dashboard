const express = require('express');
const app = express();
const PORT = 3001; // A common port for backend APIs

app.get('/', (req, res) => {
  res.send('Hello from the COVID-19 Dashboard Backend!');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});