const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.json({message: "Ok"});
});

app.listen(3000, () => {
  console.log('Started server on port 3000');
});


