// Data & State
let db = null;
let initialized = false;

// Global State
const state = {
    xp: parseInt(localStorage.getItem('sql_xp') || '0'),
    level: parseInt(localStorage.getItem('sql_level') || '1'),
    unlockedLessons: [0],
    completedLessons: []
};

try {
    const unl = localStorage.getItem('sql_unlocked');
    if (unl) state.unlockedLessons = JSON.parse(unl);

    const cmp = localStorage.getItem('sql_completed');
    if (cmp) state.completedLessons = JSON.parse(cmp);
} catch (e) {
    console.error("Local storage decode error. Resetting.", e);
}

function saveState() {
    localStorage.setItem('sql_xp', state.xp);
    localStorage.setItem('sql_level', state.level);
    localStorage.setItem('sql_unlocked', JSON.stringify(state.unlockedLessons));
    localStorage.setItem('sql_completed', JSON.stringify(state.completedLessons));
    updateStatsUI();
}

// Curriculum
const lessons = [
    {
        id: 0,
        title: "Введение в базы данных: Что такое ИС и БД",
        theory: `
            <p><strong>Информационная система (ИС)</strong> — это программа, которая хранит и обрабатывает информацию. Сердцем любой современной ИС является база данных.</p>
            <p><strong>База данных (БД)</strong> — это органично связанная структура для хранения данных. Без БД не работали бы ни социальные сети, ни банки.</p>
            <p>Сегодня мир генерирует огромное количество данных — это называется <strong>Big Data</strong>. Для работы с ними нужен язык <strong>SQL</strong>!</p>
        `,
        task: "Чтобы доказать, что вы готовы, напишите свой первый код: <code>SELECT 'Start';</code>",
        setupDB: `CREATE TABLE dummy(id INT);`,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values[0] && res[0].values[0][0] === 'Start';
        },
        hint: "Напишите: SELECT 'Start';"
    },
    {
        id: 1,
        title: "Структура таблиц и Типы данных",
        theory: `
            <p>В реляционных базах данные хранятся в <strong>таблицах</strong>.</p>
            <ul>
                <li><strong>Поля (столбцы)</strong> — это свойства (Имя, Возраст, Цена). Каждое поле имеет <strong>тип данных</strong> (TEXT, INTEGER, BOOLEAN).</li>
                <li><strong>Записи (строки)</strong> — это конкретные данные (например, карточка одного человека).</li>
            </ul>
            <p>У каждой таблицы есть уникальное поле — <strong>Первичный ключ (PRIMARY KEY)</strong> (обычно колонка <code>id</code>), которое не может повторяться и строго идентифицирует строку.</p>
        `,
        task: "Мы создали таблицу <code>employees</code>. Выведите все её данные (<code>SELECT * FROM employees;</code>), чтобы увидеть столбцы и типы.",
        setupDB: `
            CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER);
            INSERT INTO employees VALUES (1, 'Иван', 150000);
            INSERT INTO employees VALUES (2, 'Анна', 90000);
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].columns.length === 3 && res[0].values.length === 2;
        },
        hint: "Напишите: SELECT * FROM employees;"
    },
    {
        id: 2,
        title: "Проектирование таблиц и Связи",
        theory: `
            <p>При <strong>проектировании таблиц</strong> информацию логично разделяют на независимые сущности. Например: Авторы — отдельно, Книги — отдельно.</p>
            <p>Затем таблицы связывают между собой. Например, в книгах можно хранить ссылку на номер автора (<code>author_id</code>).</p>
        `,
        task: "Мы создали таблицы authors и books. Выберите все столбцы из таблицы <code>books</code>, чтобы увидеть, как книга привязана к автору.",
        setupDB: `
            CREATE TABLE authors(id INTEGER PRIMARY KEY, name TEXT);
            CREATE TABLE books(id INTEGER PRIMARY KEY, title TEXT, author_id INTEGER);
            INSERT INTO authors VALUES(1, 'Пушкин');
            INSERT INTO books VALUES(1, 'Евгений Онегин', 1);
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].columns.includes('author_id');
        },
        hint: "Выполните запрос: SELECT * FROM books;"
    },
    {
        id: 3,
        title: "Основы SQL: SELECT и FROM",
        theory: `
            <p>Чтобы получить данные, мы используем оператор <code>SELECT</code> и указываем таблицу через <code>FROM</code>.</p>
            <h3>Пример:</h3>
            <p><code>SELECT name, age FROM users;</code></p>
            <p>Если нужна сразу вся информация во всех столбцах, пишем просто <code>SELECT * FROM users;</code></p>
        `,
        task: "Давайте потренируемся: извлеките только столбцы <code>name</code> и <code>age</code> (именно в таком порядке) из таблицы <code>users</code>.",
        setupDB: `
            CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER, role TEXT);
            INSERT INTO users VALUES (1, 'Алиса', 25, 'Админ');
            INSERT INTO users VALUES (2, 'Боб', 22, 'Студент');
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].columns[0] === 'name' && res[0].columns[1] === 'age' && res[0].columns.length === 2;
        },
        hint: "Попробуйте так: SELECT name, age FROM users;"
    },
    {
        id: 4,
        title: "Работа с данными: Фильтрация (WHERE)",
        theory: `
            <p>Вы можете <strong>отфильтровать</strong> данные, добавляя в конце условие <code>WHERE</code>.</p>
            <p>Например: <code>SELECT * FROM users WHERE age > 20;</code></p>
            <p>Также можно комбинировать условия через AND и OR: <code>WHERE age > 20 AND role = 'Админ'</code>.</p>
        `,
        task: "Выберите всех пользователей из таблицы <code>users</code> (все столбцы), возраст которых <strong>строго больше 23</strong>.",
        setupDB: `
            CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INTEGER);
            INSERT INTO users VALUES (1, 'Алиса', 25);
            INSERT INTO users VALUES (2, 'Боб', 22);
            INSERT INTO users VALUES (3, 'Чарли', 28);
            INSERT INTO users VALUES (4, 'Дэвид', 18);
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && res[0].values[0][1] === 'Алиса';
        },
        hint: "Используйте запрос: SELECT * FROM users WHERE age > 23;"
    },
    {
        id: 5,
        title: "Работа с данными: Сортировка (ORDER BY)",
        theory: `
            <p>Вы можете <strong>сортировать</strong> результаты при помощи <code>ORDER BY имя_столбца</code>.</p>
            <p>Обязательно добавьте слово <code>DESC</code> в самый конец для сортировки по убыванию или <code>ASC</code> (обычно по умолчанию) для возрастания.</p>
            <p>Например: <code>SELECT * FROM products ORDER BY price DESC;</code></p>
        `,
        task: "Выведите все товары из таблицы <code>products</code>, отсортировав их по цене <strong>по убыванию</strong> (сначала самые дорогие).",
        setupDB: `
            CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
            INSERT INTO products VALUES (1, 'Ноутбук', 1000);
            INSERT INTO products VALUES (2, 'Мышь', 20);
            INSERT INTO products VALUES (3, 'Клавиатура', 50);
            INSERT INTO products VALUES (4, 'Монитор', 300);
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values[0][2] === 1000 && res[0].values[3][2] === 20;
        },
        hint: "В конце запроса добавьте: ORDER BY price DESC"
    },
    {
        id: 6,
        title: "Добавление записей: INSERT INTO",
        theory: `
            <p>Чтобы добавить совершенно новые данные в базу, применяют оператор <code>INSERT INTO</code>.</p>
            <h3>Синтаксис:</h3>
            <p><code>INSERT INTO таблица (столбец1, столбец2) VALUES (значение1, значение2);</code></p>
        `,
        task: "Добавьте в таблицу <code>users</code> (в столбцы id, name) нового сотрудника: id = 5, name = 'Максим'. Затем выведите таблицу (через <code>SELECT * FROM users;</code>).",
        setupDB: `
            CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
            INSERT INTO users VALUES (1, 'Алиса');
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            if (res[0].values.length < 2) return false;
            return res[0].values[1][1] === 'Максим';
        },
        hint: "Сделайте так: INSERT INTO users (id, name) VALUES (5, 'Максим'); SELECT * FROM users;"
    },
    {
        id: 7,
        title: "Изменение записей: UPDATE",
        theory: `
            <p>Чтобы изменить уже существующие данные, используйте оператор <code>UPDATE</code>.</p>
            <h3>Синтаксис:</h3>
            <p><code>UPDATE таблица SET столбец = новое_значение WHERE условие;</code></p>
            <p><strong>Осторожно!</strong> Если забыть написать условие WHERE, случайно обновятся вообще все строки в таблице.</p>
        `,
        task: "Повысьте зарплату (столбец salary) сотруднику с <code>id = 1</code> до 200000. В конце сделайте проверку (<code>SELECT * FROM employees;</code>).",
        setupDB: `
            CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER);
            INSERT INTO employees VALUES (1, 'Иван', 150000);
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values[0][2] === 200000;
        },
        hint: "Сначала UPDATE employees SET salary = 200000 WHERE id = 1; А затем выполните выборку: SELECT * FROM employees;"
    },
    {
        id: 8,
        title: "Удаление записей: DELETE",
        theory: `
            <p>Для удаления строк из базы безопасно используется <code>DELETE</code>.</p>
            <h3>Синтаксис:</h3>
            <p><code>DELETE FROM таблица WHERE условие;</code></p>
            <p>Как и в случае с UPDATE, никогда не забывайте про WHERE!</p>
        `,
        task: "Удалите сотрудника с <code>id = 2</code> из таблицы <code>employees</code>. И выведите то, что осталось (<code>SELECT * FROM employees;</code>).",
        setupDB: `
            CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT);
            INSERT INTO employees VALUES (1, 'Иван');
            INSERT INTO employees VALUES (2, 'Уволенный');
            INSERT INTO employees VALUES (3, 'Анна');
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && res[0].values[0][0] !== 2 && res[0].values[1][0] !== 2;
        },
        hint: "Сначала DELETE FROM employees WHERE id = 2; Затем проверьте: SELECT * FROM employees;"
    },
    {
        id: 9,
        title: "Создание таблиц: CREATE TABLE",
        theory: `
            <p>База данных начинается с таблиц. Для их создания используется <code>CREATE TABLE</code>.</p>
            <h3>Синтаксис:</h3>
            <p><code>CREATE TABLE имя (поле1 ТИП, поле2 ТИП);</code></p>
            <p>Например: <code>CREATE TABLE users (id INTEGER, name TEXT);</code></p>
        `,
        task: "Давайте побыть архитекторами. Создайте таблицу <code>students</code> с двумя полями: <code>id INTEGER PRIMARY KEY</code> и <code>name TEXT</code>. Затем выведите всю таблицу, чтобы убедиться, что она создана пустой.",
        setupDB: ``,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].columns.includes('name') && res[0].columns.includes('id');
        },
        hint: "Сначала CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT); Затем SELECT * FROM students;"
    },
    {
        id: 10,
        title: "Практика: Полный цикл",
        theory: `
            <p>Теперь соберем все знания вместе от создания до аналитики!</p>
            <p>Этап 1: Создание структуры. Этап 2: Наполнение данными. Этап 3: Выборка.</p>
        `,
        task: "Самостоятельная работа: мы уже создали для вас таблицу. Вам нужно добавить нового клиента (id=1, name='Анна'), затем вывести таблицу, отсортировав её по id.",
        setupDB: `CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);`,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 1 && res[0].values[0][1] === 'Анна';
        },
        hint: "Сначала добавьте строку: INSERT INTO customers (id, name) VALUES (1, 'Анна'); А затем: SELECT * FROM customers ORDER BY id;"
    },
    {
        id: 11,
        title: "Практика: Аналитические задачи",
        theory: `
            <p>Анализ реальных данных — это выборка по вашим уникальным условиям и правильная сортировка.</p>
            <p>Чаще всего в бизнесе именно так ищут данные. Например: найди мне всех должников или самые популярные товары в категории.</p>
        `,
        task: "Поиск информации: в таблице <code>orders</code>(id, price, status) найдите все заказы со стоимостью (price) <strong>строго больше 100</strong>. Выведите только их, отсортировав от самых дорогих к дешевым.",
        setupDB: `
            CREATE TABLE orders (id INTEGER PRIMARY KEY, price INTEGER, status TEXT);
            INSERT INTO orders VALUES (1, 50, 'Completed');
            INSERT INTO orders VALUES (2, 200, 'Pending');
            INSERT INTO orders VALUES (3, 150, 'Completed');
            INSERT INTO orders VALUES (4, 10, 'Failed');
        `,
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && res[0].values[0][1] === 200 && res[0].values[1][1] === 150;
        },
        hint: "Конструкция: SELECT * FROM orders WHERE price > 100 ORDER BY price DESC;"
    }
];

