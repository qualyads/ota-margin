'use strict';
function hotelMetric(tool, v) {
  const values=Object.values(v);
  if(values.length!==4 || !values.every(x=>Number.isFinite(x)&&x>=0&&x<=1e9)) return null;
  if(tool==='revpar'){
    const {rooms,days,sold,revenue}=v;
    const available=rooms*days;
    if(![rooms,days,sold].every(Number.isInteger)||!rooms||!days||days>366||rooms>100000||sold>available||(!sold&&revenue))return null;
    const occupancy=100*sold/available;
    return {primary:revenue/available,rows:[available,sold?revenue/sold:null,occupancy,available-sold],detail:revenue/(0.8*available)};
  }
  if(tool==='direct'){
    const {rate,commission,discount,fee}=v;
    if(!rate||[commission,discount,fee].some(x=>x>=100))return null;
    const ota=rate*(100-commission)/100;
    const price=rate*(100-discount)/100;
    const processing=price*fee/100;
    const net=price-processing;
    return {primary:net-ota,rows:[ota,price,processing,net],detail:100*(commission-fee)/(100-fee)};
  }
  if(tool==='inventory'){
    const {rooms,blocked,booked,hold}=v;
    if(!values.every(Number.isInteger)||!rooms||blocked>rooms)return null;
    const open=rooms-blocked;
    return {primary:Math.max(0,open-booked-hold),rows:[open,booked,hold,Math.max(0,booked-open)],detail:open-booked-hold};
  }
  return null;
}
if(typeof module!=='undefined')module.exports=hotelMetric;
if(typeof document!=='undefined'){
  const form=document.querySelector('form'), tool=form.dataset.tool, en=document.documentElement.lang==='en';
  const format=(v,d=2)=>v===null?'—':v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
  const amount=v=>(v<0?'−':'')+'฿'+format(Math.abs(v));
  function renderHotel(){
    const input=Object.fromEntries([...form.querySelectorAll('input')].map(el=>[el.id,el.valueAsNumber]));
    const result=form.checkValidity()&&hotelMetric(tool,input);
    const put=(id,value)=>document.getElementById(id).textContent=value;
    document.getElementById('error').hidden=!!result;
    document.getElementById('results').hidden=!result;
    if(!result)return;
    const {primary,rows,detail}=result;
    put('primary',tool==='inventory'?format(primary,0):amount(primary));
    rows.forEach((v,i)=>put('row'+i,tool==='inventory'||tool==='revpar'&&(i===0||i===3)?format(v,0):tool==='revpar'&&i===2?format(v)+'%':amount(v)));
    let text;
    if(tool==='revpar')text=(en?'ADR needed at 80% occupancy to keep the same room revenue':'หากเข้าพัก 80% ราคาเฉลี่ยที่รักษารายได้เดิมได้')+' · '+amount(detail);
    if(tool==='direct')text=primary<0?(en?'Direct earns less even before marketing costs.':'จองตรงเหลือน้อยกว่า OTA ตั้งแต่ก่อนจ่ายค่าโฆษณา'):(en?'Maximum direct discount with no marketing spend':'ส่วนลดจองตรงสูงสุดเมื่อไม่มีค่าโฆษณา')+' · '+format(Math.floor(detail*100+1e-8)/100)+'%';
    if(tool==='inventory')text=rows[3]>0?(en?'Confirmed bookings exceed capacity. Check room assignments before accepting more.':'ยอดยืนยันเกินจำนวนห้องที่ใช้ได้ ตรวจผังห้องก่อนรับเพิ่ม'):detail<0?(en?'Not enough space for all holds. Reconcile them before selling.':'ห้องไม่พอสำหรับยอดกันไว้ทั้งหมด ตรวจยอดกันห้องก่อนเปิดขาย'):primary===0?(en?'No rooms left to sell. Verify closed availability on each channel.':'ห้องขายได้หมดแล้ว ตรวจการปิดขายทุกช่องทาง'):(en?'Shared count across all channels. Do not multiply by the number of OTAs.':'เป็นยอดรวมทุกช่องทาง อย่าคูณด้วยจำนวน OTA');
    put('detail',text);
  }
  form.addEventListener('input',renderHotel);
  form.addEventListener('reset',()=>setTimeout(renderHotel,0));
  form.addEventListener('submit',e=>e.preventDefault());
  renderHotel();
}
