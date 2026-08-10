
async function cargarUsuarios(){
  const cuerpoTabla = document.getElementById('cuerpoTabla');
  try{
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');
    if(!respuesta.ok) throw new Error('Error en la respuesta de la API');
    const usuarios = await respuesta.json();

    cuerpoTabla.innerHTML = '';
    usuarios.forEach(u => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.address.city}</td>
        <td>${u.company.name}</td>
      `;
      cuerpoTabla.appendChild(fila);
    });
  }catch(error){
    cuerpoTabla.innerHTML = `<tr><td colspan="4">Error al cargar los usuarios: ${error.message}</td></tr>`;
  }
}
document.addEventListener('DOMContentLoaded', cargarUsuarios);
