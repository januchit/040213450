# 040213450 — Generative AI and Prompt Engineering

เว็บไซต์ประกอบรายวิชา 040213450 หัวข้อคัดเฉพาะทางด้านคณิตศาสตร์และคอมพิวเตอร์ (Generative AI and Prompt Engineering) ภาคการศึกษาที่ 2/2569
ภาควิชาคณิตศาสตร์ คณะวิทยาศาสตร์ประยุกต์ มจพ.

🔗 https://januchit.github.io/040213450/

## โครงสร้าง

```
index.html          หน้าเว็บหลัก (single page, hash routing: #home #plan #slides #docs #exercises)
assets/style.css    สไตล์ (โทนเขียว ดำ เทา ขาว)
assets/data.js      ข้อมูลรายวิชา แผนการสอน สไลด์ เอกสาร แบบฝึกหัด  ← แก้ไขเนื้อหาที่ไฟล์นี้
assets/app.js       ตัวเรนเดอร์หน้า
assets/hero3d.js    ฉาก 3 มิติหน้าแรก (bundle จาก src/hero3d.js)
src/hero3d.js       ซอร์สฉาก 3 มิติ (Three.js)
```

## เพิ่มเนื้อหา

แก้ไข `assets/data.js` แล้วเติมรายการใน `window.SLIDES`, `window.DOCS`, `window.EXERCISES` — แท็บที่ยังว่างจะแสดง "เร็ว ๆ นี้" โดยอัตโนมัติ

## Build ฉาก 3 มิติใหม่

```bash
npm install three esbuild
npx esbuild src/hero3d.js --bundle --minify --format=iife --outfile=assets/hero3d.js
```
