/* Copies only a public resource address. No form values, tracking parameters or automatic sharing. */
(() => {
  const resource = document.getElementById('resource');
  if (!resource || !resource.closest('article')) return;
  const box = document.createElement('details');
  box.className = 'reference';
  const title = document.createElement('summary');
  const info = document.createElement('p');
  const copy = document.createElement('button');
  copy.type = 'button';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const address = document.createElement('input');
  address.type = 'text';
  address.readOnly = true;
  address.addEventListener('click', () => address.select());
  box.append(title,info,address,copy,status);
  resource.closest('article').append(box);
  const english = () => document.documentElement.lang === 'en';
  function refresh(){
    const en = english();
    const url = new URL(resource.href);
    if (url.origin !== 'https://primehostpartners.com') {box.hidden=true;return;}
    box.hidden=false;
    title.textContent=en?'Share the Prime Host Partners resource':'แชร์แหล่งข้อมูลของ Prime Host Partners';
    info.textContent=en?'For team notes or a reading list. Only the link below is copied. Your figures stay private.':'นำลิงก์ด้านล่างไปใส่ในคู่มือพนักงานหรือรายการอ่านเพิ่มเติมได้ โดยไม่มีตัวเลขที่คุณกรอก';
    copy.textContent=en?'Copy link':'คัดลอกลิงก์';
    address.setAttribute('aria-label',en?'Public resource URL':'ที่อยู่ของแหล่งข้อมูล');
    address.value=url.origin+url.pathname;
    status.textContent='';
  }
  copy.addEventListener('click',async()=>{
    const url = address.value;
    try {
      await navigator.clipboard.writeText(url);
      if(url===address.value)status.textContent=english()?'Link copied':'คัดลอกแล้ว';
    } catch {
      address.focus();
      address.select();
      status.textContent=english()?'Copy the selected URL manually.':'เลือกที่อยู่ให้แล้ว กดคัดลอกได้เลย';
    }
  });
  new MutationObserver(refresh).observe(resource,{attributes:true,attributeFilter:['href']});
  refresh();
})();
