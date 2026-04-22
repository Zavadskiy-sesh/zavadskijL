// ========== ФОРМА ТАКСИ (расширенная валидация) ==========
const taxiForm = document.getElementById('taxiForm');
const nameInp = document.getElementById('name');
const phoneInp = document.getElementById('phone');
const fromInp = document.getElementById('from');
const toInp = document.getElementById('to');
const passInp = document.getElementById('passengers');
const timeInp = document.getElementById('time');
const commentInp = document.getElementById('comment');

// Функция показа ошибок
function setMessage(element, isValid, text) {
    const msgDiv = document.getElementById(element + 'Msg');
    if (msgDiv) {
        if (!isValid) {
            msgDiv.textContent = text;
            msgDiv.style.display = 'block';
            document.getElementById(element).classList.add('is-invalid');
            document.getElementById(element).classList.remove('is-valid');
        } else {
            msgDiv.textContent = '';
            msgDiv.style.display = 'none';
            document.getElementById(element).classList.remove('is-invalid');
            document.getElementById(element).classList.add('is-valid');
        }
    }
    return isValid;
}

// Валидация имени
function validateName() {
    const val = nameInp.value.trim();
    const regex = /^[A-Za-zА-Яа-я\s]{2,30}$/;
    if (!val) {
        return setMessage('name', false, 'Имя обязательно');
    }
    if (!regex.test(val)) {
        return setMessage('name', false, 'Только буквы и пробелы (2-30 символов)');
    }
    return setMessage('name', true, '');
}

// Валидация телефона
function validatePhone() {
    const val = phoneInp.value.trim();
    const regex = /^\+7[0-9]{10}$/;
    if (!val) {
        return setMessage('phone', false, 'Телефон обязателен');
    }
    if (!regex.test(val)) {
        return setMessage('phone', false, 'Формат: +71234567890');
    }
    return setMessage('phone', true, '');
}

// Валидация адреса отправления
function validateFrom() {
    const val = fromInp.value.trim();
    if (!val) {
        return setMessage('from', false, 'Укажите адрес отправления');
    }
    if (val.length < 3) {
        return setMessage('from', false, 'Адрес слишком короткий');
    }
    return setMessage('from', true, '');
}

// Валидация адреса назначения
function validateTo() {
    const val = toInp.value.trim();
    if (!val) {
        return setMessage('to', false, 'Укажите адрес назначения');
    }
    if (val.length < 3) {
        return setMessage('to', false, 'Адрес слишком короткий');
    }
    return setMessage('to', true, '');
}

// Валидация пассажиров (от 1 до 4)
function validatePassengers() {
    const val = passInp.value;
    if (val === '') {
        return setMessage('passengers', false, 'Укажите количество пассажиров');
    }
    const num = parseInt(val, 10);
    if (isNaN(num) || num < 1 || num > 4) {
        return setMessage('passengers', false, 'Число от 1 до 4');
    }
    return setMessage('passengers', true, '');
}

// Валидация времени
function validateTime() {
    const val = timeInp.value;
    if (!val) {
        return setMessage('time', false, 'Выберите время поездки');
    }
    return setMessage('time', true, '');
}

// Вешаем события
nameInp.addEventListener('input', validateName);
phoneInp.addEventListener('input', validatePhone);
fromInp.addEventListener('input', validateFrom);
toInp.addEventListener('input', validateTo);
passInp.addEventListener('input', validatePassengers);
timeInp.addEventListener('change', validateTime);

// Отправка формы такси
taxiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const isValid = validateName() && validatePhone() && 
                    validateFrom() && validateTo() && validatePassengers() && 
                    validateTime();
    
    if (isValid) {
        const resultHtml = `
            <div class="alert alert-success">
                <h5>Заказ такси успешно оформлен!</h5>
                <hr>
                <p><strong>Имя:</strong> ${nameInp.value.trim()}</p>
                <p><strong>Телефон:</strong> ${phoneInp.value.trim()}</p>
                <p><strong>Откуда:</strong> ${fromInp.value.trim()}</p>
                <p><strong>Куда:</strong> ${toInp.value.trim()}</p>
                <p><strong>Пассажиров:</strong> ${passInp.value}</p>
                <p><strong>Время:</strong> ${timeInp.value}</p>
                <p><strong>Пожелания:</strong> ${commentInp.value.trim() || 'Нет'}</p>
                <hr>
                <p class="mb-0 text-success fw-bold">Оператор свяжется с вами в ближайшее время для подтверждения!</p>
            </div>
        `;
        document.getElementById('orderResult').innerHTML = resultHtml;
        
        // Прокрутка к результату
        document.getElementById('resultBlock').scrollIntoView({ behavior: 'smooth' });
    } else {
        document.getElementById('orderResult').innerHTML = `
            <div class="alert alert-danger">
                Пожалуйста, исправьте ошибки в форме выше.
            </div>
        `;
    }
});

// ========== ФОРМА ОБРАТНОГО ЗВОНКА ==========
const oldCallbackForm = document.getElementById('callbackFormOld');
if (oldCallbackForm) {
    oldCallbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (oldCallbackForm.checkValidity()) {
            const name = oldCallbackForm.querySelector('input[name="name"]').value;
            const email = oldCallbackForm.querySelector('input[name="email"]').value;
            const phone = oldCallbackForm.querySelector('input[name="phone"]').value;
            const time = oldCallbackForm.querySelector('select').value;
            alert(`Заказ звонка принят!\n\nИмя: ${name}\nEmail: ${email}\nТелефон: ${phone}\nВремя звонка: ${time}\n\nМы перезвоним в указанное время.`);
            oldCallbackForm.reset();
            oldCallbackForm.querySelectorAll('.is-valid, .is-invalid').forEach(el => el.classList.remove('is-valid', 'is-invalid'));
        } else {
            oldCallbackForm.reportValidity();
        }
    });
}

// ========== ПУНКТ 5: изменение CSS стилей ==========
// 1. Смена фона формы обратного звонка
const changeBgBtn = document.getElementById('changeBgBtn');
const callbackSection = document.querySelector('.block1');
changeBgBtn.addEventListener('click', () => {
    callbackSection.classList.toggle('bg-highlight');
    changeBgBtn.textContent = callbackSection.classList.contains('bg-highlight') 
        ? 'Вернуть стандартный фон' 
        : 'Сменить фон формы звонка';
});

// 2. Скрыть/показать блок результата такси
const toggleResultBtn = document.getElementById('toggleResultBtn');
const resultBlock = document.getElementById('resultBlock');
toggleResultBtn.addEventListener('click', () => {
    if (resultBlock.style.display === 'none') {
        resultBlock.style.display = 'block';
        toggleResultBtn.textContent = 'Скрыть блок результата';
    } else {
        resultBlock.style.display = 'none';
        toggleResultBtn.textContent = 'Показать блок результата';
    }
});

// 3. Очистка формы такси
const resetFormBtn = document.getElementById('resetFormBtn');
resetFormBtn.addEventListener('click', () => {
    taxiForm.reset();
    // Сброс классов валидации
    const inputs = ['name', 'phone', 'from', 'to', 'passengers', 'time'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.classList.remove('is-valid', 'is-invalid');
        }
        const msgDiv = document.getElementById(id + 'Msg');
        if (msgDiv) {
            msgDiv.textContent = '';
            msgDiv.style.display = 'none';
        }
    });
    document.getElementById('orderResult').innerHTML = `
        <p class="text-muted text-center">Форма очищена. Можете оформить новый заказ.</p>
    `;
});

// Инициализация
document.querySelectorAll('.invalid-feedback').forEach(el => el.style.display = 'none');