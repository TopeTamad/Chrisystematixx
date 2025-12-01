const { DataTypes, Model } = require('sequelize');

class Contact extends Model {}

function defineContact(sequelize) {
  Contact.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING(200), allowNull: false },
      email: { type: DataTypes.STRING(200), allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
    },
    { sequelize, modelName: 'Contact', tableName: 'contacts', timestamps: true }
  );
  return Contact;
}

module.exports = { defineContact, Contact };