let currentLesson = null;
let currentCourseList = lessons;

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    lucide.createIcons();
    updateStatsUI();
    renderPath();

    if (!state.unlockedLessons.includes("adv_0")) state.unlockedLessons.push("adv_0");
    if (!state.unlockedLessons.includes("prac_0")) state.unlockedLessons.push("prac_0");

    // Nav bindings
    document.getElementById('nav-path-basic').onclick = () => { currentCourseList = lessons; switchView('view-path'); };
    document.getElementById('nav-path-adv').onclick = () => { currentCourseList = advancedLessons; switchView('view-path'); };
    document.getElementById('nav-path-prac').onclick = () => { currentCourseList = practiceLessons; switchView('view-path'); };
    document.getElementById('nav-profile').onclick = () => switchView('view-profile');

    document.getElementById('btn-back').onclick = () => switchView('view-path');
    document.getElementById('btn-reset').onclick = resetProgress;

    // Load SQL.js
    const sqlPromise = initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
    });
    const SQL = await sqlPromise;
    window.SQL = SQL;
    initialized = true;

    // Run Button
    document.getElementById('btn-run').onclick = runQuery;

    // Continue Button
    document.getElementById('btn-continue').onclick = finishLesson;
    document.getElementById('btn-finish-lesson').onclick = () => {
        document.getElementById('celebration-overlay').classList.add('hidden');
        switchView('view-path');
    };
});

