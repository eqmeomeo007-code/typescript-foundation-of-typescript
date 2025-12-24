function processData(data: unknown): string {
  return String(data).toUpperCase();
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
//function processData ได้กำหนดค่า return เป็น String แต่ console.log(processData(123));  lj'8jk number เข้าไป ทำให้ Function ไม่สามารถ return ออกมาได้