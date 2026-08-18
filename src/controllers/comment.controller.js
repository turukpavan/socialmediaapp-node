const commentService = require("../services/comment.service");

exports.createComment = async (req, res) => {

    try {

        const postId = req.params.postId;
        const userId = req.user.userId;

        await commentService.createComment(
            postId,
            userId,
            req.body.comment
        );

        req.flash(
            "success",
            "Comment added successfully"
        );

        return res.redirect("/");

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/");
    }
};

exports.showUpdate = async (req, res) => {

    try {

        const commentId = req.params.id;

        const userId = req.user.userId;


        const comment =
            await commentService.getCommentById(
                commentId,
                userId
            );


        return res.render(
            "posts/update",
            {
                comment
            }
        );


    } catch (error) {

        req.flash(
            "error",
            error.message
        );

        return res.redirect("/");

    }

};
exports.updateComment = async (req, res) => {

    try {

        const commentId = req.params.id;
        const userId = req.user.userId;
        const commentText = req.body.comment;

        const comment =
            await commentService.updateComment(
                commentId,
                userId,
                commentText
            );

        req.flash(
            "success",
            "Comment updated successfully"
        );

        return res.redirect(
            "/"
        );

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/");
    }
};


exports.deleteComment = async (req, res) => {

    try {

        const commentId = req.params.id;
        const userId = req.user.userId;

        await commentService.deleteComment(
            commentId,
            userId
        );

        req.flash(
            "success",
            "Comment deleted successfully"
        );

        return res.redirect("/");

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/");
    }
};