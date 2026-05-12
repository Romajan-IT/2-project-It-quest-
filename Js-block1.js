let totalScore = 0;

document.addEventListener('DOMContentLoaded', () => {
    const progressBarFill = document.querySelector('.progress-bar-fill');
    const taskItems = document.querySelectorAll('.task-item');
    const totalTasks = taskItems.length;
    let completedTasks = 0;

    // Правильные ответы (data-task-id)
    const correctAnswers = [1, 7, 9, 12, 13, 14];

    // Элементы для переключения вопросов
    const questionsContainer = document.getElementById('questions-container');
    const changeQuestionBtn = document.getElementById('change-question-btn');
    const questionBlocks = document.querySelectorAll('.question-block');

    // Текущий активный вопрос
    let currentIndex = 0;

    function updateTaskProgressBar() {
        const progressPercentage = (completedTasks / totalTasks) * 100;
        if (progressBarFill) {
            progressBarFill.style.width = `${progressPercentage}%`;
        }
    }

    // Восстанавливаем состояния чекбоксов из localStorage при загрузке страницы
    taskItems.forEach(taskItem => {
        const checkbox = taskItem.querySelector('input[type="checkbox"]');
        const taskId = parseInt(taskItem.getAttribute('data-task-id'));
        const savedState = localStorage.getItem(`task_${taskId}`);

        if (savedState === 'true') {
            checkbox.checked = true;
            completedTasks++;
            taskItem.classList.add('completed');
            if (correctAnswers.includes(taskId)) {
                totalScore++;
            }
        }
    });

    taskItems.forEach(taskItem => {
        const checkbox = taskItem.querySelector('input[type="checkbox"]');
        const taskId = parseInt(taskItem.getAttribute('data-task-id'));

        checkbox.addEventListener('change', (event) => {
            if (event.target.checked) {
                completedTasks++;
                taskItem.classList.add('completed');
                if (correctAnswers.includes(taskId)) {
                    totalScore++;
                }
            } else {
                completedTasks--;
                taskItem.classList.remove('completed');
                if (correctAnswers.includes(taskId)) {
                    totalScore--;
                }
            }
            updateTaskProgressBar();

            // Сохраняем состояние чекбокса в localStorage при каждом изменении
            localStorage.setItem(`task_${taskId}`, event.target.checked);
        });
    });

    updateTaskProgressBar();

    // Функция для смены вопроса (с циклом — после последнего вопроса возвращаемся к первому)
    function changeQuestion() {
        // Скрываем текущий активный блок
        questionBlocks[currentIndex].classList.remove('active');

        // Увеличиваем индекс
        currentIndex++;

        // Если достигли последнего вопроса, сбрасываем индекс на 0 (начинаем заново)
        if (currentIndex >= questionBlocks.length) {
            currentIndex = 0;
            
        }

        // Показываем следующий (или первый) блок
        questionBlocks[currentIndex].classList.add('active');
    }

    // Привязываем обработчик к кнопке, если она существует
    if (changeQuestionBtn) {
        changeQuestionBtn.addEventListener('click', changeQuestion);
    } else {
        console.error('Кнопка переключения вопросов не найдена!');
    }

    // Сохраняем баллы блока 1 при выходе со страницы
    window.addEventListener('beforeunload', () => {
        localStorage.setItem('block1Score', totalScore);
    });
});
