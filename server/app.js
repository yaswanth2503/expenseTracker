const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const sequelize = require("./config/database");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, "../client/public")
    )
);

app.get("/login", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../client/views/login.html")
    );
});

app.get("/register", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../client/views/register.html")
    );
});

app.use("/api/auth", authRoutes);

sequelize
    .sync()
    .then(() => {
        console.log("Database Connected");

        app.listen(process.env.PORT, () => {
            console.log(`Server Running on ${process.env.PORT}`);
        });
    })
    .catch(console.error);