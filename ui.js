const english = {
  revenueTool:"Room revenue",directTool:"Direct vs OTA",inventoryTool:"Rooms left",
  title:"What’s left after OTA promotions?", sub:"Set your costs and discounts for one room night to find the starting rate that meets your target.",
  inputs:"Rate and discounts", reset:"Reset example",price:"Starting rate",commission:"Commission (%)",
  promo:"First offer (%)",mobile:"Second offer (%)",method:"Discount method",stack:"Apply each offer in sequence",
  add:"Add percentages, then discount once",cost:"Variable cost",target:"Target after costs",
  privacy:"Amounts in THB. Calculations stay in your browser. Inputs are never sent or saved.",
  left:"Contribution per room night",discount:"Total discount",sold:"Discounted rate",fee:"Less commission",
  net:"Net before costs",expense:"Less variable cost",minPrice:"Minimum starting rate for target",
  error:"Enter amounts from 0 to 10 million and percentages from 0 to 99.99. Added offers must total less than 100%. Target rate must stay below or equal to 1 trillion baht.",
  download:"Download Excel · 3 scenarios",print:"Print / Save PDF",example:"Why do two 10% discounts save 19%?",
  math:"Applied in sequence, a THB 1,500 room drops to 1,350 and then 1,215. Adding the two discounts first gives 1,200. Check how your contract treats property-funded offers.",
  note:"Commission applies to the discounted rate. Variable costs include items such as laundry and breakfast. Contribution excludes fixed costs, taxes and other fees. Amounts are displayed to two decimals. Minimum starting rates round up to whole baht.",
  more:"For different commission rates,",
  resource:"compare net payouts across four channels with the Prime Host Partners calculator."
};
const $ = id => document.getElementById(id);
const labels = [...document.querySelectorAll('[data-t]')];
const thai = Object.fromEntries(labels.map(el=>[el.dataset.t,el.textContent]));
const form = $('inputs');
const baht = (x,digits=2) => '฿' + x.toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits});
let en = location.hash === '#en';
function render(){
  const values = Object.fromEntries([...form.querySelectorAll('input')].map(el=>[el.id,el.valueAsNumber]));
  const data = form.checkValidity() && calculateMargin({...values,mode:$('mode').value});
  $('results').hidden = !data;
  $('error').hidden = !!data;
  if (!data) return;
  for (const key of ['contribution','sold','fee','net']) $(key).textContent=baht(data[key]);
  $('discount').textContent=data.effective.toLocaleString('en-US',{maximumFractionDigits:4})+'% · '+baht(data.discount);
  $('expense').textContent=baht(values.cost);
  $('minPrice').textContent=baht(data.minPrice,0);
  const gap=data.contribution >= values.target - 1e-9 ? 0 : values.price-data.minPrice;
  $('compare').textContent=(en?'Break-even ':'ราคาคุ้มต้นทุนผันแปร ')+baht(data.breakEven,0)+' · '+
    (gap<0 ? (en?'Raise rate by ':'เพิ่มราคาก่อนลดอีก ')+baht(-gap) : (en?'Meets target':'ถึงเป้าแล้ว'));
  const shares = [data.discount, data.fee, Math.min(data.net,values.cost), Math.max(0,data.contribution)];
  document.querySelector('.track').hidden=data.contribution < 0 || values.price===0;
  document.querySelectorAll('.track i').forEach((item,i)=>item.style.flexGrow=shares[i]);
}
function translate(){
  const strings = en?english:thai;
  labels.forEach(el=>el.textContent=strings[el.dataset.t]);
  document.documentElement.lang=en?'en':'th';
  document.querySelectorAll('[data-path]').forEach(a=>a.href=a.dataset.path+(en?'-en':'')+'.html');
  document.title=strings.title+' | OTA Margin';
  $('language').textContent=en?'ไทย':'English';
  $('language').lang=en?'th':'en';
  $('resource').href='https://primehostpartners.com'+(en?'/en':'')+'/tools/net-rate?utm_source=ota_margin&utm_medium=referral&utm_campaign=hotel_net_'+(en?'en':'th')+'&utm_content=net_'+(en?'en':'th');
  render();
}
$('language').onclick=()=>{en=!en;translate()};
form.addEventListener('submit',event=>event.preventDefault());
form.addEventListener('input',render);
form.addEventListener('reset',()=>setTimeout(render,0));
translate();
