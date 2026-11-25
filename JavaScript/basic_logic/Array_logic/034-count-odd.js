function countOdd(arr) {
  let PenyimpananAngkaKecil = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      PenyimpananAngkaKecil++;
    }
  }
  return PenyimpananAngkaKecil;
}

console.log(countOdd([1, 2, 3, 4, 5, 6])); // 3
console.log(countOdd([2, 4, 6, 8])); // 0
console.log(countOdd([1, 3, 5, 7])); // 4
console.log(countOdd([9])); // 1
