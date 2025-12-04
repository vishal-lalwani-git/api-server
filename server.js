// This code is created to connect to the server
// server.js
const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// New health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        message: "API Server is running smoothly!"
    });
});

// New version endpoint
app.get("/version", (req, res) => {
    res.json({
        app: "api-server",
        version: "1.1.0",
        updated: new Date().toISOString()
    });
});

// Updated root endpoint
app.get("/", (req, res) => {
    res.send({
        message: "Welcome to the API server!",
        hint: "Try /health or /version"
    });
});

// Updated POST endpoint
app.post("/echo", (req, res) => {
    const data = req.body;
    const source = req.query.source || "unknown"; // new query param

    // Intentional small issue: no validation on req.body
    res.json({
        received: data,
        info: "Updated echo endpoint response.",
        source: source,
        timestamp: Date.now()
    });
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
