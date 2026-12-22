const { Sequelize } = require('sequelize');
const pg = require('pg');
require('dotenv').config();

const isProduction = process.env.NODE_ENV === 'production';

const sequelize = process.env.DATABASE_URL
  ? new Sequelize(process.env.DATABASE_URL, {
      dialect: 'postgres',
      dialectModule: pg, // Wajib agar Sequelize tidak error saat deploy di Vercel
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
    })
  : new Sequelize(
      process.env.DB_DATABASE || 'smartlapor',
      process.env.DB_USER || 'postgres',
      process.env.DB_PASSWORD || '',
      {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 5432,
        dialect: 'postgres',
        dialectModule: pg,
        logging: false,
        ...(isProduction && {
          dialectOptions: {
            ssl: { require: true, rejectUnauthorized: false },
          },
        }),
      }
    );

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database PostgreSQL berhasil terhubung.');
  } catch (error) {
    console.error('Gagal terhubung ke database:', error.message);
    throw error;
  }
};

module.exports = { sequelize, connectDB };