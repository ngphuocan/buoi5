let stocks, someOutOfStock, allInStock;
 stocks = [true, false, true];
 someOutOfStock = stocks.some(function(item) {
  return item === false;
});
 allInStock = stocks.every(function(item) {
  return item === true;
});
console.log("some =", someOutOfStock);
console.log("every =", allInStock);
