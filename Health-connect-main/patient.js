
document.addEventListener('DOMContentLoaded', () => {
  // Activate current menu link based on filename
  const path = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.menu a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href && href.endsWith(path)) a.classList.add('active');
  });

  // Search input focus styling (optional)
  document.querySelectorAll('.search-input input, .header .searchbar input').forEach(inp=>{
    inp.addEventListener('focus', ()=> inp.closest('.search-input')?.classList.add('focused'));
    inp.addEventListener('blur', ()=> inp.closest('.search-input')?.classList.remove('focused'));
  });

  // Simple demo for logout link
  const logout = document.getElementById('logout-link');
  if(logout){
    logout.addEventListener('click', (e)=>{
      e.preventDefault();
      // clear token demo
      localStorage.removeItem('hc_token');
      alert('คุณได้ออกจากระบบ (demo). จะพาไปหน้า login.');
      window.location.href = '/index.html';
    });
  }

  // Simple Appointment "book" demo (on appointment page)
  const apptForm = document.getElementById('appt-form');
  if(apptForm){
    apptForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const dt = new FormData(apptForm).get('datetime');
      if(!dt){ alert('กรุณาเลือกวัน/เวลา'); return; }
      alert('จองคิวสำเร็จ (demo): ' + dt);
      apptForm.reset();
    });
  }
});
