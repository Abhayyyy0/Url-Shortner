const express = require('express');
const { connectToMongoDB } = require('./connect');
const urlRoute = require('./routes/url');

const app = express();
const PORT = 8001;

// Middleware
app.use(express.json());

// Routes
app.use('/url', urlRoute);

// Connect to MongoDB
connectToMongoDB('mongodb://localhost:27017/short-url')
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log('MongoDB connection error:', err));

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));
