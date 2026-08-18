const { Comment, User} = require("../models");

const createComment = async (postId, userId, comment) => {

    if (!comment || !comment.trim()) {
        throw new Error("Comment cannot be empty");
    }

    return await Comment.create({
        postId,
        userId,
        comment: comment.trim()
    });
};

const updateComment = async (commentId, userId, commentText) => {

    const comment = await Comment.findOne({
        where: {
            id: commentId,
            userId: userId
        }
    });

    if (!comment) {
        throw new Error("Comment not found");
    }

    comment.comment = commentText;

    await comment.save();

    return comment;
};

const deleteComment = async (commentId, userId) => {

    const comment = await Comment.findOne({
        where: {
            id: commentId,
            userId: userId
        }
    });

    if (!comment) {
        throw new Error("Comment not found");
    }

    await comment.destroy();
};

const getCommentById = async (commentId, userId) => {

    const comment = await Comment.findOne({
        where: {
            id: commentId,
            userId: userId
        },

        include: [
            {
                model: User,
                as: "user",
                attributes: [
                    "id",
                    "name"
                ]
            }
        ]
    });

    if (!comment) {
        throw new Error("Comment not found");
    }

    return comment;
};

module.exports = {createComment, updateComment, deleteComment, getCommentById}