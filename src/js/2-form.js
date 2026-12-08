const STORAGE_KEY = 'feedback-form-state';

// Стан форми — оголошений поза функціями, спочатку порожні рядки
let formState = {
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
  if (!(name in formState)) {
    return;
  }

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
}

function handleSubmit(event) {
  event.preventDefault();

  if (formState.email === '' || formState.message === '') {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);

  // Очищаємо сховище, об'єкт стану і поля форми
  localStorage.removeItem(STORAGE_KEY);
  formState = { email: '', message: '' };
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
    formState.email = parsedData.email ?? '';
    formState.message = parsedData.message ?? '';

    form.elements.email.value = formState.email;
    form.elements.message.value = formState.message;
  } catch (error) {
    console.log('Не вдалося прочитати дані форми зі сховища');
  }
}
