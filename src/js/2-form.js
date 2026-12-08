const STORAGE_KEY = 'feedback-form-state';

// Стан форми — оголошений поза функціями, спочатку порожні рядки
let formData = {
  email: '',
  message: '',
};

const form = document.querySelector('.feedback-form');

// Під час завантаження сторінки підставляємо збережені дані (якщо є)
populateForm();

// Делегування: один слухач input на всій формі ловить зміни в усіх полях
form.addEventListener('input', handleInput);
form.addEventListener('submit', handleSubmit);

function handleInput(event) {
  const { name, value } = event.target;

  // Зберігаємо тільки поля email і message, без пробілів по краях
  if (!(name in formData)) {
    return;
  }

  formData[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
}

function handleSubmit(event) {
  event.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formData);

  // Очищаємо сховище, об'єкт стану і поля форми
  localStorage.removeItem(STORAGE_KEY);
  formData = { email: '', message: '' };
  form.reset();
}

function populateForm() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    return;
  }

  try {
    const parsedData = JSON.parse(savedData);

    // ?? '' — щоб у полях ніколи не з'являлося undefined
    formData.email = parsedData.email ?? '';
    formData.message = parsedData.message ?? '';

    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch (error) {
    console.log('Не вдалося прочитати дані форми зі сховища');
  }
}
