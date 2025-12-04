// This code is created to connect to the server
// server.js
const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Added small comment
// Health endpoint for basic uptime check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        message: "API Server is running smoothly!"
    });
});

// Existing endpoint updated slightly
app.get("/", (req, res) => {
    res.send({
        message: "Welcome to the API server!", // tiny wording change
        status: "active"                       // small new field
    });
});

// Example POST endpoint
app.post("/echo", (req, res) => {
    const data = req.body;

    res.json({
        received: data,
        info: "Echo response",
        echoedAt: new Date().toISOString()  // tiny change: new field
    });
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
