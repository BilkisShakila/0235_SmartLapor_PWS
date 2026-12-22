const { Op } = require('sequelize');
const { Response, Report, User } = require('../models');

// GET /api/responses?search= (Admin)
const getAllResponses = async (req, res, next) => {
  try {
    const { search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { content: { [Op.iLike]: `%${search}%` } },
        { '$report.title$': { [Op.iLike]: `%${search}%` } },
      ];
    }

    const responses = await Response.findAll({
      where: whereClause,
      include: [
        { model: Report, as: 'report', attributes: ['report_id', 'title', 'status'] },
        { model: User, as: 'admin', attributes: ['user_id', 'name', 'email'] },
      ],
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      message: 'Daftar tanggapan berhasil diambil.',
      data: responses,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/responses/:id (Admin)
const getResponseById = async (req, res, next) => {
  try {
    const response = await Response.findByPk(req.params.id, {
      include: [
        { model: Report, as: 'report', attributes: ['report_id', 'title', 'location', 'status'] },
        { model: User, as: 'admin', attributes: ['user_id', 'name', 'email'] },
      ],
    });

    if (!response) {
      return res.status(404).json({
        success: false,
        message: 'Tanggapan tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail tanggapan berhasil diambil.',
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/reports/:id/responses (Masyarakat pemilik laporan & Admin)
const getResponsesByReport = async (req, res, next) => {
  try {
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
        message: 'Anda tidak memiliki akses ke tanggapan laporan ini.',
      });
    }

    const responses = await Response.findAll({
      where: { report_id: report.report_id },
      include: [{ model: User, as: 'admin', attributes: ['user_id', 'name', 'email'] }],
      order: [['created_at', 'ASC']],
    });

    return res.status(200).json({
      success: true,
      message: responses.length > 0 ? 'Tanggapan petugas berhasil diambil.' : 'Belum ada tanggapan petugas.',
      data: responses,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/responses (Admin)
const createResponse = async (req, res, next) => {
  try {
    const { report_id, content } = req.body;

    if (!report_id || !content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'ID laporan dan isi tanggapan wajib diisi.',
      });
    }

    const report = await Report.findByPk(report_id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Laporan tidak ditemukan.',
      });
    }

    const newResponse = await Response.create({
      report_id,
      user_id: req.user.user_id,
      content: content.trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Tanggapan berhasil ditambahkan.',
      data: newResponse,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/responses/:id (Admin)
const updateResponse = async (req, res, next) => {
  try {
    const { content } = req.body;
    const response = await Response.findByPk(req.params.id);

    if (!response) {
      return res.status(404).json({
        success: false,
        message: 'Tanggapan tidak ditemukan.',
      });
    }

    if (!content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Isi tanggapan wajib diisi.',
      });
    }

    await response.update({ content: content.trim() });

    return res.status(200).json({
      success: true,
      message: 'Tanggapan berhasil diperbarui.',
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/responses/:id (Admin)
const deleteResponse = async (req, res, next) => {
  try {
    const response = await Response.findByPk(req.params.id);

    if (!response) {
      return res.status(404).json({
        success: false,
        message: 'Tanggapan tidak ditemukan.',
      });
    }

    await response.destroy();

    return res.status(200).json({
      success: true,
      message: 'Tanggapan berhasil dihapus.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllResponses,
  getResponseById,
  getResponsesByReport,
  createResponse,
  updateResponse,
  deleteResponse,
};