const express = require('express');
const router = express.Router();

const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const authController = require('../controllers/authController');
const categoryController = require('../controllers/categoryController');
const reportController = require('../controllers/reportController');
const responseController = require('../controllers/responseController');
const userController = require('../controllers/userController');
const announcementController = require('../controllers/announcementController');

// ==================== AUTH ====================
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/refresh', authController.refresh);
router.post('/auth/logout', authController.logout);

// ==================== CATEGORIES ====================
router.get('/categories', authenticateToken, categoryController.getAllCategories);
router.get('/categories/:id', authenticateToken, categoryController.getCategoryById);
router.post('/categories', authenticateToken, authorizeRole('admin'), categoryController.createCategory);
router.put('/categories/:id', authenticateToken, authorizeRole('admin'), categoryController.updateCategory);
router.delete('/categories/:id', authenticateToken, authorizeRole('admin'), categoryController.deleteCategory);

// ==================== REPORTS ====================
router.get('/reports', authenticateToken, reportController.getAllReports);
router.get('/reports/:id', authenticateToken, reportController.getReportById);
router.post('/reports', authenticateToken, upload.single('evidence_photo'), reportController.createReport);
router.put('/reports/:id', authenticateToken, upload.single('evidence_photo'), reportController.updateReport);
router.patch('/reports/:id/status', authenticateToken, authorizeRole('admin'), reportController.updateReportStatus);
router.delete('/reports/:id', authenticateToken, reportController.deleteReport);

// ==================== RESPONSES ====================
router.get('/reports/:id/responses', authenticateToken, responseController.getResponsesByReport);
router.get('/responses', authenticateToken, authorizeRole('admin'), responseController.getAllResponses);
router.get('/responses/:id', authenticateToken, authorizeRole('admin'), responseController.getResponseById);
router.post('/responses', authenticateToken, authorizeRole('admin'), responseController.createResponse);
router.put('/responses/:id', authenticateToken, authorizeRole('admin'), responseController.updateResponse);
router.delete('/responses/:id', authenticateToken, authorizeRole('admin'), responseController.deleteResponse);

// ==================== USERS & PROFILE ====================
// Route /users/profile wajib di atas /users/:id agar tidak tertukar
router.get('/users/profile', authenticateToken, userController.getProfile);
router.put('/users/profile', authenticateToken, userController.updateProfile);
router.get('/users', authenticateToken, authorizeRole('admin'), userController.getAllUsers);
router.get('/users/:id', authenticateToken, authorizeRole('admin'), userController.getUserById);
router.post('/users', authenticateToken, authorizeRole('admin'), userController.createUser);
router.put('/users/:id', authenticateToken, authorizeRole('admin'), userController.updateUser);
router.delete('/users/:id', authenticateToken, authorizeRole('admin'), userController.deleteUser);

// ==================== ANNOUNCEMENTS ====================
router.get('/announcements', authenticateToken, announcementController.getAllAnnouncements);
router.get('/announcements/:id', authenticateToken, announcementController.getAnnouncementById);
router.post('/announcements', authenticateToken, authorizeRole('admin'), announcementController.createAnnouncement);
router.put('/announcements/:id', authenticateToken, authorizeRole('admin'), announcementController.updateAnnouncement);
router.delete('/announcements/:id', authenticateToken, authorizeRole('admin'), announcementController.deleteAnnouncement);

module.exports = router;