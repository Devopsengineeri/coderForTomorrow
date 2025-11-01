// Count even and odd numbers
// const array = [1, 2, 3, 4, 5, 6, 7, 8];
// let even = [];
// let odd = [];
// for (let i = 0; i < array.length; i++) {
//   if (array[i] % 2 === 0) {
//     even[even.length] = array[i];
//   } else {
//     odd[odd.length] = array[i];
//   }
// }

// console.log("This is even :", even);
// console.log("This is odd :", odd);
// console.log("This is even :", even.length); = 4
// console.log("This is odd :", odd.length);  = 4

// Linear Search an element in array
// const array = [5, 8, 2, 10, 7];
// let target = 2;
// let isfind = false;
// for(let i = 0; i < array.length; i++){
//     if(array[i] === target){
//         console.log(`Element ${target} to find index ${i}`)
//         isfind = true;
//         break;

//     }
// }
// if(!isfind){
//     console.log(`Element ${target} to not find the element`)
// }

//Reverse Array

// const array = [5, 8, 2, 10, 7];
// let newArray = [];
// for (let i = array.length - 1; i >= 0; i--) {
//   newArray[newArray.length] = array[i];
// }
// console.log(newArray);
//
// const number = [1, 3, 2, 4];
// let isAssending = true;
// let isDessending = true;
// for (let i = 1; i < number.length; i++) {
//   if (number[i] < number[i - 1]) {
//     isAssending = false;
//   } else if (number[i] > number[i - 1]) {
//     isDessending = false;
//   }
// }

// if (isAssending) {
//   console.log("Array is sorted in Ascending order.");
// } else if (isDessending) {
//   console.log("Array is sorted in Descending order.");
// } else {
//   console.log("Array is not sorted.");
// }

// Find second largest element
// const number = [1, 3, 10, 4];
// let largest = -Infinity;
// let secondLargest = -Infinity;
// for (let i = 0; i < number.length; i++) {
//   if (number[i] > largest) {
//     secondLargest = largest;
//     largest = number[i];
//   } else if (number[i] > secondLargest && number !== largest) {
//     secondLargest = number[i];
//   }
// }
// console.log("Largest:", largest);
// console.log("Second Largest:", secondLargest);

// Remove duplicates (without using Set)
// const array = [1, 2, 2, 3, 4, 4, 5];
// let uniqueArray = [];
// for (let i = 0; i < array.length; i++) {
//   for (let j = 0; j < uniqueArray.length; j++) {
//     if (array[i] === uniqueArray[j]) {
//       uniqueArray[uniqueArray.length] = array[i];
//     }
//   }
// }

// console.log(uniqueArray);

// uniqu elements

const array = [1, 2, 2, 3, 3, 4];
const uniqueElements = [];

for (let i = 0; i < array.length; i++) {
  let isDuplicate = false;
  for (let j = 0; j < uniqueElements.length; j++) {
    if (array[i] == uniqueElements[j]) {
      isDuplicate = true;
    }
  }
  if (!isDuplicate) {
    uniqueElements[uniqueElements.length] = array[i];
  }
}

console.log(uniqueElements);
