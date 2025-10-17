const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const mongoose = require('mongoose');
const v1 = require('./routes')

console.log("raghavendra");
app.use(bodyParser.urlencoded({ extended: true }))


app.use(bodyParser.json())

mongoose.connect('mongodb+srv://palinpalin7_db_user:VghSCoNP5lz09WvM@cluster0.d85rsyd.mongodb.net/sample?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('Connected to MongoDB!'))
  .catch((err) => console.log('MongoDB connection warning:', err.message));

  app.use('/v1',v1)
app.get('/', (req, res) => {
  res.send('<h1>Welcome to my Express App!</h1>'); // Sending HTML
});

app.get('/data', (req, res) => {
  res.send({ message: 'This is some JSON data.' }); // Sending JSON
});

app.get('/plain-text', (req, res) => {
  res.send('This is plain text.'); // Sending plain text
});

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});
