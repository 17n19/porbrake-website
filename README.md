# POR. BRAKE / ป.ผ้าเบรค | v1.3

เว็บ static HTML/CSS/JS สำหรับ `17n19/porbrake-website` ไม่ต้อง build และไม่ต้องติดตั้ง dependencies

## ใช้กับ repo เดิม
1. แตก ZIP แล้วคัดลอกไฟล์ที่อยู่ใน ZIP ไปไว้ที่ root ของ branch ที่ GitHub Pages ใช้งาน โดยให้ `index.html`, `css/`, `js/` และ `assets/` อยู่ระดับเดียวกัน
2. เก็บ `assets/logo.png` ต้นฉบับใน repo เดิมไว้ ไฟล์นี้ไม่ได้อยู่ใน ZIP และไม่ถูกเขียนทับ `assets/logo-preview.webp` เป็นภาพสำรองจากแบบอ้างอิงสำหรับเปิดทดสอบเท่านั้น หากใช้ repo ใหม่ ให้คัดลอกโลโก้จริงมาเป็น `assets/logo.png` ก่อนเผยแพร่
3. หากเปลี่ยนภาพสไลด์หรือเพิ่ม GA4 ใน repo เดิมไปแล้ว ให้เก็บภาพจริงไว้และย้าย Google tag เดิมมาไว้ตรง `TODO(GA4)` ใน `index.html` ก่อน commit
4. เปิดหน้า GitHub Pages แล้วตรวจฟอนต์ Kanit/Sarabun, Elfsight และปุ่มติดต่อบนมือถือ หาก Elfsight ไม่แสดง ยังใช้ลิงก์ Google Maps ได้

## สเปกที่ยืนยัน
- Desktop: Hero เต็มความกว้าง ดำซ้าย เหลืองถึงขอบขวา รอยต่อทแยง แถบภาพย่อพื้นดำแยกจากแบนเนอร์ ปุ่มลูกศรมีคอลัมน์ของตัวเอง
- ระยะ Header → Hero 48px Desktop / 24px Mobile; padding บน–ล่างของ Hero 41px / 21px
- รูปหน้าร้านใช้ภาพที่แนบไว้เดิมในสัดส่วนเดิม ไม่สร้างใหม่; Mobile วางใต้ข้อความ
- บริการแยกเต็มความกว้างใต้ส่วนแนะนำร้าน: Desktop 3×2 / Mobile 2×3
- Carousel 4 สไลด์ มี autoplay 5 วินาที, วนกลับ, ปุ่มหยุด และรองรับ reduced motion
- คง Elfsight ตัวเดิมและเบอร์ 088-881-1260; ไม่มีรีวิวสมมติ
- Canonical, Open Graph, Schema, sitemap, robots และ .nojekyll อยู่ในชุดนี้
- ค้นหา `TODO(photo)` เพื่อเปลี่ยนภาพสไลด์ 2–4 (ภาพย่อใช้ไฟล์เดียวกัน) และ `TODO(GA4)` เพื่อเปิด tracking

## ที่มาภาพประกอบ
Visual in this file was generated with Microsoft Copilot.
ภาพวัตถุสไลด์ 2–4 เป็นภาพประกอบ ไม่ใช่ภาพผลงานจริงของร้าน
