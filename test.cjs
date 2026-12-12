const calc = require('./margin.js');
const assert = require('node:assert/strict');
const base = {price:1500, promo:10, mobile:10, commission:15, cost:350, target:800, mode:'stack'};
for (const [params,left,minimum] of [
  [{promo:0,mobile:0},925,1353], [{},682.75,1671], [{mode:'add'},670,1692],
  [{promo:0,mobile:0,commission:0},1150,1150], [{price:0},-350,1671],
  [{cost:0,target:0},1032.75,0]
]) {
  const data=calc({...base,...params});
  assert.equal(data.contribution,left);
  assert.equal(data.minPrice,minimum);
}
for (const params of [{promo:90,mode:'add'},{commission:100},{cost:-1},{target:NaN},{price:Infinity},{mobile:100},{mode:'unknown'}]) {
  assert.equal(calc({...base,...params}),null);
}
for (const mode of ['add','stack']) for (const promo of [0,5,10,17.5,35]) for(const mobile of [0,8,10,20]) for(const commission of [0,10,15,18.5,25]){
  const params={...base,mode,promo,mobile,commission};
  const {minPrice}=calc(params);
  assert.ok(calc({...params,price:minPrice}).contribution >= base.target-1e-9);
  assert.ok(calc({...params,price:minPrice-1}).contribution < base.target-1e-9);
}
console.log('Margin examples, validation and 200 minimum rate checks passed.');
