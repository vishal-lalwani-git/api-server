const express = require("express");
const fs = require("fs").promises;   // switched to async API
const app = express();

app.use(express.json());

app.get("/users", async (req, res) => {
    try {
        const data = await fs.readFile("./users.json", "utf-8");
        const users = JSON.parse(data);
        res.send({ users });
    } catch (err) {
        console.error("Failed to load users:", err);
        res.status(500).send({ error: "Unable to load users." });
    }
});

app.post("/user", async (req, res) => {
    try {
        const body = req.body;
        const data = await fs.readFile("./users.json", "utf-8");
        const users = JSON.parse(data);

        users.push(body);
        await fs.writeFile("./users.json", JSON.stringify(users));

        res.send("User added!");
    } catch (err) {
        console.error("Failed to save user:", err);
        res.status(500).send({ error: "Unable to save user." });
    }
});

app.listen(3000, () => console.log("Server running on 3000"));
