const pascal = function (n) {
  if (n === 1) {
    return [1];
  }
  
  const prev = pascal(n - 1);
  const cur = Array(n).fill(1);
  for (let i = 1; i < n - 1; ++i) {
    cur[i] = prev[i - 1] + prev[i];
  }
  return cur;
};
  
// Do not edit below this line
module.exports = pascal;
