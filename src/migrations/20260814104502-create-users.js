'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

     await queryInterface.createTable('users', 
      { id: {
        type : Sequelize.INTEGER,
        autoIncrement : true,
        primaryKey : true,
        unique : true,
        allowNull : true
      },
      name : {
        type : Sequelize.STRING,
        allowNull : false,
      },
      email : {
        type : Sequelize.STRING,
        unique : true,
        allowNull : false
      },
      password : {
        type : Sequelize.STRING,
        allowNull : false,
      }
      },{
        timestamps: true
      });
     
  },

  async down (queryInterface, Sequelize) {
      await queryInterface.dropTable('users');     
  }
};
