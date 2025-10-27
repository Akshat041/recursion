function mergeSort(arr) {
  let len = arr.length;

  if (len <= 1) {
    return arr;
  }

  let mid = Math.floor(len / 2);
  let left = arr.slice(0, mid);
  let right = arr.slice(mid);

  return merge(mergeSort(left), mergeSort(right));
}

function merge(leftHalf, rightHalf) {
  let sortedArr = [];

  let leftIndex = 0,
    rightIndex = 0;
  while (leftHalf.length > leftIndex && rightHalf.length > rightIndex) {
    if (leftHalf[leftIndex] < rightHalf[rightIndex]) {
      sortedArr.push(leftHalf[leftIndex]);
      leftIndex++;
    } else {
      sortedArr.push(rightHalf[rightIndex]);
      rightIndex++;
    }
  }

  return [
    ...sortedArr,
    ...leftHalf.slice(leftIndex),
    ...rightHalf.slice(rightIndex),
  ];
}

console.log(mergeSort([])); // → []
console.log(mergeSort([73])); // → [73]
console.log(mergeSort([1, 2, 3, 4, 5])); // → [1, 2, 3, 4, 5]
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])); // → [0, 1, 1, 2, 3, 5, 8, 13]
console.log(mergeSort([105, 79, 100, 110])); // → [79, 100, 105, 110]
