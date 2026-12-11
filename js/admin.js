(function(){
  const KEY="cliniccare_appointments";
  const body=document.getElementById("appointmentBody");
  const search=document.getElementById("searchInput");
  const departmentFilter=document.getElementById("departmentFilter");
  const sortSelect=document.getElementById("sortSelect");
  const empty=document.getElementById("emptyMessage");
  const read=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}};
  const save=data=>localStorage.setItem(KEY,JSON.stringify(data));
  const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const statusClass=status=>status==="Đã xác nhận"?"confirmed":status==="Đã hủy"?"cancelled":"pending";

  function renderStats(items){
    const counts={"Tổng lịch hẹn":items.length,"Chờ xác nhận":items.filter(x=>x.status==="Chờ xác nhận").length,"Đã xác nhận":items.filter(x=>x.status==="Đã xác nhận").length,"Đã hủy":items.filter(x=>x.status==="Đã hủy").length};
    const icons=["📅","⏳","✓","✕"];
    document.getElementById("quickStats").innerHTML=Object.entries(counts).map(([label,n],i)=>`<div class="stat-card"><div class="stat-icon">${icons[i]}</div><div class="stat-label">${label}</div><div class="stat-number">${n}</div></div>`).join("");
  }
  function render(){
    let items=read();
    renderStats(items);
    const q=search.value.trim().toLowerCase();
    const dep=departmentFilter.value;
    items=items.filter(x=>(!q||x.code.toLowerCase().includes(q)||x.phone.includes(q))&&(!dep||x.department===dep));
    items.sort((a,b)=>sortSelect.value==="asc"?(a.date+a.slot).localeCompare(b.date+b.slot):(b.date+b.slot).localeCompare(a.date+a.slot));
    body.innerHTML="";
    empty.hidden=items.length!==0;
    items.forEach(item=>{
      const tr=document.createElement("tr");
      tr.innerHTML=`
        <td><strong>${escapeHTML(item.code)}</strong></td>
        <td>${escapeHTML(item.fullName)}</td>
        <td>${escapeHTML(item.phone)}</td>
        <td>${escapeHTML(item.department)}</td>
        <td>${escapeHTML(item.date.split("-").reverse().join("/"))}<br><span style="color:#64748b">${escapeHTML(item.slot)}</span></td>
        <td><span class="status ${statusClass(item.status)}">${escapeHTML(item.status)}</span></td>
        <td><div class="row-actions">
          <button class="btn secondary small" data-action="detail" data-code="${escapeHTML(item.code)}">Xem</button>
          <select aria-label="Trạng thái" data-action="status" data-code="${escapeHTML(item.code)}" class="status-select" style="max-width:135px;padding:7px;border:1px solid #dbe3ef;border-radius:8px;font-size:11px">
            <option ${item.status==="Chờ xác nhận"?"selected":""}>Chờ xác nhận</option>
            <option ${item.status==="Đã xác nhận"?"selected":""}>Đã xác nhận</option>
            <option ${item.status==="Đã hủy"?"selected":""}>Đã hủy</option>
          </select>
          <button class="btn danger small" data-action="delete" data-code="${escapeHTML(item.code)}">Xóa</button>
        </div></td>`;
      body.appendChild(tr);
    });
  }
  body.addEventListener("change",e=>{
    if(e.target.dataset.action!=="status") return;
    const items=read(), item=items.find(x=>x.code===e.target.dataset.code);
    if(item){item.status=e.target.value;save(items);render();}
  });
  body.addEventListener("click",e=>{
    const btn=e.target.closest("button[data-action]");
    if(!btn)return;
    const code=btn.dataset.code;
    if(btn.dataset.action==="delete"){
      if(!confirm("Bạn có chắc chắn muốn xóa lịch hẹn "+code+"?"))return;
      save(read().filter(x=>x.code!==code));render();
    }
    if(btn.dataset.action==="detail"){
      const item=read().find(x=>x.code===code);if(!item)return;
      document.getElementById("detailContent").innerHTML=`
        <p><b>Mã lịch:</b> ${escapeHTML(item.code)}</p><p><b>Họ tên:</b> ${escapeHTML(item.fullName)}</p>
        <p><b>Điện thoại:</b> ${escapeHTML(item.phone)}</p><p><b>Email:</b> ${escapeHTML(item.email)}</p>
        <p><b>Khoa:</b> ${escapeHTML(item.department)}</p><p><b>Ngày khám:</b> ${escapeHTML(item.date)} (${escapeHTML(item.slot)})</p>
        <p><b>Trạng thái:</b> ${escapeHTML(item.status)}</p><p><b>Triệu chứng:</b><br>${escapeHTML(item.symptoms)}</p>`;
      document.getElementById("detailModal").classList.add("show");
    }
  });
  [search,departmentFilter,sortSelect].forEach(el=>el.addEventListener("input",render));
  document.getElementById("closeDetail").addEventListener("click",()=>document.getElementById("detailModal").classList.remove("show"));
  document.getElementById("detailModal").addEventListener("click",e=>{if(e.target.id==="detailModal")e.currentTarget.classList.remove("show");});
  document.getElementById("exportBtn").addEventListener("click",()=>{
    const items=read();
    const rows=[["Mã lịch hẹn","Họ tên","Số điện thoại","Email","Khoa","Ngày khám","Khung giờ","Trạng thái","Triệu chứng"],...items.map(x=>[x.code,x.fullName,x.phone,x.email,x.department,x.date,x.slot,x.status,x.symptoms])];
    const csv="\uFEFF"+rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
    const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download="ClinicCare_LichHen.csv";a.click();URL.revokeObjectURL(url);
  });
  window.addEventListener("storage",render);
  render();
})();
