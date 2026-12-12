
const modal = document.getElementById('letterModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const toast = document.getElementById('surpriseToast');

// Mensajes de las cartas
const messages = {
  emilio: {
    title: 'De Emilio, con cariño',
    text: 'Mamá, feliz cumpleaños. Gracias por estar nosotros, por apoyarnos y por todas esas cosas que haces incluso cuando nosotros ni siquiera lo notamos. Espero que hoy pases un gran dia y lo disfrutes mucho, muchas felicidades y gracias por todo xd. ♡'
  },

  hermana: {
    title: 'De María José, con cariño',
    text: 'Feliz cumpleaños, mamá espero que tengas un día muy bonito, que te la pases súper bien y disfrutes mucho, que tengas mucha felicidad, y que cumplas muchos años más, muchas felicidades.  ♡'
  }
};

// Crear confeti
function launchConfetti(amount = 90) {
  const colors = [
    '#d98f86',
    '#e9c98e',
    '#b9a5ca',
    '#f2bca8',
    '#fff1d6'
  ];

  for (let i = 0; i < amount; i++) {
    const piece = document.createElement('span');

    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.borderRadius =
      Math.random() > 0.5 ? '50%' : '2px';

    piece.style.animationDuration =
      `${2.5 + Math.random() * 3}s`;

    piece.style.animationDelay =
      `${Math.random() * 1.2}s`;

    document.body.appendChild(piece);

    window.setTimeout(() => {
      piece.remove();
    }, 7000);
  }
}

// Botón de regalo
document.getElementById('openGift').addEventListener('click', () => {
  document.getElementById('bienvenida').scrollIntoView({
    behavior: 'smooth'
  });

  launchConfetti(55);
});

// Abrir cartas
document.querySelectorAll('[data-letter]').forEach((button) => {
  button.addEventListener('click', () => {
    const message = messages[button.dataset.letter];

    if (!message) return;

    modalTitle.textContent = message.title;
    modalMessage.textContent = message.text;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

// Cerrar cartas
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.getElementById('closeModal').addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// Mensaje emergente
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  window.setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

// Sorpresa final
document.getElementById('surpriseButton').addEventListener('click', () => {
  launchConfetti(140);
  showToast('¡Te queremos muchísimo, mamá! ♡');
});
