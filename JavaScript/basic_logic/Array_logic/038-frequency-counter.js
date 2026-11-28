function countFrequency(numbers) {
  let MenyimpanAngka = {};
  for (let i = 0; i < numbers.length; i++) {
    let angka = numbers[i];
    if (MenyimpanAngka[angka] === undefined) {
      MenyimpanAngka[angka] = 1;
    } else {
      MenyimpanAngka[angka]++;
    }
  }

  return MenyimpanAngka;
}

console.log(countFrequency([1, 2, 2, 3, 3, 3]));
console.log(countFrequency([5, 5, 5, 5]));
console.log(countFrequency([1, 2, 3]));
console.log(countFrequency([]));
