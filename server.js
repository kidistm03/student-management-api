const express = require("express");

// Create an Express application
const app = express();

// Choose the server port
const PORT = 5000;

// Allow the server to read JSON data
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API!");
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
