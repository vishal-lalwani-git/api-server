// This code is created to connect to the server
// server.js
const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// NEW: simple request logger middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Health endpoint for basic uptime check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        message: "API Server is healthy!"
    });
});

// Existing endpoint updated slightly
app.get("/", (req, res) => {
    res.send({
        message: "Welcome to the updated API server!",
        status: "active",
        note: "Minor improvements added" // NEW small field
    });
});

// NEW: Info endpoint with server data
app.get("/info", (req, res) => {
    res.json({
        name: "Sample API Server",
        version: "1.1.0",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString()
    });
});

// Example POST endpoint
app.post("/echo", (req, res) => {
    const data = req.body;

    // NEW: Optional artificial delay (for testing)
    const delay = req.query.delay ? parseInt(req.query.delay) : 0;

    setTimeout(() => {
        res.json({
            received: data,
            info: "Echo response",
            echoedAt: new Date().toISOString(),
            delayUsed: delay // NEW field
        });
    }, delay);
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
