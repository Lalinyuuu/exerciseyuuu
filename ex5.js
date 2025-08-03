// Exercise: Load Customer Data

// คุณได้รับมอบหมายให้โหลดข้อมูลของลูกค้าคนหนึ่งโดยเรียงลำดับการทำงานของ asynchronous operations ตามลำดับต่อไปนี้:

// ✅ โจทย์:
// 	1.	โหลดข้อมูลลูกค้าด้วย getCustomerInfo()
// 	2.	เมื่อโหลดเสร็จ ให้โหลดรายการสินค้าในตะกร้าด้วย getCustomerCart()
// 	3.	เมื่อได้ตะกร้าแล้ว ให้เรียก checkCartTotal() เพื่อตรวจสอบยอดรวม
// 	4.	แสดงผลลัพธ์แต่ละขั้นตอนด้วย console.log()
// 	5.	หากเกิด error ให้จับด้วย .catch() แล้วแสดงข้อความ "❌ เกิดข้อผิดพลาด"

// ตัวอย่างผลลัพธ์ใน console:
// 📦 ลูกค้า: Mina
// 🛒 สินค้าในตะกร้า: Laptop, Mouse
// ✅ ยอดรวมทั้งหมดคือ 26200 บาท

// หรือหากเกิด error:
// 📦 ลูกค้า: Mina
// 🛒 สินค้าในตะกร้า: Laptop, Mouse
// ❌ เกิดข้อผิดพลาด: ตะกร้าว่างเปล่า


function getCustomerInfo() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ name: "Mina", id: "cus_101" });
    }, 1000);
  });
}

function getCustomerCart() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { item: "Laptop", price: 25000 },
        { item: "Mouse", price: 1200 },
      ]);
    }, 1500);
  });
}

function checkCartTotal(cart) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      if (total > 0) {
        resolve("ยอดรวมทั้งหมดคือ " + total + " บาท");
      } else {
        reject("ตะกร้าว่างเปล่า");
      }
    }, 1000);
  });
}

// 👉 เขียนโค้ดที่นี่
// เรียงลำดับ Promise ด้วย .then()
// ต้องเรียก getCustomerInfo → getCustomerCart → checkCartTotal

