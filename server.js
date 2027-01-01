//This is sample modification line by local repo
//This is again modification line by remote repo
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const resultRoutes = require("./routes/resultRoutes");

const app = express();


// ==========================
// MIDDLEWARE
// ==========================

app.use(cors());

app.use(express.json());


// ==========================
// HOME
// ==========================

app.get("/", (req, res) => {

    res.json({
        message: "Student Management API is running"
    });

});


// ==========================
// ROUTES
// ==========================

app.use("/api", authRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/results", resultRoutes);



// ==========================
// 404 ERROR HANDLER
// ==========================

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "API route not found"
    });

});


// ==========================
// DATABASE CONNECTION
// ==========================

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {

        console.log("MongoDB connected");

        app.listen(process.env.PORT, () => {

            console.log(
                `Server running at http://localhost:${process.env.PORT}`
            );

        });

    })
    .catch((error) => {

        console.log("MongoDB connection failed");

        console.log(error.message);

    });
