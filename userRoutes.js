const express = require("express");
const router = express.Router();

let users = [
    { id: 1, name: "Vishal", role: "admin" },
    { id: 2, name: "Amit", role: "user" }
];

// Middleware example
function logRoute(req, res, next) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
}

router.use(logRoute);

// GET all users
router.get("/", (req, res) => {
    res.json({ users });
});

// GET user by ID
router.get("/:id", (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json({ user });
});

// CREATE user
router.post("/", (req, res) => {
    const { name, role } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    const newUser = {
        id: Date.now(),
        name,
        role: role || "user"
    };

    users.push(newUser);
    res.status(201).json({ user: newUser });
});

// DELETE user
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    users = users.filter(u => u.id !== id);
    res.json({ message: `User ${id} deleted` });
});

module.exports = router;
