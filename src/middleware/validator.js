// src/middleware/validator.js
// Middleware ตรวจสอบรูปแบบข้อมูลที่รับเข้ามา
// ENGSE207 สถาปัตยกรรมซอฟต์แวร์ - สัปดาห์ที่ 4

/**
 * ตรวจสอบว่า request body มีข้อมูลที่จำเป็น
 */
function validateTaskInput(req, res, next) {
    const { title } = req.body;

    if (req.method === 'POST') {
        if (!title || typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'กรุณาระบุหัวข้องาน (title)'
            });
        }
    }

    next();
}

/**
 * ตรวจสอบว่า ID เป็นตัวเลขที่ถูกต้อง
 */
function validateId(req, res, next) {
    const id = parseInt(req.params.id);

    if (isNaN(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            error: 'ID ไม่ถูกต้อง ต้องเป็นตัวเลขบวก'
        });
    }

    next();
}

module.exports = { validateTaskInput, validateId };
