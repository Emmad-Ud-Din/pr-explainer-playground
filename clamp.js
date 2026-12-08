/**
 * Clamps a number so it stays between min and max (inclusive).
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  if (min > max) {
    throw new RangeError("min must not be greater than max");
  }
  return Math.min(Math.max(value, min), max);
}
//second commit to see if another review is added
module.exports = clamp;
