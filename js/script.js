(function() {
    // Смена темы
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        if (document.body.classList.contains('dark')) {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    });

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        themeIcon.className = 'fas fa-sun';
    }

    // Авторизация
    let currentUser = null;
    const authBtn = document.getElementById('authBtn');
    const profileLink = document.getElementById('profileLink');
    const authModal = document.getElementById('authModal');
    const closeModal = document.getElementById('closeModal');
    const authToggle = document.getElementById('authToggle');
    const authTitle = document.getElementById('authTitle');
    const nameGroup = document.getElementById('nameGroup');
    const authSubmitBtn = document.getElementById('authSubmitBtn');
    const authEmail = document.getElementById('authEmail');
    const authPassword = document.getElementById('authPassword');
    const regName = document.getElementById('regName');

    function loadUser() {
        const userJson = sessionStorage.getItem('currentUser');
        if (userJson) {
            currentUser = JSON.parse(userJson);
            updateUIForUser();
        }
    }

    function saveUser(user) {
        currentUser = user;
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            sessionStorage.removeItem('currentUser');
        }
        updateUIForUser();
    }

    function updateUIForUser() {
        if (currentUser) {
            authBtn.style.display = 'none';
            profileLink.style.display = 'inline-block';
            profileLink.textContent = currentUser.name || 'Профиль';
        } else {
            authBtn.style.display = 'inline-block';
            profileLink.style.display = 'none';
        }
    }

    function register(name, email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.email === email)) {
            alert('Пользователь с таким email уже существует');
            return false;
        }
        users.push({ name, email, password });
        localStorage.setItem('users', JSON.stringify(users));
        saveUser({ name, email });
        authModal.classList.remove('active');
        return true;
    }

    function login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            alert('Неверный email или пароль');
            return false;
        }
        saveUser({ name: user.name, email: user.email });
        authModal.classList.remove('active');
        return true;
    }

    window.logout = function() {
        saveUser(null);
        alert('Вы вышли');
        location.reload();
    };

    authBtn.addEventListener('click', (e) => {
        e.preventDefault();
        authModal.classList.add('active');
        authTitle.textContent = 'Вход';
        nameGroup.style.display = 'none';
        authSubmitBtn.textContent = 'Войти';
        authToggle.textContent = 'Нет аккаунта? Зарегистрироваться';
        authEmail.value = '';
        authPassword.value = '';
        regName.value = '';
    });

    closeModal.addEventListener('click', () => {
        authModal.classList.remove('active');
    });

    authToggle.addEventListener('click', () => {
        if (nameGroup.style.display === 'none') {
            authTitle.textContent = 'Регистрация';
            nameGroup.style.display = 'block';
            authSubmitBtn.textContent = 'Зарегистрироваться';
            authToggle.textContent = 'Уже есть аккаунт? Войти';
        } else {
            authTitle.textContent = 'Вход';
            nameGroup.style.display = 'none';
            authSubmitBtn.textContent = 'Войти';
            authToggle.textContent = 'Нет аккаунта? Зарегистрироваться';
        }
    });

    window.handleAuthSubmit = function() {
        const email = authEmail.value;
        const password = authPassword.value;
        const isLogin = nameGroup.style.display === 'none';
        if (isLogin) {
            login(email, password);
        } else {
            const name = regName.value;
            if (!name) {
                alert('Введите имя');
                return;
            }
            register(name, email, password);
        }
    };

    profileLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert(`Вы вошли как ${currentUser.name}`);
    });

    // Форма обратной связи
    document.getElementById('callbackForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо за заявку! Мы свяжемся с вами в ближайшее время.');
        e.target.reset();
    });

    loadUser();
    // Горизонтальная прокрутка для каруселей
document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
    const container = wrapper.querySelector('.carousel-container');
    const track = container.querySelector('.carousel-track');
    const prevBtn = wrapper.querySelector('.prev');
    const nextBtn = wrapper.querySelector('.next');

    if (!container || !track || !prevBtn || !nextBtn) return;

    const scrollAmount = () => {
        // Прокручиваем на ширину одной карточки + gap
        const card = track.querySelector('.example-card');
        if (!card) return 300; // fallback
        const cardStyle = getComputedStyle(card);
        const cardWidth = card.offsetWidth;
        const gap = parseInt(getComputedStyle(track).gap) || 20;
        return cardWidth + gap;
    };

    prevBtn.addEventListener('click', () => {
        container.scrollBy({ left: -scrollAmount(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
        container.scrollBy({ left: scrollAmount(), behavior: 'smooth' });
    });
});
})();