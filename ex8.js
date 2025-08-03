// ให้เขียนโปรแกรมเพื่อวิเคราะห์ยอดการซื้อของลูกค้า จาก array `customers`

// โดยต้องทำตามขั้นตอนต่อไปนี้:

// 1. กรองเฉพาะลูกค้าที่มีสถานะ `vip: true`
// 2. จากนั้น map เอาเฉพาะ `amount` ที่ลูกค้าซื้อมา
// 3. รวมยอด amount ทั้งหมด
// 4. แสดงผลลัพธ์รวม **ในรูปแบบทศนิยม 2 ตำแหน่ง** (ใช้ `.toFixed(2)`)

//result ✅ Total VIP amount is 2421.22

// ## 🔸 ข้อมูลเริ่มต้น:

const customers = [
    { name: "Alice", vip: true, amount: 1240.567 },
    { name: "Bob", vip: false, amount: 970.50 },
    { name: "Charlie", vip: true, amount: 300.1 },
    { name: "Diana", vip: true, amount: 880.555 },
    { name: "Eve", vip: false, amount: 210.0 }
  ];