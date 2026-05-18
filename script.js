const courseData = {
  peluqueria: {
    titulo: 'Peluquería Profesional',
    estado: 'Inscripción abierta',
    detalle: 'Curso presencial para iniciar desde cero y aprender técnicas profesionales de corte, lavado y peinado.',
    vacantes: 'Vacantes limitadas',
    inscribible: true,
  },
  electricidad: {
    titulo: 'Electricidad Domiciliaria',
    estado: 'Próximamente',
    detalle: 'Instalaciones básicas, seguridad eléctrica y mantenimiento del hogar.',
    vacantes: 'Apertura próximamente',
    inscribible: false,
  },
  manicuria: {
    titulo: 'Manicuría',
    estado: 'Próximamente',
    detalle: 'Técnicas de cuidado, esmaltado y diseño de uñas para emprendimiento.',
    vacantes: 'Apertura próximamente',
    inscribible: false,
  },
};

const cards = document.querySelectorAll('.course-card');
const detail = document.getElementById('courseDetail');
const courseSelect = document.getElementById('cursoSelect');

function renderCourse(id) {
  const course = courseData[id];
  detail.innerHTML = `
    <h3>${course.titulo}</h3>
    <p><strong>Estado:</strong> ${course.estado}</p>
    <p>${course.detalle}</p>
    <p><strong>${course.vacantes}</strong></p>
    ${course.inscribible ? '<a class="btn btn--primary" href="#inscripcion">Ir a inscripción</a>' : ''}
  `;
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((item) => item.classList.remove('is-active'));
    card.classList.add('is-active');
    renderCourse(card.dataset.course);
  });
});

renderCourse('peluqueria');

const form = document.getElementById('inscripcionForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const payload = {
    nombre: form.nombre.value.trim(),
    email: form.email.value.trim(),
    curso: courseSelect.value,
    senia: 15000,
    createdAt: new Date().toISOString(),
  };

  const prev = JSON.parse(localStorage.getItem('preinscripciones') || '[]');
  prev.push(payload);
  localStorage.setItem('preinscripciones', JSON.stringify(prev));

  formMessage.textContent = `¡Gracias ${payload.nombre}! Registramos tu inscripción a ${payload.curso}. Iniciamos la seña de ARS 15.000.`;
  formMessage.style.color = '#166534';
  form.reset();
});
