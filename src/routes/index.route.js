const express = require ("express"); 
const router = express.Router();
const authRoutes = require("./auth.route")
const homeRoutes = require("./home.route")
const postsRoutes = require("./posts.route")
const commentRoutes = require("./comment.route")
router.use("/auth",authRoutes);
router.use("/",homeRoutes);
router.use("/posts",postsRoutes)
router.use("/posts",commentRoutes)

module.exports = router