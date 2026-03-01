const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const db = require("./models");

const app = express();

app.use(express.json());
app.use(cors());

// Routes
const postRouter = require("./routes/post");
app.use("/posts", postRouter);

// ✅ Register API
app.post("/register", async (req, res) => {

    const { username, password } = req.body;

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.User.create({
            username,
            password: hashedPassword
        });

        res.json("User registered");

    } catch (error) {
        res.status(500).json(error);
    }

});

// ✅ Login API
app.post("/login", async (req, res) => {

    const { username, password } = req.body;

    try {

        const user = await db.User.findOne({
            where: { username }
        });

        if (!user) {
            return res.status(404).json("User not found");
        }

        const bcrypt = require("bcryptjs");
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json("Wrong password");
        }

        res.json("Login success");

    } catch (error) {
        res.status(500).json(error);
    }

});

// Database Sync + Server Start
db.sequelize.sync().then(() => {
    app.listen(3001, () => {
        console.log("Server running on port 3001");
    });
});