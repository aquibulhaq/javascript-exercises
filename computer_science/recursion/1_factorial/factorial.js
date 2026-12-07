const factorial = function(n) {
  if (Number.isInteger(n) && n >= 0) {
    return helper(n)
  }
};

function helper(n) {
  return n === 0 ? 1 : n * helper(n - 1);
}

// Do not edit below this line
module.exports = factorial;
