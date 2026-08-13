const express = require("express");
const port=3000;
const cors = require("cors");

const app=express();

app.use(cors());

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "AI Chatbot backend is running"
    });
});


app.listen(port , ()=>{
     console.log(`Server running on port ${port}`);
})