// server.js
// Simple Express API server with improvements

const express = require("express");
const app = express();

// ---------------------------------------------
// Middleware
// ---------------------------------------------

// JSON parser
app.use(express.json());

// Request logger (safe + consistent)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

// ---------------------------------------------
// Routes
// ---------------------------------------------

// Health check route
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        message: "API Server is healthy!"
    });
});

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the updated API server!",
        status: "active",
        note: "Minor improvements added"
    });
});

// Server info route
app.get("/info", (req, res) => {
    res.json({
        name: "Sample API Server",
        version: "1.1.0",
        environment: process.env.NODE_ENV || "development",
        timestamp: new Date().toISOString()
    });
});

// Echo endpoint (POST)
app.post("/echo", (req, res) => {
    const data = req.body;

    // Validate delay
    let delay = 0;
    if (req.query.delay) {
        const parsed = parseInt(req.query.delay, 10);
        delay = isNaN(parsed) ? 0 : Math.max(0, parsed); // avoid negative delay
    }

    setTimeout(() => {
        res.json({
            received: data,
            info: "Echo response",
            echoedAt: new Date().toISOString(),
            delayUsed: delay
        });
    }, delay);
});

// ---------------------------------------------
// Error Handling Middleware
// ---------------------------------------------
app.use((err, req, res, next) => {
    console.error("🔥 Server Error:", err);
    res.status(500).json({
        error: "Internal Server Error",
        details: err.message
    });
});

// ---------------------------------------------
// Start Server
// ---------------------------------------------

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});
