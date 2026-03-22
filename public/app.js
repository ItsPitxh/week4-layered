// app.js - ลอจิกฝั่ง Frontend
// ENGSE207 สถาปัตยกรรมซอฟต์แวร์ - แล็บสัปดาห์ที่ 3

// ========================================
// ส่วนที่ 1: จัดการ State ของแอป
// ========================================

let allTasks = [];       // เก็บข้อมูลงานทั้งหมด
let currentFilter = 'ALL'; // ตัวกรองปัจจุบัน


// ========================================
// ส่วนที่ 2: อ้างอิง DOM Elements
// ========================================

const addTaskForm = document.getElementById('addTaskForm');
const statusFilter = document.getElementById('statusFilter');
const loadingOverlay = document.getElementById('loadingOverlay');

// กล่องแสดงงานแต่ละสถานะ
const todoTasks = document.getElementById('todoTasks');
const progressTasks = document.getElementById('progressTasks');
const doneTasks = document.getElementById('doneTasks');

// ตัวนับจำนวนงานแต่ละสถานะ
const todoCount = document.getElementById('todoCount');
const progressCount = document.getElementById('progressCount');
const doneCount = document.getElementById('doneCount');


// ========================================
// ส่วนที่ 3: API - ดึงข้อมูลงานทั้งหมด
// ========================================

async function fetchTasks() {
    showLoading();
    try {
        const response = await fetch('/api/tasks');
        const data = await response.json();
        allTasks = data.data || []; // week4 server ส่ง { data: [...] }
        renderTasks();
    } catch (error) {
        console.error('❌ เกิดข้อผิดพลาดในการดึงข้อมูลงาน:', error);
        alert('ไม่สามารถโหลดข้อมูลงานได้ กรุณารีเฟรชหน้านี้');
    } finally {
        hideLoading();
    }
}


// ========================================
// ส่วนที่ 4: API - สร้างงานใหม่
// ========================================

async function createTask(taskData) {
    showLoading();
    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'ไม่สามารถสร้างงานได้');
        }

        const data = await response.json();
        allTasks.unshift(data.data); // week4 server ส่ง { data: task }
        renderTasks();

        // ล้างฟอร์ม
        addTaskForm.reset();

        alert('✅ สร้างงานสำเร็จ!');
    } catch (error) {
        console.error('❌ เกิดข้อผิดพลาดในการสร้างงาน:', error);
        alert('❌ ไม่สามารถสร้างงานได้: ' + error.message);
    } finally {
        hideLoading();
    }
}


// ========================================
// ส่วนที่ 5: API - อัปเดตสถานะงาน
// ========================================

async function updateTaskStatus(taskId, newStatus) {
    showLoading();
    try {
        // week4 ใช้ PUT /api/tasks/:id แทน PATCH /status
        const response = await fetch(`/api/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: newStatus })
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'ไม่สามารถอัปเดตสถานะได้');
        }

        const data = await response.json();

        // อัปเดตข้อมูลงานใน array (week4 server ส่ง { data: task })
        const index = allTasks.findIndex(t => t.id === taskId);
        if (index !== -1) {
            allTasks[index] = data.data;
        }

        renderTasks();
    } catch (error) {
        console.error('❌ เกิดข้อผิดพลาดในการอัปเดตสถานะ:', error);
        alert('❌ ไม่สามารถอัปเดตสถานะได้: ' + error.message);
    } finally {
        hideLoading();
    }
}


// ========================================
// ส่วนที่ 6: API - ลบงาน
// ========================================

async function deleteTask(taskId) {
    if (!confirm('คุณแน่ใจหรือไม่ว่าต้องการลบงานนี้?')) {
        return;
    }

    showLoading();
    try {
        const response = await fetch(`/api/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.error || 'ไม่สามารถลบงานได้');
        }

        // นำงานออกจาก array
        allTasks = allTasks.filter(t => t.id !== taskId);
        renderTasks();

        alert('✅ ลบงานสำเร็จ!');
    } catch (error) {
        console.error('❌ เกิดข้อผิดพลาดในการลบงาน:', error);
        alert('❌ ไม่สามารถลบงานได้: ' + error.message);
    } finally {
        hideLoading();
    }
}


// ========================================
// ส่วนที่ 7: การแสดงผล - แสดงงานทั้งหมด
// ========================================

