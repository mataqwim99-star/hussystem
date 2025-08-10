document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('toggleSidebar');
  const sidebar = document.getElementById('sidebar');
  const menuItems = document.querySelectorAll('.sidebar nav li');

  toggle.addEventListener('click', () => {

    if (window.innerWidth <= 720) {
      const isHidden = sidebar.style.transform === 'translateX(-100%)';
      sidebar.style.transform = isHidden ? 'translateX(0)' : 'translateX(-100%)';
    } else {
    
      if (sidebar.style.width === '60px') {
        sidebar.style.width = '220px';
        document.querySelector('.main-content').style.marginLeft = '220px';
      } else {
        sidebar.style.width = '60px';
        document.querySelector('.main-content').style.marginLeft = '60px';
    
        document.querySelectorAll('.sidebar nav li span').forEach(s => s.style.display = 'none');
      }
    }
  });

 
  window.addEventListener('resize', () => {
    if (window.innerWidth > 720) {
      sidebar.style.transform = 'translateX(0)';
      document.querySelectorAll('.sidebar nav li span').forEach(s => s.style.display = '');
      if (sidebar.style.width === '60px') {
        document.querySelector('.main-content').style.marginLeft = '60px';
      } else {
        document.querySelector('.main-content').style.marginLeft = '220px';
      }
    } else {
      sidebar.style.width = '220px';
      document.querySelector('.main-content').style.marginLeft = '0';
    }
  });

 
  menuItems.forEach(li => {
    li.addEventListener('click', () => {
      document.querySelector('.sidebar nav li.active')?.classList.remove('active');
      li.classList.add('active');
      
      const mainHeading = document.querySelector('.welcome h1');
      mainHeading.textContent = (li.textContent || '').trim() + " - Cat Wear Management System";
    });
  });
});
