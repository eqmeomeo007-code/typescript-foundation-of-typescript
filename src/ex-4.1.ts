type User = {
  id: string;
  name: string;
  age?: number ;
};

function isAdult(user: User): boolean {
  return user.age !== undefined && user.age >= 18;
}

const result = isAdult({ id: "u01", name: "John"});
console.log(result); // ควรได้ false

// Error ที่เจอคือ
//หาค่า user.age ไม่เจอ เพราะใน function ได้ครวจสอบค่า user.age แต่ result ไม่ได้ส่งขึ้นไป
