const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const jwt = require('jsonwebtoken');

const { getSequelize } = require('./db');
const { defineAdminUser, AdminUser } = require('./models/AdminUser');
const { defineProject } = require('./models/Project');
const { defineCertificate } = require('./models/Certificate');
const { defineContact } = require('./models/Contact');
const { defineProfile } = require('./models/Profile');

const app = express();

app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));

// Health check always available
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', name: 'CHRISYSTEMATIXX', time: new Date().toISOString() });
});

// Conditional DB init
const sequelize = getSequelize();
if (sequelize) {
  // Define models
  defineAdminUser(sequelize);
  defineProject(sequelize);
  defineCertificate(sequelize);
  defineContact(sequelize);
  defineProfile(sequelize);

  // Optional sync
  const shouldSync = /^true$/i.test(process.env.DB_SYNC || 'false');
  if (shouldSync) {
    sequelize.sync().then(async () => {
      // Optional seed admin
      const seedAdmin = /^true$/i.test(process.env.SEED_ADMIN || 'false');
      if (seedAdmin) {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        if (email && password) {
          let user = await AdminUser.findOne({ where: { email } });
          if (!user) {
            user = AdminUser.build({ email });
            await user.setPassword(password);
            await user.save();
            // eslint-disable-next-line no-console
            console.log('Seeded admin user:', email);
          }
        }
      }
    }).catch((e) => {
      // eslint-disable-next-line no-console
      console.error('DB sync error:', e.message);
    });
  }

  // Mount routes
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/projects', require('./routes/projects'));
  app.use('/api/certificates', require('./routes/certificates'));
  app.use('/api/profile', require('./routes/profile'));
  app.use('/api/contacts', require('./routes/contacts'));
  app.use('/api/uploads', require('./routes/uploads'));
} else {
  // Warn once when DB is not configured
  // eslint-disable-next-line no-console
  console.log('DATABASE_URL not set. DB-backed routes are disabled.');
}

module.exports = app;
