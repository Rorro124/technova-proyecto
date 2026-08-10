
const codigosClima = {
  0: 'Cielo despejado', 1: 'Mayormente despejado', 2: 'Parcialmente nublado',
  3: 'Nublado', 45: 'Niebla', 48: 'Niebla con escarcha',
  51: 'Llovizna ligera', 53: 'Llovizna moderada', 55: 'Llovizna intensa',
  61: 'Lluvia ligera', 63: 'Lluvia moderada', 65: 'Lluvia intensa',
  71: 'Nevada ligera', 73: 'Nevada moderada', 75: 'Nevada intensa',
  80: 'Chubascos ligeros', 81: 'Chubascos moderados', 82: 'Chubascos violentos',
  95: 'Tormenta eléctrica', 96: 'Tormenta con granizo ligero', 99: 'Tormenta con granizo intenso'
};

function obtenerDescripcion(codigo){
  return codigosClima[codigo] || 'Condición desconocida';
}

document.getElementById('formClima').addEventListener('submit', async function(e){
  e.preventDefault();
  const ciudad = document.getElementById('ciudadInput').value.trim();
  const resultado = document.getElementById('resultadoClima');
  resultado.innerHTML = '<p>Buscando...</p>';

  try{
    const geoResp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ciudad)}&count=1&language=es`);
    const geoData = await geoResp.json();

    if(!geoData.results || geoData.results.length === 0){
      resultado.innerHTML = '<p>No se encontró la ciudad. Intenta con otro nombre.</p>';
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    const climaResp = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const climaData = await climaResp.json();
    const actual = climaData.current_weather;

    resultado.innerHTML = `
      <h3>${name}, ${country}</h3>
      <p><strong>Temperatura:</strong> ${actual.temperature} °C</p>
      <p><strong>Estado del clima:</strong> ${obtenerDescripcion(actual.weathercode)}</p>
      <p><strong>Velocidad del viento:</strong> ${actual.windspeed} km/h</p>
    `;
  }catch(error){
    resultado.innerHTML = `<p>Error al obtener el clima: ${error.message}</p>`;
  }
});
