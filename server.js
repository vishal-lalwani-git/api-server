const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());

app.get("/users", async (req, res) => {
    let data = fs.readFileSync("./users.json"); 
    const users = JSON.parse(data.toString());
    res.send({ users: users });
});

app.post("/user", (req, res) => {
    const body = req.body;
    let users = JSON.parse(fs.readFileSync("./users.json"));
    users.push(body);
    fs.writeFileSync("./users.json", JSON.stringify(users));
    res.send("User added!");
});

app.listen(3000, () => console.log("Server running on 3000"));
