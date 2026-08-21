import { Router } from 'express';
import { sql, poolPromise } from '../db.js';

const router = Router();

router.get('/search', async (req, res) => {
  const q = req.query.q as string || '';
  
  if (!q || q.length < 2) {
    return res.json({ status: 'success', data: [] });
  }

  try {
    const pool = await poolPromise;
    const query = `
      SELECT TOP 20 
          RTRIM(Ma_Dt) AS Ma_Dt, 
          VTSYS.dbo.fn_TCVNToUnicode(Ten_Dt) AS Ten_Dt, 
          VTSYS.dbo.fn_TCVNToUnicode(Dia_Chi) AS Dia_Chi
      FROM VTSYS.dbo.DmDt WITH (NOLOCK)
      WHERE 
          Ma_Dt LIKE '%' + @q + '%'
          OR VTSYS.dbo.fn_TCVNToUnicode(Ten_Dt) LIKE N'%' + @q + N'%'
          OR VTSYS.dbo.fn_TCVNToUnicode(Dia_Chi) LIKE N'%' + @q + N'%'
    `;
    
    const result = await pool.request()
      .input('q', sql.NVarChar, q)
      .query(query);

    res.json({
      status: 'success',
      data: result.recordset
    });
  } catch (err) {
    console.error('Failed to search customers:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to search customers'
    });
  }
});

export default router;
