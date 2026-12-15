const express = require("express");
const dotenv = require("dotenv");

// Import logger middleware
const logger = require("./middleware/logger");

// Load environment variables
dotenv.config();

// Create an Express application
const app = express();

// Get port from .env
const PORT = process.env.PORT || 5000;

// Allow the server to read JSON data
app.use(express.json());

// Register logger middleware
app.use(logger);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
