const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const jwt = require("jsonwebtoken")

const filePath = path.join(__dirname, "../data/posts.json");
const userFile = path.join(__dirname, "../data/users.json");

const SECRET_KEY = "mysecretkey"; 

function readUsers() {
  if (!fs.existsSync(userFile)) return [];
  return JSON.parse(fs.readFileSync(userFile, "utf8") || "[]");
}
function writeUsers(users) {
  fs.writeFileSync(userFile, JSON.stringify(users));
}

function readPosts() {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}


function writePosts(posts) {
  fs.writeFileSync(filePath, JSON.stringify(posts));
}


function getAllPosts(req, res) {
  res.json(readPosts());
}


function getPostById(req, res) {
  const posts = readPosts();
  const post = posts.find((p) => p.id === req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json(post);
}


function createPost(req, res) {
  const { title, content, author } = req.body;
  console.log('data',req.body)
  if (!title || !content || !author) {
    return res.status(400).json({ message: "All fields required" });
  }

  const posts = readPosts();
  const newPost = {
    id: uuidv4(),
    title,
    content,
    author
  };
  posts.push(newPost);
  writePosts(posts);

  res.status(201).json(newPost);
}


function updatePost(req, res) {
  const posts = readPosts();
  const index = posts.findIndex((p) => p.id === req.params.id);

  if (index === -1) return res.status(404).json({ message: "Post not found" });

  const { title, content, author } = req.body;
  posts[index] = {
    ...posts[index],
    title: title || posts[index].title,
    content: content || posts[index].content,
    author: author || posts[index].author,
  };

  writePosts(posts);
  res.json(posts[index]);
}

// DELETE post
function deletePost(req, res) {
  const posts = readPosts();
  const updated = posts.filter((p) => p.id !== req.params.id);

  if (updated.length === posts.length) {
    return res.status(404).json({ message: "Post not found" });
  }

  writePosts(updated);
  res.json({ message: "Post deleted" });
}

function signupOrLogin(req, res) {
  const { email, password, name } = req.body;
  console.log("Incoming:", req.body);

  if (!email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  const users = readUsers();

  let user = users.find((u) => u.email === email);

  if (user) {
    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, {
      expiresIn: "1h",
    });

    return res.json({ message: "Login successful", token });
  }

  const newUser = { id: uuidv4(), name, email, password };
  users.push(newUser);
  writeUsers(users);

  const token = jwt.sign({ id: newUser.id, email: newUser.email }, SECRET_KEY, {
    expiresIn: "1h",
  });

  res.status(201).json({ message: "Signup successful", token });
}




module.exports = {getAllPosts,getPostById,createPost,updatePost,deletePost,signupOrLogin};
