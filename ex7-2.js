//Exercise #2: กรองเพียงบิลที่มีเบอร์

// ให้เขียน .filter() เลือกโดย bills ชุดที่ bill.member ไม่เป็น null
//ผลลัพธ์ที่ต้องได้: Array ใหม่ทุก bill ที่ member ไม่เป็น null
// [
//   { id: "1", total: 20000, member: { name: "Mark" } },
//   { id: "3", total: 41012, member: { name: "Peter" } }
// ]

const bills = [
    { id: "1", total: 20000, member: { name: "Mark" } },
    { id: "2", total: 12298, member: null },
    { id: "3", total: 41012, member: { name: "Peter" } },
  ];