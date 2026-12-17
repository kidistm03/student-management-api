const express = require("express");
const dotenv = require("dotenv");

// Import middleware
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const users = require("./data/users");
const { hashPassword } = require("./utils/hashPassword");

async function createAdmin() {
    // Check whether an admin account already exists
    const existingAdmin = users.find(
        user => user.role === "admin"
    );

    if (existingAdmin) {
        console.log("Admin account already exists.");
        return;
    }

    // Get admin information from .env
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    // Check that all admin information is provided
    if (!name || !email || !password) {
        console.log("Admin information is missing from .env");
        return;
    }

    // Hash the admin password
    const hashedPassword = await hashPassword(password);

    // Create the admin account
    const admin = {
        id: users.length + 1,
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: "admin"
    };

    users.push(admin);

    console.log("Admin account created successfully.");
}
// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Get port from .env
const PORT = process.env.PORT || 5000;

// Allow server to read JSON data
app.use(express.json());

// Register middleware
app.use(logger);

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
// Global error handler
app.use(errorHandler);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API!");
});

// Start server
async function startServer() {
    await createAdmin();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();
