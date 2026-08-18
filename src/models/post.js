"use strict"
const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
    class Post extends Model {
        static associate(models) {
            Post.belongsTo(models.User, {
                foreignKey: "userId",
                as: "user"
            })
            Post.hasMany(models.Comment, {
                foreignKey: "postId",
                as: "comments"
            });
        }
    }
    Post.init({
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        caption: {
            type: DataTypes.STRING,
            allowNull: false
        },
        imageurl: {
            type: DataTypes.STRING,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        visibility: {
            type: DataTypes.ENUM("public", "private"),
            allowNull: false,
            defaultValue: "public"
        }
    }, {
        sequelize,
        modelName: "Post",
        tableName: "posts",
        timestamps: true
    })
    return Post;
}