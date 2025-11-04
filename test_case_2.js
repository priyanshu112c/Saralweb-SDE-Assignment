const { mergeTimeRanges } = require('./my-module.js');

const ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold = 4;

console.log(mergeTimeRanges(ranges, threshold));
