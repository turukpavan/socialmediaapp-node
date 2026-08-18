'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    await queryInterface.createTable(
      'posts',
      {
        id: {
          type: Sequelize.INTEGER,
          allowNull: false,
          autoIncrement: true,
          primaryKey: true
        },

        userId: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'users',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'CASCADE'
        },

        caption: {
          type: Sequelize.STRING,
          allowNull: false
        },

        imageurl: {
          type: Sequelize.STRING,
          allowNull: false
        },

        location: {
          type: Sequelize.STRING,
          allowNull: false
        },
        visibility : {
          type : Sequelize.ENUM("public","private"),
          defaultValue : "public",
          allowNull : false
        },

        createdAt: {
          type: Sequelize.DATE,
          allowNull: false
        },

        updatedAt: {
          type: Sequelize.DATE,
          allowNull: false
        }
      },
      {
        timestamps: true
      }
    );
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.dropTable('posts');

  }
};