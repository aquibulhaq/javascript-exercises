const contains = function(object, value) {
  if (Object.is(object, value)) {
    return true;
  }
  if (typeof object !== 'object' || object === null || Array.isArray(object)) {
    return false;
  }

  return Object
    .values(object)
    .some((child) => contains(child, value));
};
  
// Do not edit below this line
module.exports = contains;
