const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcryptjs');

class AdminUser extends Model {
  async setPassword(password) {
    const salt = await bcrypt.genSalt(10);
    this.passwordHash = await bcrypt.hash(password, salt);
  }
  async checkPassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

function defineAdminUser(sequelize) {
  AdminUser.init(
    {
      id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
      email: { type: DataTypes.STRING(190), unique: true, allowNull: false },
      passwordHash: { type: DataTypes.STRING(255), allowNull: false },
    },
    { sequelize, modelName: 'AdminUser', tableName: 'admin_users', timestamps: true }
  );
  return AdminUser;
}

module.exports = { defineAdminUser, AdminUser };
