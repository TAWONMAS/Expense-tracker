# Expense Tracker (Lab8 - 968-362)

เว็บบันทึกรายรับรายจ่าย สร้างด้วย Quasar (Vue 3) + Pinia + Vue Router + Axios

## Features
- สมัครสมาชิก (อีเมล+รหัสผ่าน) / เข้าสู่ระบบ (ชื่อผู้ใช้หรืออีเมล + รหัสผ่าน) และออกจากระบบ
- เพิ่ม / ดู / แก้ไข / ลบ รายรับรายจ่าย (CRUD) แยกตามผู้ใช้
- สรุปรายรับ รายจ่าย และยอดคงเหลือ
- Role: `user` เห็นเฉพาะของตัวเอง / `admin` ดูและลบรายการทุกคน จัดการผู้ใช้ได้
- Route guard: ต้องล็อกอินก่อนเข้าหน้า Dashboard และ Add

## Pages (Router)
| Path | Page |
| --- | --- |
| `/` | Dashboard (ต้องล็อกอิน) |
| `/add` | Add Transaction (ต้องล็อกอิน) |
| `/edit/:id` | Edit Transaction (ต้องล็อกอิน) |
| `/admin` | Admin: ดู/ลบรายการของทุกคน (เฉพาะ admin) |
| `/admin/users` | Admin: จัดการผู้ใช้และ role (เฉพาะ admin) |
| `/login` | Login / Register |

## API (MockAPI)
Resources: `user` (name, email, password) และ `transactions` (userId, type, amount, category, date, description)

## Run
```bash
npm install
# สร้างไฟล์ .env
# VITE_API_URL=https://<your-project>.mockapi.io/api/v1
npx quasar dev
```

## Deploy (Vercel)
ตั้ง Environment Variable `VITE_API_URL` แล้ว Build Command = `npx quasar build`, Output Directory = `dist/spa`
(มี `vercel.json` rewrite ให้แล้ว เพื่อให้ refresh หน้าอื่นได้)