function switchView(viewId) {
    document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
    document.getElementById(viewId).classList.remove('hidden');

    // update active nav
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    if (viewId === 'view-path') {
        if (currentCourseList === lessons) document.getElementById('nav-path-basic').classList.add('active');
        else if (currentCourseList === advancedLessons) document.getElementById('nav-path-adv').classList.add('active');
        else if (currentCourseList === practiceLessons) document.getElementById('nav-path-prac').classList.add('active');
        renderPath();
    }
    if (viewId === 'view-profile') {
        document.getElementById('nav-profile').classList.add('active');
        document.getElementById('profile-xp').innerText = state.xp;
        document.getElementById('profile-lessons').innerText = state.completedLessons.length;
    }
}

function updateStatsUI() {
    state.level = Math.floor(state.xp / 50) + 1;
    document.getElementById('user-xp').innerText = state.xp + ' XP';
    document.getElementById('user-lvl').innerText = 'Ур ' + state.level;
}

function renderPath() {
    const container = document.getElementById('path-container');
    container.innerHTML = '';

    currentCourseList.forEach((lesson, index) => {
        const isUnlocked = state.unlockedLessons.includes(lesson.id);
        const isCompleted = state.completedLessons.includes(lesson.id);

        const node = document.createElement('div');
        node.className = 'path-node';

        let icon = isCompleted ? 'check' : (isUnlocked ? 'star' : 'lock');
        let classes = 'node-btn';
        if (isCompleted) classes += ' completed';
        else if (isUnlocked) classes += ' unlocked';

        node.innerHTML = `
            <button class="${classes}" onclick="${isUnlocked ? "startLesson('" + lesson.id + "')" : ''}">
                <i data-lucide="${icon}"></i>
            </button>
            <div class="node-title">${lesson.title}</div>
        `;
        container.appendChild(node);
    });
    lucide.createIcons();
}

