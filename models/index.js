const { sequelize } = require('../config/db');
const User = require('./User');
const Category = require('./Category');
const Report = require('./Report');
const Response = require('./Response');
const Announcement = require('./Announcement');

// User 1:N Report
User.hasMany(Report, { foreignKey: 'user_id', as: 'reports', onDelete: 'RESTRICT' });
Report.belongsTo(User, { foreignKey: 'user_id', as: 'reporter' });

// Category 1:N Report
Category.hasMany(Report, { foreignKey: 'category_id', as: 'reports', onDelete: 'RESTRICT' });
Report.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// Report 1:N Response (ON DELETE CASCADE)
Report.hasMany(Response, { foreignKey: 'report_id', as: 'responses', onDelete: 'CASCADE' });
Response.belongsTo(Report, { foreignKey: 'report_id', as: 'report' });

// User (Admin) 1:N Response
User.hasMany(Response, { foreignKey: 'user_id', as: 'responses', onDelete: 'RESTRICT' });
Response.belongsTo(User, { foreignKey: 'user_id', as: 'admin' });

module.exports = {
  sequelize,
  User,
  Category,
  Report,
  Response,
  Announcement,
};