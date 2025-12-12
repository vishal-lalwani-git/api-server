// userRoutes.js
const express = require("express");
const router = express.Router();

// In-memory user list (for testing/demo)
let users = [
    { id: 1, name: "Vishal", role: "admin" },
    { id: 2, name: "Amit", role: "user" }
];

// ----------------------------------------------------
// Middleware: Request Logger
// ----------------------------------------------------
router.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});

// ----------------------------------------------------
// GET: All Users
// ----------------------------------------------------
router.get("/", (req, res) => {
    res.json({ success: true, users });
});

// ----------------------------------------------------
// GET: User by ID
// ----------------------------------------------------
router.get("/:id", (req, res) => {
    const userId = parseInt(req.params.id, 10);

    if (isNaN(userId)) {
        return res.status(400).json({ success: false, error: "Invalid user ID" });
    }

    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ success: false, error: "User not found" });
    }

    res.json({ success: true, user });
});

// ----------------------------------------------------
// POST: Create New User
// ----------------------------------------------------
router.post("/", (req, res) => {
    const { name, role } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({ success: false, error: "Name is required" });
    }

    const newUser = {
        id: Date.now(),    // simple unique ID
        name: name.trim(),
        role: role?.trim() || "user"
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        user: newUser
    });
});

// ----------------------------------------------------
// DELETE: Remove User by ID
// ----------------------------------------------------
router.delete("/:id", (req, res) => {
    const userId = parseInt(req.params.id, 10);

    if (isNaN(userId)) {
        return res.status(400).json({ success: false, error: "Invalid user ID" });
    }

    const exists = users.some(u => u.id === userId);
    users = users.filter(u => u.id !== userId);

    if (!exists) {
        return res.status(404).json({ success: false, error: "User not found" });
    }

    res.json({
        success: true,
        message: `User ${userId} deleted successfully`
    });
});

module.exports = router;
