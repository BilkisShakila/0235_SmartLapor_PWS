const { Op } = require('sequelize');
const { Category } = require('../models');

// GET /api/categories?search=
const getAllCategories = async (req, res, next) => {
  try {
    const { search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause.name = { [Op.iLike]: `%${search}%` };
    }

    const categories = await Category.findAll({
      where: whereClause,
      order: [['category_id', 'ASC']],
    });

    return res.status(200).json({
      success: true,
      message: 'Daftar kategori berhasil diambil.',
      data: categories,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/categories/:id
const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail kategori berhasil diambil.',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/categories (Admin)
const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori wajib diisi.',
      });
    }

    const existing = await Category.findOne({
      where: { name: { [Op.iLike]: name.trim() } },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'Kategori sudah ada.',
      });
    }

    const newCategory = await Category.create({
      name: name.trim(),
      description: description || null,
    });

    return res.status(201).json({
      success: true,
      message: 'Kategori berhasil ditambahkan.',
      data: newCategory,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/categories/:id (Admin)
const updateCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Nama kategori wajib diisi.',
      });
    }

    const duplicate = await Category.findOne({
      where: {
        name: { [Op.iLike]: name.trim() },
        category_id: { [Op.ne]: category.category_id },
      },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: 'Nama kategori sudah digunakan.',
      });
    }

    await category.update({
      name: name.trim(),
      description: description !== undefined ? description : category.description,
    });

    return res.status(200).json({
      success: true,
      message: 'Kategori berhasil diperbarui.',
      data: category,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/categories/:id (Admin)
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    await category.destroy();

    return res.status(200).json({
      success: true,
      message: 'Kategori berhasil dihapus.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};