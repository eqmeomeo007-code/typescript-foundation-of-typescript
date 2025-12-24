function processData(data: unknown): string {
    if (typeof data === "string") {
      return data.toUpperCase();
    }
    return "Not a string";
  }

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ เพราะ data คือ unknown พออยากได้คำตอบ ตัว ts ยังไม่รู้เลยว่า ค่าคืออะไร อยากได้ค่า unknown ก่อน 
