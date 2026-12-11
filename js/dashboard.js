(function(){
 const KEY="cliniccare_appointments";
 let items=[];try{items=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){}
 const counts=[
  ["Tổng lịch hẹn",items.length,"📅"],
  ["Chờ xác nhận",items.filter(x=>x.status==="Chờ xác nhận").length,"⏳"],
  ["Đã xác nhận",items.filter(x=>x.status==="Đã xác nhận").length,"✅"],
  ["Đã hủy",items.filter(x=>x.status==="Đã hủy").length,"✕"]
 ];
 document.getElementById("stats").innerHTML=counts.map(x=>`<div class="stat-card"><div class="stat-icon">${x[2]}</div><div class="stat-label">${x[0]}</div><div class="stat-number">${x[1]}</div></div>`).join("");
 const departments=["Nội","Ngoại","Nhi","Răng Hàm Mặt"];
 const values=departments.map(d=>({name:d,count:items.filter(x=>x.department===d).length}));
 const max=Math.max(1,...values.map(x=>x.count));
 document.getElementById("departmentChart").innerHTML=values.map(x=>`<div class="chart-row"><span>${x.name}</span><div class="bar-track"><div class="bar-fill" style="width:${x.count/max*100}%"></div></div><strong>${x.count}</strong></div>`).join("");
})();
