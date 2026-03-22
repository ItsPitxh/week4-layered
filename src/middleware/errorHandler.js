// src/middleware/errorHandler.js
// Middleware จัดการ errors ทั้งหมดในแอปพลิเคชัน
// ENGSE207 สถาปัตยกรรมซอฟต์แวร์ - สัปดาห์ที่ 4

function errorHandler(err, req, res, next) {
    console.error('❌ เกิดข้อผิดพลาด:', err);

    // ค่าเริ่มต้น
    let statusCode = 500;
    let message = 'เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์';

    // ข้อผิดพลาดจากฐานข้อมูล
    if (err.message && err.message.includes('SQLITE')) {
        statusCode = 500;
        message = 'เกิดข้อผิดพลาดในฐานข้อมูล';
    }

    // ข้อผิดพลาดจาก validation
    if (err.message && err.message.includes('ข้อมูลไม่ถูกต้อง')) {
        statusCode = 400;
        message = err.message;
    }

    res.status(statusCode).json({
        success: false,
        error: message,
        // แสดง stack trace เฉพาะใน development mode
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
}

module.exports = errorHandler;
