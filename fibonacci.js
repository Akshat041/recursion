function fibs(n) {
  let series = [];
  for (let i = 0; i < n; i++) {
    if (i < 2) {
      series[i] = i;
    } else {
      series[i] = series[i - 1] + series[i - 2];
    }
  }
  return series;
}

function fibsRec(n, series = [0, 1]) {
  if (series.length >= n) {
    return series.slice(0, n);
  }
  series.push(series[series.length - 1] + series[series.length - 2]);

  return fibsRec(n, series);
}

console.log("Without Recursion");
console.log(fibs(8));
console.log(`-------------`);
console.log("Using Recursion");
console.log(fibsRec(8));
