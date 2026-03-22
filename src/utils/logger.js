// src/utils/logger.js
// ระบบบันทึก log สำหรับแอปพลิเคชัน
// ENGSE207 สถาปัตยกรรมซอฟต์แวร์ - สัปดาห์ที่ 4

class Logger {
    info(message, ...args) {
        console.log(`ℹ️  [INFO] ${message}`, ...args);
    }

    error(message, ...args) {
        console.error(`❌ [ERROR] ${message}`, ...args);
    }

    warn(message, ...args) {
        console.warn(`⚠️  [WARN] ${message}`, ...args);
    }

    debug(message, ...args) {
        if (process.env.LOG_LEVEL === 'debug') {
            console.log(`🐛 [DEBUG] ${message}`, ...args);
        }
    }
}

// Singleton instance
module.exports = new Logger();
