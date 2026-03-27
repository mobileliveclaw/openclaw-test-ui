let btn=document.getElementById('action');let count=0;let cdiv=document.getElementById('count');btn.addEventListener('click',()=>{count++;cdiv.textContent=`Clicks: ${count}`});
