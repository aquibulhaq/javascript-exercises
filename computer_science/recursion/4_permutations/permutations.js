const permutations = function (array) {
  function helper(i) {
    if (i >= array.length) {
      answer.push([...array]);
    }

    for (let j = i; j < array.length; ++j) {
      [array[i], array[j]] = [array[j], array[i]];
      helper(i + 1);
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  const answer = [];
  helper(0);
  return answer;
};
  
// Do not edit below this line
module.exports = permutations;
