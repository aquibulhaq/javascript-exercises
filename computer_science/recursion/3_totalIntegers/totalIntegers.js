const totalIntegers = function (object) {
  if (typeof object === 'object' && object !== null) {
    return helper(object);
  }
};

function helper(object) {
  if (Number.isInteger(object)) {
    return 1;
  }
  if (typeof object !== 'object' || object === null) {
    return 0;
  }

  return Object
    .values(object)
    .reduce(
      (prev, cur) => prev + helper(cur),
      0,
    );
}

// Do not edit below this line
module.exports = totalIntegers;
