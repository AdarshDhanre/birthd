const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// Example API (AI effect: return random birthday wishes)
app.get("/api/wish", (req, res) => {
    const wishes = [
        "Happy Birthday Mahi 🎉🎂 May your day be filled with joy!",
        "Wishing you endless happiness and success, Mahi 💖",
        "Mahi, may all your dreams come true this year 🌟",
        "Cheers to your special day 🥳 Stay awesome, Mahi!"
    ];
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
    res.json({ wish: randomWish });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});