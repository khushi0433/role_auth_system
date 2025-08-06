import express from 'express';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

let content = [
  { id: 1, title: 'Welcome Post', body: 'Welcome to our blog!', author: 'Admin' },
  { id: 2, title: 'Getting Started', body: 'How to get started with our platform', author: 'Editor' }
];

router.get('/content', authenticateToken, authorizeRoles('admin', 'editor'), (req, res) => {
  res.json(content);
});

router.post('/content', authenticateToken, authorizeRoles('admin', 'editor'), (req, res) => {
  const { title, body } = req.body;

  if (!title || !body) {
    return res.status(400).json({ message: 'Title and body are required' });
  }

  const newContent = {
    id: content.length + 1,
    title,
    body,
    author: req.user.username
  };

  content.push(newContent);
  res.status(201).json(newContent);
});

router.put('/content/:id', authenticateToken, authorizeRoles('admin', 'editor'), (req, res) => {
  const { id } = req.params;
  const { title, body } = req.body;

  const contentIndex = content.findIndex(item => item.id === parseInt(id));
  if (contentIndex === -1) {
    return res.status(404).json({ message: 'Content not found' });
  }

  content[contentIndex] = {
    ...content[contentIndex],
    title: title || content[contentIndex].title,
    body: body || content[contentIndex].body
  };

  res.json(content[contentIndex]);
});

router.delete('/content/:id', authenticateToken, authorizeRoles('admin', 'editor'), (req, res) => {
  const { id } = req.params;

  const contentIndex = content.findIndex(item => item.id === parseInt(id));
  if (contentIndex === -1) {
    return res.status(404).json({ message: 'Content not found' });
  }

  content.splice(contentIndex, 1);
  res.json({ message: 'Content deleted successfully' });
});

export default router;
