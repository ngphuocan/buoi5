let ages = [15, 22, 18, 30, 17];
let adultAges = ages.filter(function (age) {
  return age >= 18;
});
console.log("Mảng mới =", adultAges);
