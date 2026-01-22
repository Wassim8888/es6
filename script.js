function solution(str) {
  return str.split("").reverse().join("");
}
function evenOrOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}
function positiveSum(arr) {
  return arr.filter((n) => n > 0).reduce((sum, n) => sum + n, 0);
}
function squareSum(numbers) {
  return numbers.reduce((sum, n) => sum + n * n, 0);
}
function countSheeps(arrayOfSheep) {
  return arrayOfSheep.filter(Boolean).length;
}
class SmallestIntegerFinder {
  findSmallestInt(args) {
    return Math.min(...args);
  }
}
function makeNegative(num) {
  return num > 0 ? -num : num;
}
function repeatStr(n, s) {
  return s.repeat(n);
}
function century(year) {
  return Math.ceil(year / 100);
}
