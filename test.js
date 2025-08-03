const products = [
  { name: "Apple", price: 35, stock: 10 },
  { name: "Banana", price: 10, stock: 20 }
];

// 1. อัพเดทข้อมูลใน object
for (let i = 0; i < products.length; i++) {
  products[i].price = products[i].price * 1.1; // เพิ่มราคา 10%
  products[i].totalValue = products[i].price * products[i].stock; // เพิ่ม property ใหม่
}

// 2. เงื่อนไขในการจัดการ
for (let i = 0; i < products.length; i++) {
  if (products[i].stock < 15) {
    products[i].status = "Low Stock"; // เพิ่ม property
  } else {
    products[i].status = "In Stock";  
  }
}

// 3. ลบ property
for (let i = 0; i < products.length; i++) {
  delete products[i].oldProperty; // ลบ property ที่ไม่ต้องการ
}


// Pattern: products[i].property = newValue
for (let i = 0; i < products.length; i++) {
  products[i].price *= 1.1; // เพิ่มราคา 10%
}


// Pattern: เก็บค่าและเปรียบเทียบ
let maxPrice = products[0].price;
let maxName = products[0].name;
for (let i = 1; i < products.length; i++) {
  if (products[i].price > maxPrice) {
    maxPrice = products[i].price;
    maxName = products[i].name;
  }
}

const inventory = [
  { name: "Apple", price: 35, quantity: 100 },
  { name: "Banana", price: 10, quantity: 50 },
  { name: "Orange", price: 30, quantity: 60 }
];

// หาสินค้าที่มี quantity ต่ำสุด (เหมือนตัวอย่างที่คุณให้มา)
let minQuantity = inventory[0].quantity;
let minName = inventory[0].name;

for (let i = 1; i < inventory.length; i++) {
  if (inventory[i].quantity < minQuantity) {
    minQuantity = inventory[i].quantity;
    minName = inventory[i].name;
  }
}

console.log(`สินค้าที่มีจำนวนต่ำที่สุดคือ ${minName} ${minQuantity} ชิ้น`);


// ประกาศ async function
async function fetchData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('Error:', error);
  }
}

// เรียกใช้ async function
fetchData().then(result => console.log(result));

// Pattern: async function + await
async function getData() {
  const result = await fetch('api/data');
  return result.json();
}

// Transform
const doubled = numbers.map(n => n * 2);           // แปลง
const names = users.map(u => u.name);              // ดึงข้อมูล

// Filter
const adults = people.filter(p => p.age >= 18);    // กรอง  
const cheap = products.filter(p => p.price < 100); // เลือก

// Search
const john = users.find(u => u.name === "John");   // หาตัวแรก
const index = users.findIndex(u => u.id === 5);    // หาตำแหน่ง
const pos = fruits.indexOf("apple");               // หา index
const hasBanana = fruits.includes("banana");       // เช็คว่ามี

// Calculate
const total = prices.reduce((sum, p) => sum + p, 0); // รวม
const allAdults = people.every(p => p.age >= 18);    // ทุกคน?
const hasKids = people.some(p => p.age < 18);        // มีบ้าง?

// Sort (เปลี่ยน array เดิม!)
numbers.sort((a, b) => a - b);                     // น้อย→มาก
numbers.sort((a, b) => b - a);                     // มาก→น้อย
users.sort((a, b) => a.name.localeCompare(b.name)); // A-Z
array.reverse();                                    // กลับลำดับ

// Create New
const first5 = array.slice(0, 5);                  // 5 ตัวแรก
const last3 = array.slice(-3);                     // 3 ตัวท้าย
const merged = arr1.concat(arr2);                  // รวม array

// Modify (เปลี่ยน array เดิม!)
array.push(item);                                  // เพิ่มท้าย
array.pop();                                       // ลบท้าย
array.unshift(item);                               // เพิ่มหน้า
array.shift();                                     // ลบหน้า
array.splice(2, 1);                                // ลบที่ตำแหน่ง 2
array.splice(3, 0, item);                          // แทรกที่ตำแหน่ง 3

// Convert
const str = array.join(", ");                      // รวมคั่น comma
const text = array.toString();                     // แปลง string

let number = 123.456789;

console.log(number.toFixed(2));    // "123.46" (string)
console.log(number.toFixed(0));    // "123" (string)
console.log(number.toFixed(4));    // "123.4568" (string)

// กรณีเงิน
let price = 1250.5;
console.log(price.toFixed(2));     // "1250.50"

// กรณีเปอร์เซ็นต์
let percentage = 85.6789;
console.log(percentage.toFixed(1) + "%");  // "85.7%"

// กรณีค่าเฉลี่ย
let average = 87.23456;
console.log("ค่าเฉลี่ย: " + average.toFixed(2));  // "ค่าเฉลี่ย: 87.23"


// ต้องแปลงกลับเป็น number หากต้องการคำนวณต่อ
let result = parseFloat(number.toFixed(2));
// หรือ
let result = +number.toFixed(2);
