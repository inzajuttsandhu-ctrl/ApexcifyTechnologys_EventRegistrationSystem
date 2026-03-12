const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Import routes
const eventRoutes = require('./routes/eventRoutes');
const registrationRoutes = require('./routes/registrationRoutes');

// Middleware - JSON data read karne ke liye
app.use(express.json());

// Root route - server check
app.get('/', (req, res) => {
    res.send('Event Registration API Running');
});

// Use routes
app.use('/', eventRoutes);
app.use('/', registrationRoutes);

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});