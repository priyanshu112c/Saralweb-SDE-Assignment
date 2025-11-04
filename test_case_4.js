const { mergeTimeRanges } = require('./my-module.js');

const ranges = [
  [3000, 3100],
  [3120, 3150],
  [3151, 3200],
  [4000, 4100],
  [4090, 4200]
];
const threshold = 10;

console.log(mergeTimeRanges(ranges, threshold));
