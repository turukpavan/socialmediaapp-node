const router = require("express").Router();
const authMiddleware = require('../middleware/auth.middleware')
const postsController = require('../controllers/posts.controller')
const upload = require("../middleware/upload.middleware")

router.get("/create",authMiddleware,postsController.showCreatePost);
router.post("/create",authMiddleware,upload.single("image"),postsController.createPost)
router.get("/:id",authMiddleware, postsController.showPost);
module.exports = router