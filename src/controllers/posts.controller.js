const postService = require("../services/posts.service");

exports.showCreatePost = (req, res) => {
    return res.render("posts/create/index");
};

exports.createPost = async (req, res) => {
    try {
        const userId = req.user.userId;
        await postService.createPost(
            userId,
            req.body,
            req.file
        );
        req.flash("success", "Post created successfully");
        return res.redirect("/");
    } catch (error) {
        req.flash("error", error.message);
        return res.redirect("/posts/create");
    }
};

exports.showPost = async (req, res) => {

    try {

        const postId = req.params.id;
        const userId = req.user.userId;

        const post = await postService.getPostWithComments(
            postId,
            userId
        );

        return res.render("posts/detail/index", {
            post,
            currentUserId: userId
        });

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/home");
    }
};