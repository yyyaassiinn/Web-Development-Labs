import { createRequire } from "node:module";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const require = createRequire(import.meta.url);
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cors());

const Post = mongoose.model("Post", new mongoose.Schema({
  id: { type: Number, required: true },
  name: { type: String, required: true, trim: true },
  content: { type: String, required: true, trim: true },
  comments: [{ comment: { type: String, required: true, trim: true } }],
}));

const formatPost = (post) => ({
  id: post.id,
  name: post.name,
  content: post.content,
  comments: post.comments.map(({ comment }) => ({ comment })),
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts.map(formatPost));
});

app.get("/posts/:id", async (req, res) => {
  const post = await Post.findOne({ id: Number(req.params.id) });
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(formatPost(post));
});

app.post("/posts", async (req, res) => {
  const lastPost = await Post.findOne().sort({ id: -1 });
  const nextId = (lastPost?.id ?? 0) + 1;
  const post = await Post.create({ ...req.body, id: nextId });
  res.status(201).json(formatPost(post));
});

app.get("/posts/:id/comments", async (req, res) => {
  const post = await Post.findOne({ id: Number(req.params.id) });
  if (!post) return res.status(404).json({ error: "Post not found" });
  res.json(post.comments);
});

app.post("/posts/:id/comments", async (req, res) => {
  const post = await Post.findOne({ id: Number(req.params.id) });
  if (!post) return res.status(404).json({ error: "Post not found" });

  post.comments.push({ comment: req.body.comment });
  await post.save();
  res.status(201).json({ comment: req.body.comment });
});



mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exitCode = 1;
  });
