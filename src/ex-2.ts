function sumEvenNumbers(numbers: number[]): number {
  let onlyEven = 0;

  for (let i = 0; i < numbers.length; i++) {
    let Even = numbers[i]
    if (Even % 2 === 0) {
      onlyEven = onlyEven + Even;
    }
  }

  return onlyEven;
}


console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0
