# 🏛️ Task Board — Layered (3-Tier) Architecture

> **ENGSE207 สถาปัตยกรรมซอฟต์แวร์ — แล็บสัปดาห์ที่ 4**

แอปพลิเคชัน Task Board เดิมจากสัปดาห์ที่ 3 ที่ผ่านการ Refactor เป็น **Layered Architecture (3-Tier)** โดยแยกโค้ดออกเป็น 3 ชั้นตามหน้าที่อย่างชัดเจน ได้แก่ Presentation, Business Logic และ Data Access Layer

---

## 🎯 ภาพรวมโปรเจกต์

แอปพลิเคชันนี้ช่วยให้ผู้ใช้สามารถ:

- ➕ **สร้างงานใหม่** พร้อมหัวข้อ คำอธิบาย และลำดับความสำคัญ
- 📋 **ดูงานทั้งหมด** แยกตามสถานะในรูปแบบ Kanban Board
- 🔄 **เปลี่ยนสถานะงาน** ระหว่าง รอดำเนินการ / กำลังดำเนินการ / เสร็จสิ้น
- 🔍 **กรองงาน** ตามสถานะที่ต้องการ
- 🗑️ **ลบงาน** ที่ไม่ต้องการ
- 📊 **ดูสถิติ** จำนวนงานแยกตามสถานะและลำดับความสำคัญ

---

## 🏗️ สถาปัตยกรรม: Layered (3-Tier)

```
┌─────────────────────────────────────────────┐
│         Layered (3-Tier) Application        │
│                                             │
│  ┌─────────────────────────────────────┐   │
│  │  Presentation Layer (Controllers)   │   │  ← ชั้นที่ 1
│  │  - จัดการ HTTP requests/responses   │   │
│  │  - จัดรูปแบบ JSON responses         │   │
│  └──────────────────┬──────────────────┘   │
│                     ↓                       │
│  ┌─────────────────────────────────────┐   │
│  │  Business Logic Layer (Services)    │   │  ← ชั้นที่ 2
│  │  - กฎทางธุรกิจ & Validation        │   │
│  │  - การประมวลผลและคำนวณ             │   │
│  └──────────────────┬──────────────────┘   │
│                     ↓                       │
│  ┌─────────────────────────────────────┐   │
│  │  Data Access Layer (Repositories)   │   │  ← ชั้นที่ 3
│  │  - CRUD operations                  │   │
│  │  - Query execution                  │   │
│  └──────────────────┬──────────────────┘   │
│                     ↓                       │
│            [SQLite Database]                │
└─────────────────────────────────────────────┘
```

แต่ละชั้นสื่อสารกันผ่าน interface ที่กำหนดไว้ ไม่ข้ามชั้น

---

## 📁 โครงสร้างโปรเจกต์

```
week4-layered/
├── server.js                      ← จุดเริ่มต้นโปรแกรม
├── package.json                   ← ข้อมูล dependencies
├── .env                           ← ตัวแปร environment
├── .gitignore
├── README.md
├── database/
│   ├── schema.sql                 ← โครงสร้างตารางฐานข้อมูล
│   └── connection.js              ← จัดการการเชื่อมต่อ DB
├── src/
│   ├── controllers/               ← ⭐ Presentation Layer
│   │   └── taskController.js
│   ├── services/                  ← ⭐ Business Logic Layer
│   │   └── taskService.js
│   ├── repositories/              ← ⭐ Data Access Layer
│   │   └── taskRepository.js
│   ├── models/                    ← โมเดลข้อมูล
│   │   └── Task.js
│   ├── middleware/                ← Express middleware
│   │   ├── errorHandler.js
│   │   └── validator.js
│   └── utils/                     ← เครื่องมือช่วย
│       └── logger.js
└── public/
    ├── index.html                 ← หน้าเว็บหลัก
    ├── style.css                  ← สไตล์ CSS
    └── app.js                     ← Frontend JavaScript
```

---

## ⚙️ ความต้องการของระบบ

| เครื่องมือ | เวอร์ชันขั้นต่ำ |
|-----------|---------------|
| Node.js   | 20+           |
| npm       | 10+           |
| SQLite3   | 3+            |

---

## 🚀 วิธีติดตั้งและรัน

### ขั้นตอนที่ 1 — ติดตั้ง Node.js (ถ้ายังไม่มี)

```bash
# สำหรับ Ubuntu/WSL
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# ตรวจสอบเวอร์ชัน
node --version   # ควรได้ v20.x.x
npm --version    # ควรได้ 10.x.x
```

### ขั้นตอนที่ 2 — ติดตั้ง SQLite3 (ถ้ายังไม่มี)

```bash
sudo apt install -y sqlite3
sqlite3 --version
```

### ขั้นตอนที่ 3 — โคลนหรือดาวน์โหลดโปรเจกต์

```bash
# โคลนจาก GitHub
git clone <repository-url>
cd week4-layered

# หรือแตกไฟล์ ZIP แล้ว cd เข้าไป
```

### ขั้นตอนที่ 4 — ติดตั้ง Dependencies

