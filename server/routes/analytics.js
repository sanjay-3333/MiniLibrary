
import express from 'express';
import { getAnalytics } from '../controllers/analyticsController.js';

const router = express.Router();

router.get('/test', (req, res) => {
  res.send('✅ Analytics route working!');
});

router.get('/', getAnalytics); 

export default router;
