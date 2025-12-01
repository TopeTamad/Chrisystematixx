const { DataTypes, Model } = require('sequelize');

class Certificate extends Model {}

function defineCertificate(sequelize) {
  Certificate.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      issuer: { type: DataTypes.STRING(200), allowNull: true },
      issueDate: { type: DataTypes.DATEONLY, allowNull: true },
      credentialId: { type: DataTypes.STRING(200), allowNull: true },
      verifyUrl: { type: DataTypes.STRING(700), allowNull: true },
      imageUrl: { type: DataTypes.STRING(700), allowNull: true },
      order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
    },
    { sequelize, modelName: 'Certificate', tableName: 'certificates', timestamps: true }
  );
  return Certificate;
}

module.exports = { defineCertificate, Certificate };
