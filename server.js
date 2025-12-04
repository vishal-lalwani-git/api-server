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

// Existing endpoint updated
app.get("/", (req, res) => {
    res.send("Hello! This is the updated API server.");
});

// Example POST endpoint
app.post("/echo", (req, res) => {
    const data = req.body;
    res.json({
        received: data,
        info: "This is the new echo endpoint response."
    });
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