function startLesson(id) {
    if (!initialized) {
        alert("Инициализация базы данных... Пожалуйста подождите секунду.");
        return;
    }
    currentLesson = currentCourseList.find(l => l.id == id);

    // Reset DB
    if (db) db.close();
    db = new window.SQL.Database();
    db.run(currentLesson.setupDB);

    // Setup UI
    document.getElementById('lesson-title').innerText = currentLesson.title;
    document.getElementById('lesson-content').innerHTML = currentLesson.theory;
    document.getElementById('lesson-task-text').innerHTML = currentLesson.task;
    document.getElementById('sql-editor').value = '';
    document.getElementById('results-container').innerHTML = '<div class="empty-state">Выполните запрос, чтобы увидеть результаты.</div>';

    // Reset Footer
    const footer = document.getElementById('lesson-footer');
    footer.className = 'lesson-footer hidden';
    document.getElementById('ai-mentor').classList.add('hidden');
    document.getElementById('lesson-progress').style.width = '0%';

    switchView('view-lesson');
}

function runQuery() {
    if (!currentLesson || !db) return;

    const query = document.getElementById('sql-editor').value.trim();
    if (!query) return;

    const resContainer = document.getElementById('results-container');
    const footer = document.getElementById('lesson-footer');
    const aiMentor = document.getElementById('ai-mentor');
    const mentorTxt = document.getElementById('mentor-text');

    try {
        const results = db.exec(query);
        renderResults(results);

        const isCorrect = currentLesson.validate(results);

        footer.classList.remove('hidden');
        if (isCorrect) {
            footer.className = 'lesson-footer success';
            document.getElementById('feedback-title').innerText = "Супер!";
            document.getElementById('feedback-desc').innerText = "Вы написали правильный запрос.";
            document.getElementById('feedback-icon').innerHTML = '<i data-lucide="check-circle"></i>';
            document.getElementById('lesson-progress').style.width = '100%';
            aiMentor.classList.add('hidden');
            document.getElementById('btn-continue').classList.remove('hidden');
        } else {
            footer.className = 'lesson-footer error';
            document.getElementById('feedback-title').innerText = "Пока не совсем точно";
            document.getElementById('feedback-desc').innerText = "Вывод не совпадает с тем, что ожидается. Попробуйте снова.";
            document.getElementById('feedback-icon').innerHTML = '<i data-lucide="x-circle"></i>';
            // Show mentor
            aiMentor.classList.remove('hidden');
            mentorTxt.innerText = "Подсказка: " + currentLesson.hint;
            document.querySelector('.practice-panel').classList.add('shake');
            setTimeout(() => document.querySelector('.practice-panel').classList.remove('shake'), 400);
            document.getElementById('btn-continue').classList.add('hidden');
        }
    } catch (err) {
        resContainer.innerHTML = `< div style = "color:var(--error); font-family:var(--font-code); padding:10px;" > Ошибка: ${err.message}</div > `;
        footer.classList.remove('hidden');
        footer.className = 'lesson-footer error';
        document.getElementById('feedback-title').innerText = "Синтаксическая ошибка";
        document.getElementById('feedback-desc').innerText = "Проверьте ваш SQL код.";
        document.getElementById('feedback-icon').innerHTML = '<i data-lucide="alert-triangle"></i>';

        aiMentor.classList.remove('hidden');
        mentorTxt.innerText = "Похоже у вас синтаксическая ошибка! Проверьте правильность написания.";
        document.getElementById('btn-continue').classList.add('hidden');
    }
    lucide.createIcons();
}

