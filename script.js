const courses = {
  peluqueria: {
    title: 'Peluquería Profesional',
    status: 'Inscripción abierta',
    description: 'Curso presencial para aprender técnicas de corte, peinado, higiene y atención al cliente desde cero.',
    note: 'Podés reservar tu vacante ahora mismo con la seña de ARS 15.000.',
    open: true,
  },
  electricidad: {
    title: 'Electricidad Domiciliaria',
    status: 'Próximamente',
    description: 'Instalaciones básicas del hogar, herramientas y protocolos de seguridad.',
    note: 'Próxima apertura de inscripciones.',
    open: false,
  },
  gastronomia: {
    title: 'Gastronomía Básica',
    status: 'Próximamente',
    description: 'Fundamentos de cocina, manipulación de alimentos y organización de cocina.',
    note: 'Próxima apertura de inscripciones.',
    open: false,
  },
};

const detail = document.getElementById('courseDetail');
const cards = document.querySelectorAll('.course-card');

function renderCourse(id) {
  const c = courses[id];
  detail.innerHTML = `
    <h3>${c.title}</h3>
    <p><strong>Estado:</strong> ${c.status}</p>
    <p>${c.description}</p>
    <p>${c.note}</p>
    ${c.open ? '<a class="btn" href="#inscripcion">Ir a inscripción</a>' : ''}
  `;
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    renderCourse(card.dataset.id);
  });
});

renderCourse('peluqueria');

const form = document.getElementById('inscripcionForm');
const message = document.getElementById('formMessage');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);

  const payload = {
    nombre: data.get('nombre'),
    email: data.get('email'),
    curso: data.get('curso'),
    senia: 15000,
    fecha: new Date().toISOString(),
  };

  const list = JSON.parse(localStorage.getItem('inscripciones_escuela_oficios') || '[]');
  list.push(payload);
  localStorage.setItem('inscripciones_escuela_oficios', JSON.stringify(list));

  message.textContent = `¡Gracias ${payload.nombre}! Tu preinscripción quedó registrada. Iniciamos la seña de ARS 15.000.`;
  message.style.color = '#166534';
  form.reset();
});
