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
                order: [["createdAt", "DESC"]]
            }
        ],

        order: [["createdAt", "DESC"]]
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

const getPostForUpdate = async (
    postId,
    userId
) => {

    const post = await Post.findOne({
        where: {
            id: postId,
            userId: userId
        }
    });

    if (!post) {

        throw new Error(
            "Post not found or you are not allowed to edit this post"
        );

    }

    return post;
};

const updatePost = async (
    postId,
    userId,
    data,
    file
) => {
    const post = await Post.findOne({
        where: {
            id: postId,
            userId: userId
        }
    });
    if (!post) {
        throw new Error(
            "Post not found or you are not allowed to edit this post"
        );
    }
    let imageurl = post.imageurl;
    if (file) {
        imageurl =
            await cloudinaryService.uploadImage(
                file.buffer
            );
    }
    post.caption =
        data.caption;
    post.location =
        data.location;
    post.visibility =
        data.visibility;
    post.imageurl =
        imageurl;

    await post.save();
    return post;
};

const deletePost = async (
    postId,
    userId
) => {
    const post = await Post.findOne({
        where: {
            id: postId,
            userId: userId
        }
    });
    if (!post) {
        throw new Error(
            "Post not found or you are not allowed to delete this post"
        );
    }
    await post.destroy();

};

module.exports = {
    getAllPosts,
    createPost,
    getPostWithComments,
    getPostForUpdate,
    updatePost,    deletePost

};