// ตั้งค่าหน้าเช็คชื่อ (checkin.html) — ให้ตรงกับ CONFIG ใน Apps Script (attendance.gs)
// day: 0=อาทิตย์ 1=จันทร์ ... 5=ศุกร์ 6=เสาร์
// apiUrl: Web app URL ของ Apps Script (ลงท้าย /exec) — หน้าเว็บขอลิงก์ QR ประจำคาบจากที่นี่ ได้เฉพาะในช่วงเวลาเรียน
window.CHECKIN = {
  courseCode: "040213450",
  courseName: "หัวข้อคัดเฉพาะทางด้านคณิตศาสตร์และคอมพิวเตอร์",
  courseNameEn: "Generative AI and Prompt Engineering",
  timeZone: "Asia/Bangkok",
  apiUrl: "https://script.google.com/macros/s/AKfycbxV4gm99tQLDUirw9PeE7tgf5hu1jlaA45INwSLQ0TN1IaLBZs0WsHAZWtNcK-PvycU1A/exec",
  sections: [
    { sec: 1, day: 5, start: "13:00", end: "16:00", room: "78-311" }
  ],
  termStart: "2026-11-23",   // "YYYY-MM-DD" หรือ "" ถ้าไม่จำกัด
  termEnd: "2027-03-14",
  skipDates: []    // วันศุกร์ที่งดสอน เช่น ["2027-01-15"]
};
