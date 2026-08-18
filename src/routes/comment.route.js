const router = require("express").Router();
const commentController = require("../controllers/comment.controller");
const authMiddleware = require("../middleware/auth.middleware");

router.post(
    "/:postId/comments",
    authMiddleware,
    commentController.createComment
);

router.get("/comments/:id/edit",authMiddleware,commentController.showUpdate)

router.post(
    "/comments/:id/edit",
    authMiddleware,
    commentController.updateComment
);

router.post(
    "/comments/:id",
    authMiddleware,
    commentController.deleteComment
);

module.exports = router;