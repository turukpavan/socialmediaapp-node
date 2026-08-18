const { Post, User, Comment } = require("../models/index");
const { Op } = require("sequelize");
const cloudinaryService = require("./cloudinary.service")
const getAllPosts = async (userId) => {

    const posts = await Post.findAll({
        where: {
            [Op.or]: [
                {
                    visibility: "public"
                },
                {
                    visibility: "private",
                    userId: userId
                }
            ]
        },

        include: [
            {
                model: User,
                as: "user",
                attributes: ["id", "name"]
            }
        ]
    });

    return posts;
};

const createPost = async (userId, data, file) => {

    if (!file) {
        throw new Error("Post image is required");
    }

    const imageurl =
        await cloudinaryService.uploadImage(file.buffer);

    const post = await Post.create({
        userId,
        caption: data.caption,
        imageurl,
        location: data.location,
        visibility: data.visibility
    });

    return post;
};

const getPostWithComments = async (postId, userId) => {

    const post = await Post.findOne({
        where: {
            id: postId
        },

        include: [

            {
                model: User,
                as: "user",
                attributes: ["id", "name"]
            },

            {
                model: Comment,
                as: "comments",

                include: [
                    {
                        model: User,
                        as: "user",
                        attributes: ["id", "name"]
                    }
                ],

                order: [
                    ["createdAt", "DESC"]
                ]
            }
        ]
    });

    if (!post) {
        throw new Error("Post not found");
    }

    // Private post protection
    if (
        post.visibility === "private" &&
        post.userId !== userId
    ) {
        throw new Error("You cannot view this post");
    }

    return post;
};

module.exports = {
    getAllPosts,
    createPost,
    getPostWithComments
};