const { Op } = require('sequelize');
const { Announcement } = require('../models');

// GET /api/announcements?search= (Masyarakat & Admin)
const getAllAnnouncements = async (req, res, next) => {
  try {
    const { search } = req.query;
    const whereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { content: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const announcements = await Announcement.findAll({
      where: whereClause,
      order: [
        ['publish_date', 'DESC'],
        ['announcement_id', 'DESC'],
      ],
    });

    return res.status(200).json({
      success: true,
      message: 'Daftar pengumuman berhasil diambil.',
      data: announcements,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/announcements/:id (Masyarakat & Admin)
const getAnnouncementById = async (req, res, next) => {
  try {
    const announcement = await Announcement.findByPk(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Pengumuman tidak ditemukan.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Detail pengumuman berhasil diambil.',
      data: announcement,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/announcements (Admin)
const createAnnouncement = async (req, res, next) => {
  try {
    const { title, content, publish_date } = req.body;

    if (!title || !title.trim() || !content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Judul dan isi pengumuman wajib diisi.',
      });
    }

    const newAnnouncement = await Announcement.create({
      title: title.trim(),
      content: content.trim(),
      publish_date: publish_date || new Date().toISOString().split('T')[0],
    });

    return res.status(201).json({
      success: true,
      message: 'Pengumuman berhasil ditambahkan.',
      data: newAnnouncement,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/announcements/:id (Admin)
const updateAnnouncement = async (req, res, next) => {
  try {
    const { title, content, publish_date } = req.body;
    const announcement = await Announcement.findByPk(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Pengumuman tidak ditemukan.',
      });
    }

    if (!title || !title.trim() || !content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Judul dan isi pengumuman wajib diisi.',
      });
    }

    await announcement.update({
      title: title.trim(),
      content: content.trim(),
      publish_date: publish_date || announcement.publish_date,
    });

    return res.status(200).json({
      success: true,
      message: 'Pengumuman berhasil diperbarui.',
      data: announcement,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/announcements/:id (Admin)
const deleteAnnouncement = async (req, res, next) => {
  try {
    const announcement = await Announcement.findByPk(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Pengumuman tidak ditemukan.',
      });
    }

    await announcement.destroy();

    return res.status(200).json({
      success: true,
      message: 'Pengumuman berhasil dihapus.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllAnnouncements,
  getAnnouncementById,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
};