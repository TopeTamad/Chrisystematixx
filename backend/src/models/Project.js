const { DataTypes, Model } = require('sequelize');

class Project extends Model {}

function defineProject(sequelize) {
  Project.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      title: { type: DataTypes.STRING(200), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      tags: { type: DataTypes.STRING(300), allowNull: true }, // comma-separated
      url: { type: DataTypes.STRING(500), allowNull: true },
      repo: { type: DataTypes.STRING(500), allowNull: true },
      imageUrl: { type: DataTypes.STRING(700), allowNull: true },
      order: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      published: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    },
    { sequelize, modelName: 'Project', tableName: 'projects', timestamps: true }
  );
  return Project;
}

module.exports = { defineProject, Project };
