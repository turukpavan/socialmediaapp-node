const postService = require("../services/posts.service");

exports.showHome = async (req, res) => {

    try {

        const posts = await postService.getAllPosts(
            req.user.userId
        );

        return res.render("home/index", {
            posts,
            currentUserId: req.user.userId
        });

    } catch (error) {

        req.flash("error", error.message);

        return res.redirect("/");
    }
};