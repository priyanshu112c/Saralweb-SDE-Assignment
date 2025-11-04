/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) {
    return [];
  }
  ranges.sort((a, b) => a[0] - b[0]);

  let result = [];
  let currentStart = ranges[0][0];
  let currentEnd = ranges[0][1];


  for (let i = 1; i < ranges.length; i++) {
    let nextStart = ranges[i][0];
    let nextEnd = ranges[i][1];

 
    if (nextStart <= currentEnd + threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
     
      result.push([currentStart, currentEnd]);

      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  result.push([currentStart, currentEnd]);
  return result;
};

module.exports = { mergeTimeRanges };