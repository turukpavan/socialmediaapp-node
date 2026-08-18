const router = require("express").Router();
const commentController = require("../controllers/comment.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
    "/:postId/comments",
    authMiddleware,
    commentController.createComment
);

router.put(
    "/comments/:id",
    authMiddleware,
    commentController.updateComment
);

router.delete(
    "/comments/:id",
    authMiddleware,
    commentController.deleteComment
);

module.exports = router;