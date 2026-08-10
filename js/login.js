
document.getElementById('loginForm').addEventListener('submit', function(e){
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMsg = document.getElementById('errorMsg');

  if(usuario === '' || password === ''){
    errorMsg.textContent = 'Completa todos los campos.';
    return;
  }

  // No requiere autenticación real, solo validar que no esté vacío
  localStorage.setItem('usuarioActivo', usuario);
  window.location.href = 'menu.html';
});
