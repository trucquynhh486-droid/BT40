(function(){
  const STORAGE_KEY = "cliniccare_appointments";
  const form = document.getElementById("bookingForm");
  const dateInput = document.getElementById("date");
  const modal = document.getElementById("successModal");

  // Lấy ngày hiện tại theo múi giờ địa phương, tránh lỗi lệch ngày UTC.
  function localDateString(){
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth()+1).padStart(2,"0");
    const d = String(now.getDate()).padStart(2,"0");
    return `${y}-${m}-${d}`;
  }
  dateInput.min = localDateString();

  function readAppointments(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch(error){ return []; }
  }
  function saveAppointments(items){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
  function clearErrors(){
    ["nameError","phoneError","emailError","departmentError","dateError","slotError","symptomsError"].forEach(id=>{
      document.getElementById(id).textContent = "";
    });
  }
  function createCode(dateValue){
    const [year,month,day] = dateValue.split("-");
    const datePart = `${day}${month}${year}`;
    const appointments = readAppointments();
    let code;
    do {
      const random = String(Math.floor(1000 + Math.random()*9000));
      code = `CC-${random}-${datePart}`;
    } while(appointments.some(item=>item.code===code));
    return code;
  }

  form.addEventListener("submit", function(event){
    event.preventDefault();
    clearErrors();

    const fullName = document.getElementById("fullName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value;
    const date = dateInput.value;
    const slot = document.getElementById("slot").value;
    const symptoms = document.getElementById("symptoms").value.trim();
    let valid = true;

    if(!fullName){document.getElementById("nameError").textContent="Vui lòng nhập họ tên.";valid=false;}
    if(!/^0\d{9}$/.test(phone)){document.getElementById("phoneError").textContent="Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0.";valid=false;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){document.getElementById("emailError").textContent="Vui lòng nhập email hợp lệ.";valid=false;}
    if(!department){document.getElementById("departmentError").textContent="Vui lòng chọn khoa khám.";valid=false;}
    if(!date || date < localDateString()){document.getElementById("dateError").textContent="Ngày khám không được để trống hoặc nằm trong quá khứ.";valid=false;}
    if(!slot){document.getElementById("slotError").textContent="Vui lòng chọn khung giờ.";valid=false;}
    if(!symptoms){document.getElementById("symptomsError").textContent="Vui lòng nhập triệu chứng.";valid=false;}
    if(!valid) return;

    const appointment = {
      code:createCode(date), fullName, phone, email, department, date, slot, symptoms,
      status:"Chờ xác nhận", createdAt:new Date().toISOString()
    };
    const appointments = readAppointments();
    appointments.push(appointment);
    saveAppointments(appointments);

    document.getElementById("appointmentCode").textContent = appointment.code;
    document.getElementById("appointmentSummary").textContent =
      `${fullName} · Khoa ${department} · ${date.split("-").reverse().join("/")} · ${slot}`;
    modal.classList.add("show");
    form.reset();
    dateInput.min = localDateString();
  });

  document.getElementById("closeModal").addEventListener("click",()=>modal.classList.remove("show"));
  modal.addEventListener("click",e=>{if(e.target===modal) modal.classList.remove("show");});
  form.addEventListener("reset",()=>setTimeout(clearErrors,0));
})();