function renderResults(results) {
    const container = document.getElementById('results-container');
    if (!results || results.length === 0) {
        container.innerHTML = '<div>Запрос не вернул результатов.</div>';
        return;
    }

    const res = results[0];
    let html = '<table class="sql-results"><thead><tr>';
    res.columns.forEach(col => {
        html += `<th>${col}</th>`;
    });
    html += '</tr></thead><tbody>';

    res.values.forEach(row => {
        html += '<tr>';
        row.forEach(val => {
            html += `<td>${val}</td>`;
        });
        html += '</tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

function finishLesson() {
    if (!state.completedLessons.includes(currentLesson.id)) {
        state.completedLessons.push(currentLesson.id);
        state.xp += 10;

        // Unlock next
        const idx = currentCourseList.findIndex(l => l.id == currentLesson.id);
        if (idx >= 0 && idx + 1 < currentCourseList.length) {
            const nextId = currentCourseList[idx + 1].id;
            if (!state.unlockedLessons.includes(nextId)) {
                state.unlockedLessons.push(nextId);
            }
        }

        saveState();
        renderPath();

        // Show celebration
        document.getElementById('celebration-overlay').classList.remove('hidden');
    } else {
        switchView('view-path');
    }
}

function resetProgress() {
    if (confirm("Вы уверены, что хотите сбросить весь прогресс?")) {
        localStorage.removeItem('sql_xp');
        localStorage.removeItem('sql_level');
        localStorage.removeItem('sql_unlocked');
        localStorage.removeItem('sql_completed');
        location.reload();
    }
}
