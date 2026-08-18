"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {

    class Comment extends Model {

        static associate(models) {

            Comment.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user"
            });

            Comment.belongsTo(models.Post, {
                foreignKey: "postId",
                as: "post"
            });
        }
    }

    Comment.init({

        postId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        comment: {
            type: DataTypes.TEXT,
            allowNull: false
        }

    }, {
        sequelize,
        modelName: "Comment",
        tableName: "comments",
        timestamps: true
    });

    return Comment;
};