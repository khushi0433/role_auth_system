import express from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

let content = [
  { id: 1, title: 'Welcome Post', body: 'Welcome to our blog!', author: 'Admin' },
  { id: 2, title: 'Getting Started', body: 'How to get started with our platform', author: 'Editor' },
  { id: 3, title: 'Latest Updates', body: 'Check out our latest features and updates', author: 'Admin' }
];

router.get('/content', authenticateToken, authorizeRoles('admin', 'editor', 'viewer'), (req, res) => {
  res.json(content);
});

router.get('/content/:id', authenticateToken, authorizeRoles('admin', 'editor', 'viewer'), (req, res) => {
  const id = parseInt(req.params.id);
  const contentItem = content.find(item => item.id === id);
  if (!contentItem) {
    return res.status(404).json({ message: 'Content not found' });
  }
  res.json(contentItem);
});

router.get('/profile', authenticateToken, authorizeRoles('admin', 'editor', 'viewer'), (req, res) => {
  const user = req.user;
  res.json({
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role
  });
});

export default router;
