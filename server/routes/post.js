const express = require("express");
const router = express.Router();
const { Post } = require("../models");

// GET posts
router.get("/", async (req, res) => {
    const posts = await Post.findAll();
    res.json(posts);
});

// CREATE post
router.post("/", async (req, res) => {
    await Post.create(req.body);
    res.json("Post created");
});

module.exports = router;