```bash
npm install
```

### ขั้นตอนที่ 5 — สร้างฐานข้อมูล

```bash
cd database
sqlite3 tasks.db < schema.sql
cd ..
```

> ✅ ฐานข้อมูลจะมีข้อมูลตัวอย่าง 4 งานให้ทดสอบได้ทันที

### ขั้นตอนที่ 6 — รันแอปพลิเคชัน

```bash
# โหมด Development (รีสตาร์ทอัตโนมัติเมื่อแก้ไขโค้ด)
npm run dev

# หรือโหมดปกติ
npm start
```

### ขั้นตอนที่ 7 — เปิดในเบราว์เซอร์

```
http://localhost:3000
```

---

## 🔌 API Endpoints

Base URL: `http://localhost:3000`

| Method   | Endpoint                        | คำอธิบาย                              | Status Code |
|----------|---------------------------------|---------------------------------------|-------------|
| `GET`    | `/api/tasks`                    | ดึงข้อมูลงานทั้งหมด (รองรับ filter)    | 200         |
| `GET`    | `/api/tasks/stats`              | ดึงสถิติงานแยกตามสถานะและ priority    | 200         |
| `GET`    | `/api/tasks/:id`                | ดึงข้อมูลงานชิ้นเดียวตาม ID           | 200 / 404   |
| `POST`   | `/api/tasks`                    | สร้างงานใหม่                          | 201 / 400   |
| `PUT`    | `/api/tasks/:id`                | แก้ไขข้อมูลงาน                        | 200 / 404   |
| `DELETE` | `/api/tasks/:id`                | ลบงาน                                | 200 / 404   |
| `PATCH`  | `/api/tasks/:id/next-status`    | เลื่อนงานไปสถานะถัดไปอัตโนมัติ        | 200 / 400   |

### ตัวอย่างการเรียกใช้ API

**ดูงานทั้งหมด (กรองตาม status):**
```bash
curl http://localhost:3000/api/tasks?status=TODO
```

**สร้างงานใหม่:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"งานทดสอบ","description":"คำอธิบาย","priority":"HIGH"}'
```

**แก้ไขงาน:**
```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status":"DONE"}'
```

**ดูสถิติ:**
```bash
curl http://localhost:3000/api/tasks/stats
```

**ลบงาน:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

### โครงสร้างข้อมูลงาน (Task Object)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "ชื่องาน",
    "description": "คำอธิบายงาน",
    "status": "TODO",
    "priority": "MEDIUM",
    "created_at": "2025-01-15 10:00:00",
    "updated_at": "2025-01-15 10:00:00"
  }
}
```

**ค่าที่ใช้ได้:**
- `status`: `TODO` | `IN_PROGRESS` | `DONE`
- `priority`: `LOW` | `MEDIUM` | `HIGH`

---

## ✅ ข้อดีของสถาปัตยกรรม Layered

| ข้อดี | รายละเอียด |
|-------|-----------|
| **แยกหน้าที่ชัดเจน** | แต่ละ layer รับผิดชอบงานของตัวเองเท่านั้น |
| **แก้ไขง่าย** | เปลี่ยน layer หนึ่งโดยไม่กระทบ layer อื่น |
| **ทดสอบได้แต่ละชั้น** | เขียน unit test แยกได้ทีละ layer |
| **ทำงานเป็นทีมได้ดี** | แบ่งงานกันพัฒนาแต่ละ layer ได้ |

## ⚠️ ข้อเสียของสถาปัตยกรรม Layered

| ข้อเสีย | รายละเอียด |
|---------|-----------|
| **โครงสร้างซับซ้อนขึ้น** | มีไฟล์มากกว่า Monolithic |
| **Overhead บางส่วน** | Data ต้องผ่านหลาย layer |
| **Learning curve สูงขึ้น** | ต้องเข้าใจหน้าที่ของแต่ละชั้น |

---

## 🐛 แก้ปัญหาที่พบบ่อย

**Port 3000 ถูกใช้งานอยู่แล้ว:**
```bash
lsof -i :3000
kill -9 <PID>
```

**ไม่พบ module (Cannot find module):**
```bash
npm install
```

**ฐานข้อมูลถูกล็อก (Database locked):**
- ปิด SQLite Viewer ใน VS Code
- รีสตาร์ท server

**ไม่พบไฟล์ .env:**
- สร้างไฟล์ `.env` ในโฟลเดอร์หลักและใส่ค่าต่อไปนี้:
```env
NODE_ENV=development
PORT=3000
DB_PATH=./database/tasks.db
LOG_LEVEL=debug
```

---

## 👤 ผู้พัฒนา

- **ชื่อ:** Peachu
- **อีเมล:** st.peachu@gmail.com
- **วิชา:** ENGSE207 สถาปัตยกรรมซอฟต์แวร์
- **แล็บ:** สัปดาห์ที่ 4 — Layered (3-Tier) Architecture

---

*Refactored จาก Week 3 Monolithic Architecture — สัปดาห์ถัดไป: Microservices Architecture*
