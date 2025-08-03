// โจทย์: ห้องเรียนมีนักเรียนแต่ละคนเก็บข้อมูลแบบ object ดังนี้

const studentsRoom1 = [
    { name: "A", score: 82, isPresent: true },
    { name: "B", score: 50, isPresent: false },
    { name: "C", score: 95, isPresent: true },
    { name: "D", score: 45, isPresent: true },
    { name: "E", score: 74, isPresent: true },
    { name: "F", score: 60, isPresent: true },
    { name: "G", score: 85, isPresent: true }
  ];
  
  // กำหนดว่า “ห้องนั้นผ่านเกณฑ์” หากมีนักเรียนที่
  // - score > 70 และ
  // - isPresent === true
  // อย่างน้อย 4 คน
  
  // ให้เขียน Callback Function สำหรับเช็กว่า "ผ่านตามเกณฑ์หรือไม่"
  
  // ให้เขียน Higher Order Function สำหรับเช็กว่า “ห้องนั้นผ่านเกณฑ์หรือไม่”
  // โดยใช้ Callback Function ที่เขียนด้านบน
  
  // ให้ console.log(true/false) ว่าห้องผ่านเกณฑ์หรือไม่
  
  // 💡คำถามท้ายโจทย์: ฟังก์ชันใดคือ Callback? / Higher Order?