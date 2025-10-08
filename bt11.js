let expenses,total;
 expenses = [50000, 120000, 80000];
 total = expenses.reduce(function(accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log("Tổng =", total);