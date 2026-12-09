const express = require ("express");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// Health check api
app.get("/api/health", (req, res)=>{
    res.status(200).json({
        success: true,
        message: "DeployHub API is running",
    });
});

module.exports = app;