# skill-pb.md — ป.ผ้าเบรค (POR. BRAKE) website · v2.2 (2026-12-18)

## 1. ข้อมูลร้าน
- ชื่อ: ป.ผ้าเบรค (POR. BRAKE) รังสิต · ก่อตั้ง พ.ศ. 2533 (เปิดให้บริการมากกว่า 35 ปี)
- ที่อยู่: 28 ซ.พหลโยธิน 119 ต.ประชาธิปัตย์ อ.ธัญบุรี จ.ปทุมธานี (ใกล้แม็คโครรังสิต)
- โทร (default บนเว็บ): 088-881-1260 (คุณแอน) — เบอร์อื่น (096-875-7615 / 082-704-4349 / 02-531-5090) ยังไม่ใช้
- LINE: https://line.me/ti/p/6Xac1JHTWB · Facebook: https://www.facebook.com/porbrake
- เวลาเปิด: จ.–ส. 08:00–17:00 น.
- บริการ: เบรค คลัช หม้อน้ำ ช่วงล่าง แบตเตอรี่ อะไหล่รถตู้ งานอัดผ้าเบรคและย้ำคลัชเครื่องจักรอุตสาหกรรม จัดส่งทั่วประเทศ

## 2. กฎที่ต้องทำตามเสมอ
- ส่งภาพ UI/UX ให้ confirm ก่อนเขียนโค้ดทุกครั้ง
- โลโก้ official (ไฟล์ต้นฉบับ 800×800) เท่านั้น ห้ามออกแบบใหม่
- สะกด: เบรค / คลัช / เครื่องจักรอุตสาหกรรม
- ต้องมี "เปิดให้บริการมากกว่า 35 ปี", "ตั้งแต่ พ.ศ. 2533", "จำหน่ายและเซอร์วิส"
- ห้ามแต่งรีวิว ชื่อลูกค้า คะแนน หรือ claim ที่ไม่มีแหล่งยืนยัน
- เป้า 1,000% = ตัวชี้วัดเทียบ baseline ไม่ใช่การรับประกันอันดับ/การถูก AI แนะนำ
- Widget รีวิว: **Elfsight (ตัวเดิมของร้าน)** app id `5af4a9eb-0952-43cd-a00a-5064f8bc321d` — เลิกใช้ SociableKIT แล้ว

## 3. ดีไซน์ (confirmed 2026-12-18)
- สไตล์ Squarespace / editorial · สี เหลือง #FFC63D, ดำ #181615, ครีม #F7F2E7
- ลำดับ: Header → Hero → C แนะนำร้าน → B บริการ → รีวิว Google Maps → ติดต่อ/Footer
- Header: โลโก้ + หน้าแรก/บริการ/ติดต่อ + ปุ่มโทรดำ (Mobile: โลโก้ + ปุ่มโทร + ☰)
- Hero: ซ้ายดำ "เบรค คลัช ช่วงล่าง / แบตเตอรี่ / เครื่องจักรอุตสาหกรรม(เหลือง)" + จำหน่ายและเซอร์วิส + ปุ่ม ดูบริการ; ขวาเหลือง carousel 4 สไลด์ (แบนเนอร์ร้าน / งานเบรค / งานหม้อน้ำ / งานอุตสาหกรรม) ปุ่ม ‹ › หยุด ตัวนับ 01/04 auto-loop 5 วินาที; เส้นทแยงคั่น
- สไลด์ 1 มีการ์ดโลโก้สีขาว (ซ่อนบนจอ < 600px)
- ใต้ Hero: ปุ่ม "รถยนต์และรถตู้" (เหลือง) + "งานอุตสาหกรรม" (ดำ)
- C: ป.ผ้าเบรค รังสิต + ป้าย 35 ปี + ตั้งแต่ พ.ศ. 2533 + 2 ประโยค + ภาพหน้าร้านล่าสุด (พื้นโปร่งใส ไม่มีเลข 26/28 จานดาวเทียม ตึกข้าง)
- B: 6 การ์ด เบรค/คลัช/หม้อน้ำ/ช่วงล่าง/แบตเตอรี่/อะไหล่ · Desktop 3×2, Mobile 2×3 · แถบ "งานอุตสาหกรรม →"
- รีวิว: Elfsight + "ดูรีวิวทั้งหมดบน Google Maps"
- Footer: เบอร์ เวลา ที่อยู่ + โทร/LINE/แผนที่ + ติดตามบน Facebook · Mobile แถบติดล่าง โทร/LINE/แผนที่ + safe-area

## 4. Spacing
| | Desktop | Mobile |
|---|---|---|
| Header → Hero | 48px | 24px |
| Hero padding บน-ล่าง | 41px | 21px |
| ขอบซ้าย-ขวา | 40px | 22px |
| ระหว่าง section | 32px | 32px |
| ตัวอักษร | 18px, lh 1.55 | 17px, lh 1.55 |
| ปุ่ม | ≥44px | ≥44px |

## 5. Deploy / SEO / วัดผล
- Repo: 17n19/porbrake-website → https://17n19.github.io/porbrake-website/
- Schema AutoPartsStore+AutoRepair, meta/OG (og-image.jpg 1200×630), canonical, sitemap.xml, robots.txt, favicon, WebP, mobile-first
- NAP ตรงกับ Google Business Profile
- วัด: Search Console, GA4 event `contact_click` (call/line/facebook/map), GBP insights, ทดสอบคำถามเดิมกับ ChatGPT/Gemini/Claude รายเดือน, Meta Business Suite
- สูตร: (ใหม่ − Baseline) ÷ Baseline × 100

## 6. สถานะ
- [x] UI/UX confirmed · [x] static site v1.2
- [x] โลโก้ต้นฉบับ → logo.png, logo-512.png, favicon.ico, apple-touch-icon.png, og-image.jpg
- [x] ภาพหน้าร้านล่าสุด → storefront.webp
- [x] SITE_URL → 17n19.github.io/porbrake-website · [x] Elfsight
- [ ] ผู้ใช้ใส่รูปผลงานจริงเอง (ค้นหา `TODO(photo)` ใน index.html) — ตอนนี้ slide-*.webp เป็นภาพวัตถุประกอบ (AI-generated)
- [ ] ผู้ใช้ใส่ GA4 Measurement ID (ค้นหา `TODO(GA4)`)
- [ ] deploy GitHub Pages · ตั้ง Search Console/GBP และเก็บ baseline
