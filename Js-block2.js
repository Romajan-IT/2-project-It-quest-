document.addEventListener('DOMContentLoaded', () => {
    const questionTextElement = document.getElementById('question-text');
    const optionsWrapper = document.querySelector('.options-wrapper');
    const optionsList = document.querySelector('.options-list');
    const answerDisplay = document.getElementById('answer-display');
    const button = document.getElementById('myButton');
    let totalScore = 0;
    
    // Структура вопросов:
    // question_template: строка с '___' для пропуска
    // correct_answer: правильный вариант ответа
    // options: массив всех вариантов (включая правильный)
    const questionsData = [
        {
            question_template: "Во втором поколении компьютеров электронные лампы заменили ________ -это уменьшило размеры устройств, снизило энергопотребление и повысило надёжность.",
            correct_answer: "Транзистор",
            options: ["Транзистор", "Интегральная микросхема", "Микропроцессор", "Тиристор"]
        },
        {
            question_template: "Технологической основой третьего поколения для ЭВМ стали ______: на одном кремниевом кристалле размещаются сотни и тысячи транзисторов.",
            correct_answer: "Интегральная микросхема",
            options: ["Оптопара", "Магнитный сердечник", "Вакуумная трубка", "Интегральная микросхема"]
        },
        {
            question_template: "В 1971 году Intel выпустила первый _______ — Intel 4004, объединивший основные функции ЦП на одном кристалле, что стало началом компактных персональных компьютеров.",
            correct_answer: "Микропроцессор",
            options: ["Операционный усилитель", "Аналого‑цифровой преобразователь", "Регистр сдвига", "Микропроцессор"]
        },
        {
            question_template:"Первым коммерчески успешным персональным компьютером с графическим интерфейсом и мышью, выпущенным в 1984 году, стал ____________, разработанный Apple",
            correct_answer:"Macintosh",
            options:["Apple II","IBM PC","Altair 8800","Macintosh"]
        }
    ];

    let currentQuestionIndex = 0;
    let correctAnswer = ''; // Сохраняем правильный ответ для текущего вопроса

    // Функция для перемешивания массива (чтобы варианты ответа были в случайном порядке)
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]]; // Swap
        }
        return array;
    }

    // Функции для управления видимостью кнопки завершения
    function showCompletionButton() {
        if (button) {
            button.style.display = 'block';
        }
    }

    function hideCompletionButton() {
        if (button) {
            button.style.display = 'none';
        }
    }

    // Функция для отображения текущего вопроса
    function displayQuestion() {
        const currentQuestionData = questionsData[currentQuestionIndex];
        correctAnswer = currentQuestionData.correct_answer;

        // Формируем текст вопроса с подчеркиваниями
        questionTextElement.innerHTML = currentQuestionData.question_template.replace('___', '<span class="placeholder">___</span>');

        // Перемешиваем варианты и отображаем их
        const shuffledOptions = shuffleArray([...currentQuestionData.options]); // Создаем копию, чтобы не менять оригинал
        optionsList.innerHTML = ''; // Очищаем предыдущие варианты
        optionsWrapper.classList.remove('open'); // Сворачиваем блок вариантов
        answerDisplay.textContent = '';
        answerDisplay.classList.remove('visible', 'correct', 'incorrect'); // Сбрасываем классы ответа

        shuffledOptions.forEach(optionText => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('option-item');
            optionElement.textContent = optionText;
            optionElement.addEventListener('click', () => handleOptionClick(optionText));
            optionsList.appendChild(optionElement);
        });
    }

    //Функция обработки клика на вопрос (открытие/закрытие вариантов)
    function handleQuestionClick() {
        optionsWrapper.classList.toggle('open');
    }

    // Функция обработки выбора варианта ответа
function handleOptionClick(selectedOption) {
    const isCorrect = (selectedOption === correctAnswer);

    if (isCorrect) {
        totalScore++; // Увеличиваем счётчик
    }

    answerDisplay.textContent = isCorrect ? "Правильно!" : `Неверно! Правильный ответ: ${correctAnswer}`;
    answerDisplay.classList.add('visible', isCorrect ? 'correct' : 'incorrect');

    optionsWrapper.classList.remove('open');

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questionsData.length) {
            displayQuestion();
            hideCompletionButton();
        } else {
            questionTextElement.textContent = "Вопросы закончились";
            optionsWrapper.style.display = 'none';
            answerDisplay.textContent = `Спасибо за ответы! Ваш результат: ${totalScore}/${questionsData.length} баллов`;
            answerDisplay.classList.add('visible', 'correct');
            showCompletionButton();
            // Сохраняем баллы блока 2
            localStorage.setItem('block2Score', totalScore);
        }
    }, 2000);
}

    // Добавляем обработчик клика на сам текст вопроса
    questionTextElement.addEventListener('click', handleQuestionClick);

    // Инициализация: отображаем первый вопрос при загрузке страницы
    displayQuestion();
    hideCompletionButton(); // Изначально скрываем кнопку
});
