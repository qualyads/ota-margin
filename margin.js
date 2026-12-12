/* Values are per room night. Percentage inputs are points, e.g. 15 for 15%. */
function calculateMargin({price, promo, mobile, commission, cost, target, mode}) {
  const amounts = [price, cost, target];
  const rates = [promo, mobile, commission];
  if (!amounts.every(x => Number.isFinite(x) && x >= 0 && x <= 1e7) ||
      !rates.every(x => Number.isFinite(x) && x >= 0 && x < 100) ||
      !['stack','add'].includes(mode)) return null;
  const factor = mode === 'stack'
    ? (100 - promo) * (100 - mobile) / 10000
    : (100 - (promo + mobile)) / 100;
  if (factor <= 0) return null;
  const sold = price * factor;
  const net = sold * (100 - commission) / 100;
  const floor = (target + cost) / (factor * (100 - commission) / 100);
  if (!Number.isFinite(floor) || floor > 1e12) return null;
  const minPrice = Math.ceil(Number(floor.toPrecision(15)));
  return {sold, discount:price - sold, fee:sold - net, net, contribution:net - cost,
    breakEven:Math.ceil(Number((cost / (factor * (100 - commission) / 100)).toPrecision(15))),
    minPrice, effective: (1 - factor) * 100};
}
if (typeof module !== 'undefined') module.exports = calculateMargin;
