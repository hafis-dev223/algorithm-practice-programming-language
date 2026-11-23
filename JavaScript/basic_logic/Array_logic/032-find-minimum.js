function findMin(arr) {
  let PenyimpananAngkaKecil = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < PenyimpananAngkaKecil) {
      PenyimpananAngkaKecil = arr[i];
    }
  }
  return PenyimpananAngkaKecil;
}

console.log(findMin([4, 9, 1, 7]));
console.log(findMin([20, 30, 10]));
console.log(findMin([-8, -3, -15]));
console.log(findMin([42]));