function renderTasks() {
    // ล้างรายการงานทั้งหมดก่อน
    todoTasks.innerHTML = '';
    progressTasks.innerHTML = '';
    doneTasks.innerHTML = '';

    // กรองงานตามตัวกรองที่เลือก
    let filteredTasks = allTasks;
    if (currentFilter !== 'ALL') {
        filteredTasks = allTasks.filter(task => task.status === currentFilter);
    }

    // แยกงานตามสถานะ
    const todo = filteredTasks.filter(t => t.status === 'TODO');
    const progress = filteredTasks.filter(t => t.status === 'IN_PROGRESS');
    const done = filteredTasks.filter(t => t.status === 'DONE');

    // อัปเดตตัวนับ
    todoCount.textContent = todo.length;
    progressCount.textContent = progress.length;
    doneCount.textContent = done.length;

    // แสดงงานในแต่ละคอลัมน์
    renderTaskList(todo, todoTasks, 'TODO');
    renderTaskList(progress, progressTasks, 'IN_PROGRESS');
    renderTaskList(done, doneTasks, 'DONE');
}


// ========================================
// ส่วนที่ 8: การแสดงผล - แสดงรายการงาน
// ========================================

function renderTaskList(tasks, container, currentStatus) {
    if (tasks.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>ยังไม่มีงาน</p></div>';
        return;
    }

    tasks.forEach(task => {
        const card = createTaskCard(task, currentStatus);
        container.appendChild(card);
    });
}


// ========================================
// ส่วนที่ 9: การแสดงผล - สร้างการ์ดงาน
// ========================================

function createTaskCard(task, currentStatus) {
    const card = document.createElement('div');
    card.className = 'task-card';

    const priorityClass = `priority-${task.priority.toLowerCase()}`;

    card.innerHTML = `
        <div class="task-header">
            <div class="task-title">${escapeHtml(task.title)}</div>
            <span class="priority-badge ${priorityClass}">${task.priority}</span>
        </div>
        ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
        <div class="task-meta">
            สร้างเมื่อ: ${formatDate(task.created_at)}
        </div>
        <div class="task-actions">
            ${createStatusButtons(task.id, currentStatus)}
            <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">
                🗑️ ลบ
            </button>
        </div>
    `;

    return card;
}


// ========================================
// ส่วนที่ 10: ฟังก์ชันสร้างปุ่มเปลี่ยนสถานะ
// ========================================

function createStatusButtons(taskId, currentStatus) {
    const buttons = [];

    if (currentStatus !== 'TODO') {
        buttons.push(`
            <button class="btn btn-warning btn-sm" onclick="updateTaskStatus(${taskId}, 'TODO')">
                ← รอดำเนินการ
            </button>
        `);
    }

    if (currentStatus !== 'IN_PROGRESS') {
        buttons.push(`
            <button class="btn btn-primary btn-sm" onclick="updateTaskStatus(${taskId}, 'IN_PROGRESS')">
                ${currentStatus === 'TODO' ? '→ กำลังดำเนินการ' : '← กำลังดำเนินการ'}
            </button>
        `);
    }

    if (currentStatus !== 'DONE') {
        buttons.push(`
            <button class="btn btn-success btn-sm" onclick="updateTaskStatus(${taskId}, 'DONE')">
                → เสร็จสิ้น
            </button>
        `);
    }

    return buttons.join('');
}


// ========================================
// ส่วนที่ 11: ฟังก์ชันอรรถประโยชน์
// ========================================

// ป้องกันการโจมตีแบบ XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// จัดรูปแบบวันที่และเวลา
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// แสดง loading overlay
function showLoading() {
    loadingOverlay.style.display = 'flex';
}

// ซ่อน loading overlay
function hideLoading() {
    loadingOverlay.style.display = 'none';
}


// ========================================
// ส่วนที่ 12: Event Listeners
// ========================================

// รับการ submit ฟอร์มเพิ่มงาน
addTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;

    if (!title) {
        alert('กรุณาใส่หัวข้องาน');
        return;
    }

    createTask({ title, description, priority });
});

// รับการเปลี่ยนตัวกรองสถานะ
statusFilter.addEventListener('change', (e) => {
    currentFilter = e.target.value;
    renderTasks();
});


// ========================================
// ส่วนที่ 13: เริ่มต้นแอปพลิเคชัน
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 เริ่มต้นแอปพลิเคชัน Task Board สำเร็จ');
    console.log('📊 สถาปัตยกรรม: Monolithic');
    fetchTasks();
});


// ========================================
// ส่วนที่ 14: เปิดใช้งานฟังก์ชันระดับ Global
// ========================================

// ให้ inline event handlers ในการ์ดเรียกใช้ฟังก์ชันเหล่านี้ได้
window.updateTaskStatus = updateTaskStatus;
window.deleteTask = deleteTask;
