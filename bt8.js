let price, prices;
prices = [100000, 200000, 150000];
increasedPrices = prices.map(function (price) {
  return price * 1.2;
});
console.log("Mảng mới =", increasedPrices);
