const { Sequelize } = require('sequelize');

let sequelize = null;

function getSequelize() {
  if (sequelize) return sequelize;
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return null;
  sequelize = new Sequelize(databaseUrl, {
    dialect: 'mariadb',
    logging: false,
    dialectOptions: {},
  });
  return sequelize;
}

module.exports = { getSequelize };
