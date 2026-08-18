const router = require("express").Router();
const authMiddleware = require('../middleware/auth.middleware')
const postsController = require('../controllers/posts.controller')
const upload = require("../middleware/upload.middleware")

router.get("/create",authMiddleware,postsController.showCreatePost);
router.post("/create",authMiddleware,upload.single("image"),postsController.createPost)
router.get("/:id",authMiddleware, postsController.showPost);
router.get( "/:id/edit", authMiddleware, postsController.showUpdatePost);

router.post("/:id/update", authMiddleware, upload.single("image"), postsController.updatePost);

router.post("/:id/delete", authMiddleware, postsController.deletePost);
module.exports = router