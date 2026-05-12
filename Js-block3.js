let totalScore = 0;

const correctAnswers = {
    1: [1],
    2: [1],
    3: [2],
    4: [1]
};

const questions = [
    {
        id: 1,
        text: 'Какое из этих устройств является наиболее распространённым способом физического хранения больших объёмов данных в современных компьютерах и игровых консолях?',
        options: ['Дискета (Floppy Disk)', 'Жёсткий диск (HDD) или Твердотельный накопитель (SSD)', 'Оптический диск (CD/DVD)', 'Магнитная лента'],
        image: '/icons/1 вопрос.jpeg',
        imageAlt: ''
    },
    {
        id: 2,
        text: 'Как в робототехнике и ИИ называется процесс, при котором машина имитирует человеческое восприятие, например, «видя» препятствия с помощью камеры?',
        options: [
            'Цифровой звук',
            'Компьютерное зрение (Computer Vision)',
            'Текстовый анализ',
            'Облачное хранение'
        ],
        image: '/icons/2 вопрос.jpeg',
        imageAlt: ''
    },
    {
        id: 3,
        text: 'Какой из этих символов в адресной строке браузера чаще всего сигнализирует о том, что соединение с сайтом зашифровано и безопасно?',
        options: [
            'Красный восклицательный знак',
            'Иконка перечёркнутого замка',
            'Иконка закрытого замочка',
            'Знак вопроса'
        ],
        image: '/icons/3 вопрос.jpeg',
        imageAlt: ''
    },
    {
        id: 4,
        text: 'Как называется тип взаимодействия с устройством, при котором управление происходит с помощью касаний пальцами экрана, а не мыши или клавиатуры?',
        options: ['Голосовое управление', 'Мультитач (Multi-touch) / Сенсорный интерфейс', 'Печатный ввод', 'Дистанционное управление'],
        image: '/icons/4 вопрос.jpeg',
        imageAlt: ''
    }
];

let currentQuestionId = 1;

// Обработчик кнопки «СЛЕДУЮЩИЙ ВОПРОС»
document.getElementById('next-btn').addEventListener('click', function () {
    currentQuestionId++;

    if (currentQuestionId > questions.length) {
        currentQuestionId = questions.length;
        document.getElementById('myButton-2').style.display = 'block';
        // Сохраняем баллы блока 3
        localStorage.setItem('block3Score', totalScore);
    } else {
        renderQuestion();
        document.getElementById('myButton-2').style.display = 'none';
    }
});

// Начальная отрисовка первого вопроса
renderQuestion();

// Функция отрисовки текущего вопроса и изображения
function renderQuestion() {
    const questionBlock = document.getElementById('block-question');
    const imageElement = document.getElementById('quiz-image');
    const question = questions.find(q => q.id === currentQuestionId);

    // Отрисовка вопроса
    questionBlock.innerHTML = `
        <div class="question" data-id="${question.id}">
            ${question.text}
        </div>
        <div class="answers" data-id="${question.id}">
            ${question.options.map((option, index) => `
                <label class="option-label">
                    <input type="checkbox" name="answer${question.id}" value="${option}" id="option-${question.id}-${index}">
            <span>${option}</span>
                </label>
            `).join('')}
        </div>
    `;

    // Установка изображения и альтернативного текста
    imageElement.src = question.image;
    imageElement.alt = question.imageAlt;

    // Добавляем обработчики событий для чекбоксов
    const checkboxes = questionBlock.querySelectorAll('input[type="checkbox"]');

    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', function () {
            const label = this.closest('.option-label');
            if (this.checked) {
                label.classList.add('checked');
                // Проверяем, правильный ли выбран вариант
                if (correctAnswers[currentQuestionId]?.includes(index)) {
                    totalScore++;
                }
            } else {
                label.classList.remove('checked');
                // Убираем балл, если сняли отметку с правильного варианта
                if (correctAnswers[currentQuestionId]?.includes(index)) {
                    totalScore--;
                }
            }
        });
    });
}
