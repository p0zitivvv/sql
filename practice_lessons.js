const practiceLessons = [
    {
        id: "prac_0",
        title: "Миссия 1: Архитектор БД",
        theory: `
            <h3>Сценарий:</h3>
            <p>Вы только что устроились в стартап. Нужно спроектировать первую таблицу для хранения пользователей.</p>
            <h3>Условие:</h3>
            <p>Создайте таблицу <code>users</code> с двумя полями: <code>id INT PRIMARY KEY</code> и <code>email TEXT</code>.</p>
        `,
        task: "Напишите CREATE TABLE, а вторым запросом выведите данные (SELECT * FROM users;), чтобы система могла проверить наличие столбцов.",
        setupDB: "",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].columns.includes('email') && res[0].columns.includes('id');
        },
        hint: "CREATE TABLE users (id INT PRIMARY KEY, email TEXT); SELECT * FROM users;"
    },
    {
        id: "prac_1",
        title: "Миссия 2: Первые клиенты",
        theory: `
            <h3>Сценарий:</h3>
            <p>Таблица <code>users</code> (id, email) создана отделом архитектуры. Теперь вам передали листок с первыми клиентами, которых надо срочно занести в базу!</p>
            <h3>Условие:</h3>
            <p>Добавьте две любые записи в таблицу <code>users</code>.</p>
        `,
        task: "Используйте <code>INSERT INTO</code> дважды, а потом сделайте чек: <code>SELECT * FROM users;</code>",
        setupDB: "CREATE TABLE users(id INT, email TEXT);",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length >= 2;
        },
        hint: "INSERT INTO users VALUES(1, 'a@a.com'); INSERT INTO users VALUES(2, 'b@b.com'); SELECT * FROM users;"
    },
    {
        id: "prac_2",
        title: "Миссия 3: Похититель данных",
        theory: `
            <h3>Сценарий:</h3>
            <p>База данных магазина была слита хакерами. Мы успели забанить их, но нужно понять масштаб утечки!</p>
            <h3>Условие:</h3>
            <p>В таблице <code>logs</code> (ip_address, action, time) найдите все действия, где <code>action = 'Download'</code>.</p>
        `,
        task: "Выведите все строки хакеров.",
        setupDB: "CREATE TABLE logs(ip_address TEXT, action TEXT, time TEXT); INSERT INTO logs VALUES('192.168.0.1','Download','12:00'),('192.168.0.2','Login','12:01'),('192.168.0.3','Download','12:05');",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && !res[0].values.flat().includes('Login');
        },
        hint: "SELECT * FROM logs WHERE action = 'Download';"
    },
    {
        id: "prac_3",
        title: "Миссия 4: Очистка мусора",
        theory: `
            <h3>Сценарий:</h3>
            <p>Стажер случайно импортировал тестовые товары в боевую базу. Их цена равна нулю.</p>
            <h3>Условие:</h3>
            <p>Удалите из таблицы <code>inventory</code> (item, price) все строки, где <code>price = 0</code>.</p>
        `,
        task: "Используйте команду DELETE, а затем выведите оставшуюся таблицу.",
        setupDB: "CREATE TABLE inventory(item TEXT, price INT); INSERT INTO inventory VALUES('Phone', 500),('TestItem', 0),('Laptop', 1000),('Bug', 0);",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && res[0].values[0][1] !== 0 && res[0].values[1][1] !== 0;
        },
        hint: "DELETE FROM inventory WHERE price = 0; SELECT * FROM inventory;"
    },
    {
        id: "prac_4",
        title: "Миссия 5: Черная Пятница",
        theory: `
            <h3>Сценарий:</h3>
            <p>Через час начинается распродажа! Директор просит скинуть цену на все товары категории 'Shoes' до 1500.</p>
            <h3>Условие:</h3>
            <p>Обновите таблицу <code>sneakers</code> (name, category, price), установив <code>price = 1500</code> для <code>category = 'Shoes'</code>.</p>
        `,
        task: "Используйте UPDATE, а потом выберите все данные, чтобы проверить результат.",
        setupDB: "CREATE TABLE sneakers(name TEXT, category TEXT, price INT); INSERT INTO sneakers VALUES('Nike','Shoes',3000),('Adidas','Shoes',2500),('Socks','Accessory',500);",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values[0][2] === 1500 && res[0].values[1][2] === 1500 && res[0].values[2][2] === 500;
        },
        hint: "UPDATE sneakers SET price = 1500 WHERE category = 'Shoes'; SELECT * FROM sneakers;"
    },
    {
        id: "prac_5",
        title: "Миссия 6: Топ-менеджмент",
        theory: `
            <h3>Сценарий:</h3>
            <p>HR отделу нужно узнать самую высокую зарплату (salary) в отделе 'IT' для таблицы <code>employees</code>.</p>
            <h3>Условие:</h3>
            <p>Используйте агрегатную функцию и фильтрацию!</p>
        `,
        task: "Выведите самую высокую зарплату среди сотрудников IT.",
        setupDB: "CREATE TABLE employees(id INT, dept TEXT, salary INT); INSERT INTO employees VALUES(1,'IT',100000),(2,'IT',150000),(3,'HR',200000);",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 1 && res[0].values[0][0] === 150000;
        },
        hint: "SELECT MAX(salary) FROM employees WHERE dept = 'IT';"
    },
    {
        id: "prac_6",
        title: "Миссия 7: Поисковик",
        theory: `
            <h3>Сценарий:</h3>
            <p>Клиент звонит в поддержку магазина и говорит, что купил штуковину, в названии которой точно было слово 'Pro'. Больше он ничего не помнит.</p>
            <h3>Условие:</h3>
            <p>В таблице <code>catalog</code> найдите все товары, название которых <strong>заканчивается</strong> на 'Pro' (используя <code>LIKE</code>).</p>
        `,
        task: "Выведите отфильтрованный каталог.",
        setupDB: "CREATE TABLE catalog(name TEXT); INSERT INTO catalog VALUES('iPhone 15 Pro'),('MacBook Air'),('iPad Pro'),('Galaxy S23');",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 2 && !res[0].values.flat().includes('MacBook Air');
        },
        hint: "SELECT * FROM catalog WHERE name LIKE '%Pro';"
    },
    {
        id: "prac_7",
        title: "Миссия 8: Слияние корпораций",
        theory: `
            <h3>Сценарий:</h3>
            <p>Наш банк купил другой банк. Нужно выслать письма всем клиентам из ОБЕИХ баз.</p>
            <h3>Условие:</h3>
            <p>У вас есть таблицы <code>bank_a</code> (email TEXT) и <code>bank_b</code> (email TEXT). Объедините их запросы.</p>
        `,
        task: "Используйте полное объединение без дубликатов (UNION).",
        setupDB: "CREATE TABLE bank_a(email TEXT); CREATE TABLE bank_b(email TEXT); INSERT INTO bank_a VALUES('a@a.com'),('both@a.com'); INSERT INTO bank_b VALUES('b@b.com'),('both@a.com');",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 3; // a, b, both
        },
        hint: "SELECT email FROM bank_a UNION SELECT email FROM bank_b;"
    },
    {
        id: "prac_8",
        title: "Миссия 9: Аналитик Маркетплейса",
        theory: `
            <h3>Сценарий:</h3>
            <p>Маркетплейсу нужно выплатить комиссию продавцам. Но только тем, кто продал больше 2-х товаров!</p>
            <h3>Условие:</h3>
            <p>Таблица <code>sales</code> (seller_id INT, product TEXT). Сгруппируйте по продавцу и оставьте только тех, у кого <code>COUNT(product) > 2</code>.</p>
        `,
        task: "Выведите seller_id и кількість проданих (COUNT), используя GROUP BY и HAVING.",
        setupDB: "CREATE TABLE sales(seller_id INT, product TEXT); INSERT INTO sales VALUES(1,'A'),(1,'B'),(1,'C'),(2,'D'),(2,'E');",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 1 && res[0].values[0][0] === 1 && res[0].values[0][1] === 3;
        },
        hint: "SELECT seller_id, COUNT(product) FROM sales GROUP BY seller_id HAVING COUNT(product) > 2;"
    },
    {
        id: "prac_9",
        title: "Миссия 10: Сводка",
        theory: `
            <h3>Сценарий:</h3>
            <p>Специальная миссия с JOIN! Вам нужно выгрузить имена клиентов и сумму их покупок списком.</p>
            <h3>Условие:</h3>
            <p>У вас есть <code>clients(id, name)</code> и <code>receipts(client_id, total)</code>. Напишите <code>INNER JOIN</code>.</p>
        `,
        task: "Объедините клиентов с их чеками по совпадению client.id = receipts.client_id.",
        setupDB: "CREATE TABLE clients(id INT, name TEXT); CREATE TABLE receipts(client_id INT, total INT); INSERT INTO clients VALUES(1,'Алиса'),(2,'Боб'); INSERT INTO receipts VALUES(1,5000);",
        validate: (res) => {
            if (!res || res.length === 0) return false;
            return res[0].values.length === 1 && res[0].values[0].includes('Алиса') && res[0].values[0].includes(5000);
        },
        hint: "SELECT * FROM clients INNER JOIN receipts ON clients.id = receipts.client_id;"
    }
];
