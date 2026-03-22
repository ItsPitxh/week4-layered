// server.js
// จุดเริ่มต้นแอปพลิเคชัน — Layered Architecture
// ENGSE207 สถาปัตยกรรมซอฟต์แวร์ - สัปดาห์ที่ 4

require('dotenv').config();
const express = require('express');
const path = require('path');
const database = require('./database/connection');
const taskController = require('./src/controllers/taskController');
const errorHandler = require('./src/middleware/errorHandler');
const logger = require('./src/utils/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// ========================================
// Middleware
// ========================================

app.use(express.json());
app.use(express.static('public'));

// Logging middleware — บันทึกทุก request
app.use((req, res, next) => {
    logger.info(`${req.method} ${req.path}`);
    next();
});

// ========================================
// Routes — Statistics (ต้องอยู่ก่อน :id routes)
// ========================================

app.get('/api/tasks/stats', taskController.getStatistics.bind(taskController));

// ========================================
// Routes — CRUD
// ========================================

app.get('/api/tasks', taskController.getAllTasks.bind(taskController));
app.get('/api/tasks/:id', taskController.getTaskById.bind(taskController));
app.post('/api/tasks', taskController.createTask.bind(taskController));
app.put('/api/tasks/:id', taskController.updateTask.bind(taskController));
app.delete('/api/tasks/:id', taskController.deleteTask.bind(taskController));

// ========================================
// Routes — Special Actions
// ========================================

app.patch('/api/tasks/:id/next-status', taskController.moveToNextStatus.bind(taskController));

// ========================================
// Serve Frontend
// ========================================

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ========================================
// Error Handling (ต้องอยู่สุดท้ายเสมอ)
// ========================================

app.use(errorHandler);

// ========================================
// เริ่มต้น Server
// ========================================

async function startServer() {
    try {
        // เชื่อมต่อฐานข้อมูลก่อน
        await database.connect();

        // เริ่ม Express server
        app.listen(PORT, () => {
            logger.info(`🚀 เซิร์ฟเวอร์ทำงานที่ http://localhost:${PORT}`);
            logger.info(`📊 Environment: ${process.env.NODE_ENV}`);
            logger.info(`🏛️  สถาปัตยกรรม: Layered (3-Tier)`);
        });
    } catch (error) {
        logger.error('ไม่สามารถเริ่มเซิร์ฟเวอร์ได้:', error);
        process.exit(1);
    }
}

// ปิด server อย่างถูกต้องเมื่อกด Ctrl+C
process.on('SIGINT', async () => {
    logger.info('กำลังปิดเซิร์ฟเวอร์...');
    await database.close();
    process.exit(0);
});

startServer();
