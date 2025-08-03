// บริษัทมีข้อมูลพนักงานขายอยู่ในรูปแบบ array ชื่อว่า salesRecords
// แต่ละคนมีชื่อ จำนวนสินค้าที่ขายได้ (unitsSold) และราคาสินค้าต่อชิ้น (pricePerUnit)

// ให้คุณเขียนโปรแกรมเพื่อ:
// 	1.	กรองเฉพาะพนักงานที่ขายได้มากกว่า 10 ชิ้น
// 	2.	คำนวณรายได้ของแต่ละคน = unitsSold × pricePerUnit
// 	3.	รายได้ต้องแสดงเป็นทศนิยม 2 ตำแหน่ง (ใช้ .toFixed(2))
// 	4.	แสดงรายชื่อและรายได้ของพนักงานที่ผ่านเงื่อนไข
// 	5.	รวมรายได้ทั้งหมดของพนักงานที่ผ่านเงื่อนไข แล้วแสดงเป็นทศนิยม 2 ตำแหน่งเช่นกัน

//Result
//✅ รายงานพนักงานที่ขายได้มากกว่า 10 ชิ้น
// Ben: 2250.00
// Cara: 2994.00
// Eve: 2005.00

// รวมรายได้ทั้งหมด: 7249.00


const salesRecords = [
    { name: "Anna", unitsSold: 8, pricePerUnit: 199.99 },
    { name: "Ben", unitsSold: 15, pricePerUnit: 150.00 },
    { name: "Cara", unitsSold: 12, pricePerUnit: 249.50 },
    { name: "Dan", unitsSold: 5, pricePerUnit: 199.99 },
    { name: "Eve", unitsSold: 20, pricePerUnit: 100.25 }
  ];