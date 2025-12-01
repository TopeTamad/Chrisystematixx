const { DataTypes, Model } = require('sequelize');

class Profile extends Model {}

function defineProfile(sequelize) {
  Profile.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      name: { type: DataTypes.STRING(200), allowNull: false, defaultValue: 'Christopher Panoy' },
      headline: { type: DataTypes.STRING(300), allowNull: true },
      bio: { type: DataTypes.TEXT, allowNull: true },
      avatarUrl: { type: DataTypes.STRING(700), allowNull: true },
      github: { type: DataTypes.STRING(500), allowNull: true },
      linkedin: { type: DataTypes.STRING(500), allowNull: true },
      email: { type: DataTypes.STRING(200), allowNull: true },
    },
    { sequelize, modelName: 'Profile', tableName: 'profiles', timestamps: true }
  );
  return Profile;
}

module.exports = { defineProfile, Profile };
