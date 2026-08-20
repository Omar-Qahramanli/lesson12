// task2
function findThreeLettersWord(arr) {
  let result;

  arr.map(word => {
    if (word.length === 3) result = word;
  });

  return result;
} 

