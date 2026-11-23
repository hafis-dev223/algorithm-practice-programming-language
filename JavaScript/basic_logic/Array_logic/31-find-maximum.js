function findMax(arr) {
  let MasukanAngka = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > MasukanAngka) {
      MasukanAngka = arr[i];
    }
  }
  return MasukanAngka;
}

console.log(findMax([4, 9, 1, 7]));
console.log(findMax([20, 30, 10]));
console.log(findMax([-8, -3, -15]));
console.log(findMax([42]));
