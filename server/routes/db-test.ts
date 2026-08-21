import { Router } from 'express';
import { poolPromise } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT 1 as Connected');
    res.json({
      status: 'success',
      message: 'Successfully connected to MSSQL!',
      data: result.recordset
    });
  } catch (err) {
    console.error('Database connection test failed:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to connect to MSSQL.',
      error: err instanceof Error ? err.message : err
    });
  }
});

export default router;
