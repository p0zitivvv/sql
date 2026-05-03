const advancedLessons = [
    {
        id: "adv_0",
        title: "SQL AND",
        theory: `
            <p>Оператор <code>AND</code> используется для фильтрации записей, которые удовлетворяют сразу нескольким условиям одновременно.</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM customers WHERE country = 'Spain' AND city = 'Madrid';</code></p>
        `,
        task: "Найдите заказы (orders) с ценой (price) > 50 И (AND) статусом 'Paid'.",
        setupDB: "CREATE TABLE orders(price INT, status TEXT); INSERT INTO orders VALUES(100,'Paid'),(40,'Paid'),(200,'Pending');",
        validate: (res) => res && res[0].values.length === 1 && res[0].values[0][0] === 100,
        hint: "SELECT * FROM orders WHERE price > 50 AND status = 'Paid';"
    },
    {
        id: "adv_1",
        title: "SQL OR",
        theory: `
            <p>Оператор <code>OR</code> выводит записи, если истинно хотя бы одно из указанных условий.</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM customers WHERE city = 'Berlin' OR city = 'Madrid';</code></p>
        `,
        task: "Найдите заказы с ценой > 100 ИЛИ (OR) статусом 'Failed'.",
        setupDB: "CREATE TABLE orders(price INT, status TEXT); INSERT INTO orders VALUES(150,'Paid'),(40,'Failed'),(50,'Pending');",
        validate: (res) => res && res[0].values.length === 2,
        hint: "SELECT * FROM orders WHERE price > 100 OR status = 'Failed';"
    },
    {
        id: "adv_2",
        title: "SQL NOT",
        theory: `
            <p>Оператор <code>NOT</code> выводит запись, если условие НЕ истинно (является ложным).</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM customers WHERE NOT country = 'Germany';</code></p>
        `,
        task: "Найдите всех пользователей, статус которых НЕ 'Banned' (используйте NOT).",
        setupDB: "CREATE TABLE users(name TEXT, status TEXT); INSERT INTO users VALUES('Иван','Active'),('Анна','Banned');",
        validate: (res) => res && res[0].values.length === 1 && res[0].values[0][0] === 'Иван',
        hint: "SELECT * FROM users WHERE NOT status = 'Banned';"
    },
    {
        id: "adv_3",
        title: "SQL Null Values",
        theory: `
            <p>Поле со значением NULL — это поле без значения (пустое). Для поиска таких полей используются операторы <code>IS NULL</code> и <code>IS NOT NULL</code>.</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM customers WHERE address IS NULL;</code></p>
        `,
        task: "Выберите все записи из `clients`, где email неизвестен (IS NULL).",
        setupDB: "CREATE TABLE clients(name TEXT, email TEXT); INSERT INTO clients VALUES('Иван', NULL),('Анна','a@a.ru');",
        validate: (res) => res && res[0].values.length === 1 && res[0].values[0][0] === 'Иван',
        hint: "SELECT * FROM clients WHERE email IS NULL;"
    },
    {
        id: "adv_4",
        title: "SQL Select Top (LIMIT)",
        theory: `
            <p>В некоторых СУБД (например SQL Server) для ограничения вывода используется <code>SELECT TOP X</code>. В SQLite, MySQL и PostgreSQL для этого пишут <code>LIMIT</code> в конце запроса.</p>
            <h3>Пример (SQLite):</h3>
            <p><code>SELECT * FROM customers LIMIT 3;</code></p>
        `,
        task: "Сделайте выборку и ограничьте её всего двумя первыми строками с помощью LIMIT 2.",
        setupDB: "CREATE TABLE items(id INT); INSERT INTO items VALUES(1),(2),(3),(4);",
        validate: (res) => res && res[0].values.length === 2,
        hint: "SELECT * FROM items LIMIT 2;"
    },
    {
        id: "adv_5",
        title: "SQL Aggregate Functions",
        theory: `
            <p>Агрегатные функции выполняют операции над множеством значений и всегда возвращают одно итоговое число (например сумму, или количество).</p>
            <h3>Пример:</h3>
            <p><code>SELECT COUNT(*), SUM(price) FROM products;</code></p>
        `,
        task: "Просто напишите SELECT 'Понятно', чтобы перейти к их изучению.",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'Понятно',
        hint: "SELECT 'Понятно';"
    },
    {
        id: "adv_6",
        title: "SQL Min()",
        theory: `
            <p>Функция <code>MIN()</code> возвращает самое маленькое значение среди выбранного столбца.</p>
            <h3>Пример:</h3>
            <p><code>SELECT MIN(price) FROM products;</code></p>
        `,
        task: "Найдите минимальную цену (price) в таблице <code>products</code>.",
        setupDB: "CREATE TABLE products(price INT); INSERT INTO products VALUES(10),(50),(5);",
        validate: (res) => res && res[0].values[0][0] === 5,
        hint: "SELECT MIN(price) FROM products;"
    },
    {
        id: "adv_7",
        title: "SQL Max()",
        theory: `
            <p>Функция <code>MAX()</code> возвращает самое крупное (максимальное) значение в столбце.</p>
            <h3>Пример:</h3>
            <p><code>SELECT MAX(price) FROM products;</code></p>
        `,
        task: "Найдите максимальную цену (price) в таблице <code>products</code>.",
        setupDB: "CREATE TABLE products(price INT); INSERT INTO products VALUES(10),(50),(5);",
        validate: (res) => res && res[0].values[0][0] === 50,
        hint: "SELECT MAX(price) FROM products;"
    },
    {
        id: "adv_8",
        title: "SQL Count()",
        theory: `
            <p>Функция <code>COUNT()</code> подсчитывает количество строк, соответствующих критериям запроса.</p>
            <h3>Пример:</h3>
            <p><code>SELECT COUNT(product_id) FROM products WHERE price > 20;</code></p>
        `,
        task: "Подсчитайте, сколько всего строк в таблице <code>users</code> (используйте COUNT(*)).",
        setupDB: "CREATE TABLE users(name TEXT); INSERT INTO users VALUES('А'),('Б'),('В'),('Г');",
        validate: (res) => res && res[0].values[0][0] === 4,
        hint: "SELECT COUNT(*) FROM users;"
    },
    {
        id: "adv_9",
        title: "SQL Sum()",
        theory: `
            <p>Функция <code>SUM()</code> возвращает общую сумму значений в числовом столбце.</p>
            <h3>Пример:</h3>
            <p><code>SELECT SUM(quantity) FROM order_details;</code></p>
        `,
        task: "Посчитайте сумму всех зарплат (salary) в таблице <code>employees</code>.",
        setupDB: "CREATE TABLE employees(salary INT); INSERT INTO employees VALUES(100),(200),(300);",
        validate: (res) => res && res[0].values[0][0] === 600,
        hint: "SELECT SUM(salary) FROM employees;"
    },
    {
        id: "adv_10",
        title: "SQL Avg()",
        theory: `
            <p>Функция <code>AVG()</code> вычисляет среднее арифметическое значение указанного числового столбца.</p>
            <h3>Пример:</h3>
            <p><code>SELECT AVG(price) FROM products;</code></p>
        `,
        task: "Узнайте среднюю цену (price) из таблицы <code>goods</code>.",
        setupDB: "CREATE TABLE goods(price INT); INSERT INTO goods VALUES(10),(20),(30);",
        validate: (res) => res && res[0].values[0][0] === 20,
        hint: "SELECT AVG(price) FROM goods;"
    },
    {
        id: "adv_11",
        title: "SQL Like",
        theory: `
            <p>Оператор <code>LIKE</code> используется в WHERE для поиска по заданному шаблону в тексте. Знак <code>%</code> означает любую последовательность из нуля или более символов.</p>
            <h3>Пример (имена на 'А'):</h3>
            <p><code>SELECT * FROM users WHERE name LIKE 'A%';</code></p>
        `,
        task: "Найдите всех пользователей, чье имя (name) начинается с буквы 'А' (LIKE 'А%').",
        setupDB: "CREATE TABLE users(name TEXT); INSERT INTO users VALUES('Алексей'),('Анна'),('Иван');",
        validate: (res) => res && res[0].values.length === 2,
        hint: "SELECT * FROM users WHERE name LIKE 'А%';"
    },
    {
        id: "adv_12",
        title: "SQL Wildcards",
        theory: `
            <p>Метасимволы (Wildcards) заменяют другие символы в LIKE. Кроме <code>%</code>, существует знак <code>_</code> (подчеркивание), который заменяет <strong>ровно один</strong> любой символ.</p>
            <h3>Пример (имена из 3 букв, начинающиеся с B):</h3>
            <p><code>SELECT * FROM customers WHERE city LIKE 'B__';</code></p>
        `,
        task: "Найдите имена, которые состоят ровно из трех букв и начинаются на 'М' (M__).",
        setupDB: "CREATE TABLE users(name TEXT); INSERT INTO users VALUES('Мая'),('Максим'),('Мэр');",
        validate: (res) => res && res[0] && res[0].values.length === 2,
        hint: "SELECT * FROM users WHERE name LIKE 'М__';"
    },
    {
        id: "adv_13",
        title: "SQL In",
        theory: `
            <p>Оператор <code>IN</code> позволяет указать список значений для проверки (это удобная замена множественным OR).</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM customers WHERE country IN ('Germany', 'France', 'UK');</code></p>
        `,
        task: "Выберите статус 'Paid' или 'Failed' из таблицы <code>orders</code> с помощью IN.",
        setupDB: "CREATE TABLE orders(status TEXT); INSERT INTO orders VALUES('Paid'),('Pending'),('Failed');",
        validate: (res) => res && res[0].values.length === 2 && !res[0].values.flat().includes('Pending'),
        hint: "SELECT * FROM orders WHERE status IN ('Paid', 'Failed');"
    },
    {
        id: "adv_14",
        title: "SQL Between",
        theory: `
            <p>Оператор <code>BETWEEN</code> выбирает значения в заданном диапазоне (от и до включительно). Работает с числами, текстом и датами.</p>
            <h3>Пример:</h3>
            <p><code>SELECT * FROM products WHERE price BETWEEN 10 AND 20;</code></p>
        `,
        task: "Узнайте товары с ценой от 10 до 20 (price BETWEEN 10 AND 20).",
        setupDB: "CREATE TABLE products(price INT); INSERT INTO products VALUES(5),(15),(20),(25);",
        validate: (res) => res && res[0].values.length === 2,
        hint: "SELECT * FROM products WHERE price BETWEEN 10 AND 20;"
    },
    {
        id: "adv_15",
        title: "SQL Aliases",
        theory: `
            <p>Алиасы или псевдонимы (<code>AS</code>) дают таблицам или столбцам временные имена, делая вывод более читаемым.</p>
            <h3>Пример:</h3>
            <p><code>SELECT customer_name AS customer, contact_name AS contact FROM customers;</code></p>
        `,
        task: "Выберите поле <code>id</code> из таблицы <code>users</code> и назовите его <code>user_id</code>.",
        setupDB: "CREATE TABLE users(id INT); INSERT INTO users VALUES(1);",
        validate: (res) => res && res[0].columns[0] === 'user_id',
        hint: "SELECT id AS user_id FROM users;"
    },
    {
        id: "adv_16",
        title: "SQL Joins",
        theory: `
            <p>В реальных проектах данные хранятся в разных таблицах. Предложение <code>JOIN</code> используется для объединения строк из двух и более таблиц на основе общего связного столбца.</p>
            <h3>Пример:</h3>
            <p><code>SELECT table1.col, table2.col FROM table1 JOIN table2 ON table1.id = table2.id;</code></p>
        `,
        task: "Напишите: SELECT 'Понятно', чтобы узнать о видах JOIN подробно.",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'Понятно',
        hint: "SELECT 'Понятно';"
    },
    {
        id: "adv_17",
        title: "SQL Inner Join",
        theory: `
            <p><code>INNER JOIN</code> возвращает только те строки, для которых есть совпадения в <strong>обеих</strong> объединяемых таблицах.</p>
            <h3>Пример:</h3>
            <p><code>SELECT orders.id, customers.name FROM orders INNER JOIN customers ON orders.customer_id = customers.id;</code></p>
        `,
        task: "Объедините `users` и `orders` по правилу `users.id = orders.u_id`.",
        setupDB: "CREATE TABLE users(id INT, name TEXT); CREATE TABLE orders(u_id INT, sum INT); INSERT INTO users VALUES(1,'А'),(2,'Б'); INSERT INTO orders VALUES(1,100);",
        validate: (res) => res && res[0].values.length === 1 && res[0].columns.length === 4,
        hint: "SELECT * FROM users INNER JOIN orders ON users.id = orders.u_id;"
    },
    {
        id: "adv_18",
        title: "SQL Left Join",
        theory: `
            <p><code>LEFT JOIN</code> возвращает <strong>все строки левой таблицы</strong>, даже если в правой нет совпадений (тогда выводятся NULL).</p>
            <h3>Пример:</h3>
            <p><code>SELECT customers.name, orders.id FROM customers LEFT JOIN orders ON customers.id = orders.customer_id;</code></p>
        `,
        task: "Сделайте LEFT JOIN таблицы `orders` к таблице `users` (связь: users.id = orders.u_id).",
        setupDB: "CREATE TABLE users(id INT, name TEXT); CREATE TABLE orders(u_id INT, sum INT); INSERT INTO users VALUES(1,'А'),(2,'Б'); INSERT INTO orders VALUES(1,100);",
        validate: (res) => res && res[0].values.length === 2 && res[0].values[1].includes(null),
        hint: "SELECT * FROM users LEFT JOIN orders ON users.id = orders.u_id;"
    },
    {
        id: "adv_19",
        title: "SQL Right Join",
        theory: `
            <p><code>RIGHT JOIN</code> аналогичен LEFT JOIN, но оставляет гарантированно все записи <strong>правой</strong> таблицы.</p>
            <h3>Внимание:</h3>
            <p>В некоторых СУБД (например, старых версиях SQLite) он не встроен напрямую.</p>
        `,
        task: "Проверка понимания: напишите `SELECT 'Правый JOIN';`",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'Правый JOIN',
        hint: "SELECT 'Правый JOIN';"
    },
    {
        id: "adv_20",
        title: "SQL Full Join",
        theory: `
            <p><code>FULL OUTER JOIN</code> возвращает все строки, когда есть совпадение как в левой, так и в правой таблице. Возвращает огромные выборки (смесь LEFT и RIGHT).</p>
            <h3>Пример:</h3>
            <p><code>SELECT c.name, o.id FROM customers c FULL OUTER JOIN orders o ON c.id=o.id;</code></p>
        `,
        task: "Напишите `SELECT 'Полный JOIN';` (в SQLite часто эмулируется через LEFT JOIN + UNION).",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'Полный JOIN',
        hint: "SELECT 'Полный JOIN';"
    },
    {
        id: "adv_21",
        title: "SQL Self Join",
        theory: `
            <p><code>Self Join</code> — это когда вы объединяете таблицу саму с собой! Для этого нужно использовать разные алиасы (t1, t2).</p>
            <h3>Пример (ищем совпадения в одном городе):</h3>
            <p><code>SELECT a.name, b.name, a.city FROM users a, users b WHERE a.id != b.id AND a.city = b.city;</code></p>
        `,
        task: "Сделайте INNER JOIN таблицы `staff a` с таблицей `staff b` по условию `a.id = b.id` (учебный абстрактный пример).",
        setupDB: "CREATE TABLE staff(id INT, name TEXT); INSERT INTO staff VALUES(1,'А');",
        validate: (res) => res && res[0].columns.length === 4,
        hint: "SELECT * FROM staff a INNER JOIN staff b ON a.id = b.id;"
    },
    {
        id: "adv_22",
        title: "SQL Union",
        theory: `
            <p>Оператор <code>UNION</code> применяется для склеивания столбца из двух и более команд SELECT. По умолчанию удаляет все дубликаты.</p>
            <h3>Пример:</h3>
            <p><code>SELECT city FROM customers UNION SELECT city FROM suppliers;</code></p>
        `,
        task: "Склейте уникальные имена (name) из таблиц `t1` и `t2`.",
        setupDB: "CREATE TABLE t1(name TEXT); CREATE TABLE t2(name TEXT); INSERT INTO t1 VALUES('Иван'); INSERT INTO t2 VALUES('Иван'),('Анна');",
        validate: (res) => res && res[0].values.length === 2,
        hint: "SELECT name FROM t1 UNION SELECT name FROM t2;"
    },
    {
        id: "adv_23",
        title: "SQL Union All",
        theory: `
            <p>Если вам нужно объединить результаты запросов, но <strong>сохранить дублирующиеся строки</strong>, используйте <code>UNION ALL</code>.</p>
            <h3>Пример:</h3>
            <p><code>SELECT city FROM customers UNION ALL SELECT city FROM suppliers;</code></p>
        `,
        task: "Склейте имена (name) из таблиц `t1` и `t2`, оставив дубликаты (используйте UNION ALL). Вы получите 3 строки.",
        setupDB: "CREATE TABLE t1(name TEXT); CREATE TABLE t2(name TEXT); INSERT INTO t1 VALUES('Иван'); INSERT INTO t2 VALUES('Иван'),('Анна');",
        validate: (res) => res && res[0].values.length === 3,
        hint: "SELECT name FROM t1 UNION ALL SELECT name FROM t2;"
    },
    {
        id: "adv_24",
        title: "SQL Group By",
        theory: `
            <p>Оператор <code>GROUP BY</code> группирует строки с одинаковыми значениями в итоговые строки. Почти всегда используется с агрегатными функциями `+ `(COUNT, MAX, MIN, SUM, AVG).</p>
            <h3>Пример:</h3>
            <p><code>SELECT country, COUNT(customer_id) FROM customers GROUP BY country;</code></p>
        `,
        task: "Сгруппируйте таблицу <code>users</code> по параметру <code>role</code>. Выведите <code>role</code> и <code>COUNT(name)</code>.",
        setupDB: "CREATE TABLE users(name TEXT, role TEXT); INSERT INTO users VALUES('А','Admin'),('Б','Admin'),('В','User');",
        validate: (res) => res && res[0].values.length === 2 && res[0].values[0].length === 2,
        hint: "SELECT role, COUNT(name) FROM users GROUP BY role;"
    },
    {
        id: "adv_25",
        title: "SQL Having",
        theory: `
            <p>Так как ключевое слово <code>WHERE</code> нельзя использовать вместе с агрегатными функциями, был добавлен оператор <code>HAVING</code>. Это фильтр после группировки.</p>
            <h3>Пример:</h3>
            <p><code>SELECT country, COUNT(customer_id) FROM customers GROUP BY country HAVING COUNT(customer_id) > 5;</code></p>
        `,
        task: "Из прошлого примера выведите ту роль, в которой `COUNT(name) > 1` (нужно GROUP BY ... HAVING ...).",
        setupDB: "CREATE TABLE users(name TEXT, role TEXT); INSERT INTO users VALUES('А','Admin'),('Б','Admin'),('В','User');",
        validate: (res) => res && res[0].values.length === 1 && res[0].values[0][0] === 'Admin',
        hint: "SELECT role, COUNT(name) FROM users GROUP BY role HAVING COUNT(name) > 1;"
    },
    {
        id: "adv_26",
        title: "SQL Exists",
        theory: `
            <p>Оператор <code>EXISTS</code> используется для проверки существования любой записи во вложенном подзапросе (возвращает TRUE/FALSE).</p>
            <h3>Пример:</h3>
            <p><code>SELECT name FROM suppliers WHERE EXISTS (SELECT product_name FROM products WHERE products.supplier_id = suppliers.id AND price < 20);</code></p>
        `,
        task: "Напишите точный запрос: `SELECT * FROM a WHERE EXISTS (SELECT 1 FROM b);`.",
        setupDB: "CREATE TABLE a(id INT); CREATE TABLE b(id INT); INSERT INTO a VALUES(10); INSERT INTO b VALUES(1);",
        validate: (res) => res && res[0].values.length === 1,
        hint: "SELECT * FROM a WHERE EXISTS (SELECT 1 FROM b);"
    },
    {
        id: "adv_27",
        title: "SQL Any / All",
        theory: `
            <p>Операторы <code>ANY</code> и <code>ALL</code> позволяют выполнить сравнение одиночного значения со всеми значениями, возвращаемыми подзапросом.</p>
            <h3>Пример (ALL - больше всех из списка):</h3>
            <p><code>SELECT name FROM products WHERE price > ALL (SELECT price FROM old_products);</code></p>
        `,
        task: "Напишите SELECT 'ALL / ANY';",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'ALL / ANY',
        hint: "SELECT 'ALL / ANY';"
    },
    {
        id: "adv_28",
        title: "SQL Select Into",
        theory: `
            <p>Выражение <code>SELECT INTO</code> копирует данные из одной таблицы в <strong>новую</strong> таблицу.</p>
            <h3>Пример:</h3>
            <p><code>SELECT * INTO customers_backup FROM customers;</code></p>
        `,
        task: "Напишите SELECT 'ОК';",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'ОК',
        hint: "SELECT 'ОК';"
    },
    {
        id: "adv_29",
        title: "SQL Insert Into Select",
        theory: `
            <p>Если таблица уже создана, используется <code>INSERT INTO ... SELECT</code> для переноса данных из одной таблицы в другую.</p>
            <h3>Пример:</h3>
            <p><code>INSERT INTO customers_backup SELECT * FROM customers;</code></p>
        `,
        task: "Перенесите все из таблицы <code>logs</code> в таблицу <code>archive</code>: `INSERT INTO archive SELECT * FROM logs;`, а затем сделайте `SELECT * FROM archive;`.",
        setupDB: "CREATE TABLE logs(msg TEXT); INSERT INTO logs VALUES('Error'); CREATE TABLE archive(msg TEXT);",
        validate: (res) => res && res[0].values.length === 1 && res[0].values[0][0] === 'Error',
        hint: "INSERT INTO archive SELECT * FROM logs; SELECT * FROM archive;"
    },
    {
        id: "adv_30",
        title: "SQL Case",
        theory: `
            <p>Выражение <code>CASE</code> проходит по условиям и возвращает значение <strong>прямо в выборке</strong>, подобно If-Then-Else.</p>
            <h3>Пример:</h3>
            <p><code>SELECT name, CASE WHEN qty > 10 THEN 'Много' ELSE 'Мало' END FROM stock;</code></p>
        `,
        task: "Используйте `SELECT id, CASE WHEN id=1 THEN 'Один' ELSE 'Много' END FROM data;`",
        setupDB: "CREATE TABLE data(id INT); INSERT INTO data VALUES(1),(5);",
        validate: (res) => res && res[0].values[0][1] === 'Один' && res[0].values[1][1] === 'Много',
        hint: "SELECT id, CASE WHEN id=1 THEN 'Один' ELSE 'Много' END FROM data;"
    },
    {
        id: "adv_31",
        title: "SQL Null Functions",
        theory: `
            <p>Если мы умножаем число на NULL, результат всегда NULL. Чтобы подменить пустые значения на лету, используют `+ ` (в разных СУБД) ` + ` <code>IFNULL()</code>, <code>ISNULL()</code> или <code>COALESCE()</code>.</p>
            <h3>Пример (COALESCE выведет первое НЕ-NULL значение):</h3>
            <p><code>SELECT COALESCE(phone, 'Нет номера') FROM customers;</code></p>
        `,
        task: "Сделайте `SELECT COALESCE(name, 'Без имени') FROM users;`",
        setupDB: "CREATE TABLE users(name TEXT); INSERT INTO users VALUES('Иван'),(NULL);",
        validate: (res) => res && res[0].values[1][0] === 'Без имени',
        hint: "SELECT COALESCE(name, 'Без имени') FROM users;"
    },
    {
        id: "adv_32",
        title: "SQL Stored Procedures",
        theory: `
            <p><strong>Хранимые процедуры</strong> (Stored Procedures) — это подготовленные SQL-коды, которые можно сохранить в базе данных и вызывать повторно как функции: <code>EXEC myProcess</code>.</p>
            <h3>Пример (MS SQL):</h3>
            <p><code>CREATE PROCEDURE SelectAllCustomers AS SELECT * FROM Customers;</code></p>
        `,
        task: "Поскольку SQLite не поддерживает хранение процедур, напишите `SELECT 'Процедура';` для подтверждения.",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 'Процедура',
        hint: "SELECT 'Процедура';"
    },
    {
        id: "adv_33",
        title: "SQL Comments",
        theory: `
            <p>Комментарии используются для пояснения SQL-запросов и игнорируются при выполнении.</p>
            <h3>Пример (однострочный и многострочный):</h3>
            <p><code>SELECT * FROM users; -- Это комментарий</code></p>
            <p><code>/* Это<br>многострочный<br>комментарий */</code></p>
        `,
        task: "Напишите <code>SELECT 1; -- Это единица</code>",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 1,
        hint: "SELECT 1; -- Мой комментарий"
    },
    {
        id: "adv_34",
        title: "SQL Operators",
        theory: `
            <p>В SQL множество операторов:<br>
            • Арифметические: <code>+ - * / %</code><br>
            • Сравнения: <code>= > < >= <= <></code><br>
            • Побитовые логические операции...</p>
            <h3>Пример:</h3>
            <p><code>SELECT 10 * 5 AS mlt;</code></p>
        `,
        task: "Сделайте математическую операцию: умножьте 10 на 5 прямо в SELECT: `SELECT 10 * 5 AS mlt;`",
        setupDB: "CREATE TABLE dummy(id INT);",
        validate: (res) => res && res[0].values[0][0] === 50,
        hint: "SELECT 10 * 5 AS mlt;"
    }
];
