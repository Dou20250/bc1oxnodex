const express = require('express');
const applicationContext = require('./schemas/applicationContext.json');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the FoundyOlfact Gateway.',
    ...applicationContext
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});