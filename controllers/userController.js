const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const { User } = require('../models');

// GET /api/users/profile (Masyarakat & Admin)
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.user_id, {
      attributes: { exclude: ['password', 'refresh_token'] },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Profil pengguna tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Profil pribadi berhasil diambil.',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/profile (Masyarakat & Admin)
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByPk(req.user.user_id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama wajib diisi.',
      });
    }

    await user.update({
      name: name.trim(),
      phone: phone !== undefined ? phone : user.phone,
    });

    return res.status(200).json({
      success: true,
      message: 'Profil pribadi berhasil diperbarui.',
      data: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/users?search= (Admin)
const getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const users = await User.findAll({
      where: whereClause,
      attributes: { exclude: ['password', 'refresh_token'] },
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'Daftar pengguna berhasil diambil.',
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:id (Admin)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['password', 'refresh_token'] },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail pengguna berhasil diambil.',
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/users (Admin)
const createUser = async (req, res, next) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Nama, email, dan kata sandi wajib diisi.',
      });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email sudah terdaftar.',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name: name.trim(),
      email: email.trim(),
      password: hashedPassword,
      phone: phone || null,
      role: role === 'admin' ? 'admin' : 'masyarakat',
    });

    return res.status(201).json({
      success: true,
      message: 'Pengguna berhasil ditambahkan.',
      data: {
        user_id: newUser.user_id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/:id (Admin)
const updateUser = async (req, res, next) => {
  try {
    const { name, email, password, phone, role } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    if (email && email !== user.email) {
      const duplicate = await User.findOne({ where: { email } });
      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: 'Email sudah digunakan oleh pengguna lain.',
        });
      }
    }

    const updateData = {
      name: name ? name.trim() : user.name,
      email: email ? email.trim() : user.email,
      phone: phone !== undefined ? phone : user.phone,
      role: role && ['masyarakat', 'admin'].includes(role) ? role : user.role,
    };

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    await user.update(updateData);

    return res.status(200).json({
      success: true,
      message: 'Data pengguna berhasil diperbarui.',
      data: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/users/:id (Admin)
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Pengguna tidak ditemukan.',
      });
    }

    if (user.user_id === req.user.user_id) {
      return res.status(400).json({
        success: false,
        message: 'Tidak dapat menghapus akun sendiri yang sedang login.',
      });
    }

    await user.destroy();

    return res.status(200).json({
      success: true,
      message: 'Pengguna berhasil dihapus.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};