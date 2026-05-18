const form = document.getElementById('inscripcionForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const payload = {
    nombre: data.get('nombre'),
    email: data.get('email'),
    curso: data.get('curso'),
    montoSenia: 15000,
    fecha: new Date().toISOString(),
  };

  const inscripciones = JSON.parse(localStorage.getItem('inscripciones') || '[]');
  inscripciones.push(payload);
  localStorage.setItem('inscripciones', JSON.stringify(inscripciones));

  message.textContent = `¡Gracias ${payload.nombre}! Tu preinscripción quedó registrada y la seña de ARS 15.000 fue iniciada.`;
  message.style.color = '#1a7f37';
  form.reset();
});
