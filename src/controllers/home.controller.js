const postService = require("../services/posts.service.js")
exports.showHome = async(req,res)=>{
    try {
        const posts = await postService.getAllPosts(req.user.userId);
        res.render("home/index",{posts})
    } catch (error) {
          req.flash("error", error.message);
            return res.redirect("/");
    }
}