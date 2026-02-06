const phoneRadio = document.querySelector('input[value="phone"]');
const emailRadio = document.querySelector('input[value="email"]');

const phoneInput = document.querySelector('#phoneInput');
const emailInput = document.querySelector('#emailInput');

console.log(phoneRadio, emailRadio, phoneInput, emailInput);
// Función para cambiar visibilidad
function updateInputs() {
  if (phoneRadio.checked) {
    phoneInput.disabled = false;
    emailInput.disabled = true;
  } else {
    phoneInput.disabled = true;
    emailInput.disabled = false;
  }
}

// Ejecutar al cargar página
updateInputs();

// Ejecutar cuando cambie la selección
phoneRadio.addEventListener('change', updateInputs);
emailRadio.addEventListener('change', updateInputs);
