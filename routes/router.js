const express = require("express");
const router = express.Router();
const postController = require("../controllers/postcontrollers");
const authMiddleware = require("../middleware/authmiddleware");


router.post("/signup", postController.signupOrLogin);


router.get("/posts", postController.getAllPosts);
router.get("/posts/:id", authMiddleware, postController.getPostById);
router.post("/posts", authMiddleware, postController.createPost);
router.put("/posts/:id", authMiddleware, postController.updatePost);
router.delete("/posts/:id", authMiddleware, postController.deletePost);

module.exports = router;
