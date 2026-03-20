const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

app.get("/", async (req, res) => {
    await client.connect();
    const db = client.db("btech");
    const data = await db.collection("success").find().toArray();
    res.json(data);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});