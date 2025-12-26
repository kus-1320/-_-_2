    let currentUser = null;

    // Функция переключения экранов
    function showView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
        if (viewId === 'lkView') renderStatements();
    }

    // РЕГИСТРАЦИЯ
    function register() {
        const user = {
            fio: document.getElementById('regFio').value,
            phone: document.getElementById('regPhone').value,
            email: document.getElementById('regEmail').value,
            login: document.getElementById('regLog').value,
            pass: document.getElementById('regPass').value
        };

        if (!user.login || !user.pass) return alert("Заполните логин и пароль");

        let users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.login === user.login)) return alert("Логин занят");

        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        alert("Регистрация успешна!");
        showView('loginView');
    }

    // АВТОРИЗАЦИЯ
    function login() {
        const log = document.getElementById('loginLog').value;
        const pass = document.getElementById('passLog').value;
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.login === log && u.pass === pass);

        if (user) {
            currentUser = user;
            document.getElementById('welcomeText').innerText = `Заявления: ${user.fio}`;
            showView('lkView');
        } else {
            alert("Неверный логин или пароль");
        }
    }

    // СОЗДАНИЕ ЗАЯВЛЕНИЯ
    function createStatement() {
        const statement = {
            userLogin: currentUser.login,
            car: document.getElementById('carNum').value,
            desc: document.getElementById('violationDesc').value,
            status: 'новое'
        };

        if (!statement.car || !statement.desc) return alert("Заполните все поля");

        let statements = JSON.parse(localStorage.getItem('statements') || '[]');
        statements.push(statement);
        localStorage.setItem('statements', JSON.stringify(statements));

        alert("Заявление сохранено!");
        showView('lkView');
    }

    // ВЫВОД ЗАЯВЛЕНИЙ
    function renderStatements() {
        const list = document.getElementById('statementsList');
        const statements = JSON.parse(localStorage.getItem('statements') || '[]');
        const myStatements = statements.filter(s => s.userLogin === currentUser.login);

        list.innerHTML = myStatements.length ? '' : '<p>У вас пока нет заявлений.</p>';
        myStatements.forEach(s => {
            list.innerHTML += `
                <div class="statement-item">
                    <b>Авто:</b> ${s.car}<br>
                    <b>Суть:</b> ${s.desc}<br>
                    <b>Статус:</b> <span class="status">${s.status}</span>
                </div>`;
        });
    }

    function logout() {
        currentUser = null;
        showView('loginView');
    }
