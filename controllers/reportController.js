const { Op } = require('sequelize');
const { Report, User, Category, Response } = require('../models');

// GET /api/reports?search=&status=
const getAllReports = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const whereClause = {};

    // Masyarakat hanya bisa melihat laporan miliknya sendiri
    if (req.user.role === 'masyarakat') {
      whereClause.user_id = req.user.user_id;
    }

    if (status) {
      whereClause.status = status;
    }

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { location: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const reports = await Report.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'reporter', attributes: ['user_id', 'name', 'email', 'phone'] },
        { model: Category, as: 'category', attributes: ['category_id', 'name'] },
      ],
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'Daftar laporan berhasil diambil.',
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/reports/:id
const getReportById = async (req, res, next) => {
  try {
    const report = await Report.findByPk(req.params.id, {
      include: [
        { model: User, as: 'reporter', attributes: ['user_id', 'name', 'email', 'phone'] },
        { model: Category, as: 'category', attributes: ['category_id', 'name', 'description'] },
        {
          model: Response,
          as: 'responses',
          include: [{ model: User, as: 'admin', attributes: ['user_id', 'name', 'email'] }],
        },
      ],
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    // Pastikan masyarakat tidak bisa mengakses laporan milik orang lain
    if (req.user.role === 'masyarakat' && report.user_id !== req.user.user_id) {
      return res.status(403).json({
        success: false,
        message: 'Anda tidak memiliki akses ke laporan ini.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail laporan berhasil diambil.',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/reports
const createReport = async (req, res, next) => {
  try {
    const { category_id, title, description, location } = req.body;

    if (!category_id || !title || !description || !location) {
      return res.status(400).json({
        success: false,
        message: 'Kategori, judul, deskripsi, dan lokasi wajib diisi.',
      });
    }

    const category = await Category.findByPk(category_id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Kategori tidak ditemukan.',
      });
    }

    const evidencePhoto = req.file ? `/uploads/${req.file.filename}` : null;

    const newReport = await Report.create({
      user_id: req.user.user_id,
      category_id,
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
      evidence_photo: evidencePhoto,
      status: 'Terkirim',
    });

    return res.status(201).json({
      success: true,
      message: 'Laporan pengaduan berhasil dikirim.',
      data: newReport,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/reports/:id (Masyarakat mengubah laporan miliknya selama status masih 'Terkirim')
const updateReport = async (req, res, next) => {
  try {
    const { category_id, title, description, location } = req.body;
    const report = await Report.findByPk(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    if (req.user.role === 'masyarakat' && report.user_id !== req.user.user_id) {
      return res.status(403).json({
        success: false,
        message: 'Anda tidak berhak mengubah laporan milik orang lain.',
      });
    }

    if (req.user.role === 'masyarakat' && report.status !== 'Terkirim') {
      return res.status(400).json({
        success: false,
        message: 'Laporan yang sudah diproses atau selesai tidak dapat diubah.',
      });
    }

    if (category_id) {
      const category = await Category.findByPk(category_id);
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Kategori tidak ditemukan.',
        });
      }
    }

    const evidencePhoto = req.file ? `/uploads/${req.file.filename}` : report.evidence_photo;

    await report.update({
      category_id: category_id || report.category_id,
      title: title ? title.trim() : report.title,
      description: description ? description.trim() : report.description,
      location: location ? location.trim() : report.location,
      evidence_photo: evidencePhoto,
    });

    return res.status(200).json({
      success: true,
      message: 'Laporan berhasil diperbarui.',
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/reports/:id/status (Admin mengubah status laporan)
const updateReportStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Terkirim', 'Diproses', 'Selesai'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status tidak valid. Pilih antara 'Terkirim', 'Diproses', atau 'Selesai'.",
      });
    }

    const report = await Report.findByPk(req.params.id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    await report.update({ status });

    return res.status(200).json({
      success: true,
      message: `Status laporan berhasil diubah menjadi '${status}'.`,
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/reports/:id
const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findByPk(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    if (req.user.role === 'masyarakat') {
      if (report.user_id !== req.user.user_id) {
        return res.status(403).json({
          success: false,
          message: 'Anda tidak berhak menghapus laporan milik orang lain.',
        });
      }
      if (report.status !== 'Terkirim') {
        return res.status(400).json({
          success: false,
          message: 'Laporan yang sudah diproses atau selesai tidak dapat dihapus.',
        });
      }
    }

    await report.destroy();

    return res.status(200).json({
      success: true,
      message: 'Laporan berhasil dihapus.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllReports,
  getReportById,
  createReport,
  updateReport,
  updateReportStatus,
  deleteReport,
};