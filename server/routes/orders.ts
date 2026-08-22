import { Router } from 'express';
import { sql, poolPromise } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const { fromDate, toDate, customerId } = req.query;

  if (!fromDate || !toDate) {
    return res.status(400).json({
      status: 'error',
      message: 'Both fromDate and toDate query parameters are required (YYYY-MM-DD)'
    });
  }

  try {
    const pool = await poolPromise;
    
    // Using the optimized query from plan.md
    const query = `
        WITH FilteredHeader AS (
            SELECT Stt, Ngay_Ct, So_Ct, Ma_Ct,
                   ISNULL(Dien_Giai0, '') AS DienGiai_Base,
                   Ma_Dt, UserName, TTien_Nt0, Ma_Nx
            FROM VP_2014.dbo.CtBH WITH (NOLOCK)
            WHERE Ngay_Ct >= @fromDate AND Ngay_Ct <= @toDate
                  AND Ma_Ct = 'X1'
                  ${customerId ? "AND Ma_Dt = @customerId" : ""}
        ),
        CombinedData AS (
            SELECT h.Stt, h.Ngay_Ct, h.So_Ct, h.Ma_Ct, h.DienGiai_Base,
                   NULL AS Ma_Vt,
                   NULL AS Ma_Kho,
                   CAST(NULL AS DECIMAL(18,2)) AS So_Luong,
                   CAST(NULL AS DECIMAL(18,2)) AS Gia,
                   CAST(NULL AS DECIMAL(18,2)) AS Tien,
                   h.TTien_Nt0 AS Tien_Nt2,
                   h.Ma_Dt, h.UserName, h.Ma_Nx,
                   0 AS SortOrder,
                   CAST(NULL AS CHAR(20)) AS Stt0,
                   CAST(NULL AS DECIMAL(18,2)) AS He_So8
            FROM FilteredHeader h

            UNION ALL

            SELECT h.Stt, h.Ngay_Ct, h.So_Ct, h.Ma_Ct, NULL AS DienGiai_Base,
                   a.Ma_Vt,
                   a.Ma_Kho,
                   a.So_Luong8 AS So_Luong,
                   a.Gia2 AS Gia,
                   a.Tien3 AS Tien,
                   a.Tien_Nt2,
                   h.Ma_Dt, h.UserName, h.Ma_Nx,
                   1 AS SortOrder,
                   a.Stt0,
                   a.He_So8
            FROM VP_2014.dbo.CtBH0 AS a WITH (NOLOCK)
            INNER JOIN FilteredHeader h ON a.Stt = h.Stt
        )
        SELECT
            c.Ngay_Ct,
            RTRIM(c.So_Ct) AS So_Ct,
            VTSYS.dbo.fn_TCVNToUnicode(
                CASE
                    WHEN c.SortOrder = 0 THEN c.DienGiai_Base
                    ELSE '     ' + ISNULL(v.Ten_Vt, '')
                END
            ) AS DienGiai,
            RTRIM(c.Ma_Vt) AS Ma_Vt,
            RTRIM(c.Ma_Kho) AS Ma_Kho,
            c.So_Luong,
            c.Gia,
            c.Tien_Nt2,
            c.Tien,
            RTRIM(c.Ma_Dt) AS Ma_Dt,
            VTSYS.dbo.fn_TCVNToUnicode(d.Ten_Dt) AS Ten_Dt,
            RTRIM(d.Ma_Vm) AS Ma_Vm,
            c.He_So8,
            RTRIM(c.UserName) AS UserName,
            RTRIM(d.Ma_Nh_Dt) AS Ma_Nh_Dt,
            RTRIM(c.Ma_Ct) AS Ma_Ct,
            RTRIM(c.Ma_Nx) AS Ma_Nx
        FROM CombinedData c
        LEFT JOIN VTSYS.dbo.DmDt AS d WITH (NOLOCK) ON c.Ma_Dt = d.Ma_Dt
        LEFT JOIN VTSYS.dbo.DmVt AS v WITH (NOLOCK) ON c.Ma_Vt = v.Ma_Vt AND c.SortOrder = 1
        ORDER BY
            c.Ngay_Ct,
            c.So_Ct,
            c.SortOrder,
            c.Stt0;
    `;

    const request = pool.request()
      .input('fromDate', sql.Date, new Date(fromDate as string))
      .input('toDate', sql.Date, new Date(toDate as string));
      
    if (customerId) {
      request.input('customerId', sql.Char, customerId);
    }
    
    const result = await request.query(query);

    res.json({
      status: 'success',
      data: result.recordset
    });
  } catch (err) {
    console.error('Failed to fetch orders:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to fetch orders from database.',
      error: err instanceof Error ? err.message : err
    });
  }
});

export default router;
