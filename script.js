let currentUser = null;
let users = {};
let movies = [];
let currentMovieId = null;
let ratingMovieId = null;
let reviewMovieId = null;

const grid = document.getElementById('movies-grid');
const emptyState = document.getElementById('empty-state');
const totalCount = document.getElementById('total-count');
const filmsCount = document.getElementById('films-count');
const seriesCount = document.getElementById('series-count');
const watchedCount = document.getElementById('watched-count');
const wantCount = document.getElementById('want-count');

const searchInput = document.getElementById('search-input');
const filterType = document.getElementById('filter-type');
const filterStatus = document.getElementById('filter-status');
const filterGenre = document.getElementById('filter-genre');
const filterYear = document.getElementById('filter-year');
const filterCountry = document.getElementById('filter-country');
const sortBy = document.getElementById('sort-by');
const clearFiltersBtn = document.getElementById('clear-filters');

const mainPage = document.getElementById('main-page');
const detailPage = document.getElementById('detail-page');
const movieDetail = document.getElementById('movie-detail');
const backToMainBtn = document.getElementById('back-to-main');

const loginModal = document.getElementById('login-modal');
const loginModalClose = document.getElementById('login-modal-close');
const loginModalCancel = document.getElementById('login-modal-cancel');
const loginForm = document.getElementById('login-form');
const loginUsername = document.getElementById('login-username');
const loginPassword = document.getElementById('login-password');

const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const userNameDisplay = document.getElementById('user-name-display');

const ratingModal = document.getElementById('rating-modal');
const ratingModalClose = document.getElementById('rating-modal-close');
const ratingModalCancel = document.getElementById('rating-modal-cancel');
const ratingModalSave = document.getElementById('rating-modal-save');
const ratingStars = document.getElementById('rating-stars');
const ratingValueDisplay = document.getElementById('rating-value-display');
let selectedRating = 0;

const reviewModal = document.getElementById('review-modal');
const reviewModalClose = document.getElementById('review-modal-close');
const reviewModalCancel = document.getElementById('review-modal-cancel');
const reviewForm = document.getElementById('review-form');
const reviewText = document.getElementById('review-text');

// ===== БУРГЕР МЕНЮ =====
const burgerBtn = document.getElementById('burger-btn');
const burgerMobile = document.getElementById('burger-btn-mobile');
const sidebar = document.getElementById('sidebar');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    burgerBtn.classList.toggle('active');
}

burgerBtn.addEventListener('click', toggleSidebar);
burgerMobile.addEventListener('click', toggleSidebar);

document.addEventListener('click', function(e) {
    if (window.innerWidth <= 1024) {
        if (!sidebar.contains(e.target) && !burgerBtn.contains(e.target) && !burgerMobile.contains(e.target)) {
            sidebar.classList.remove('open');
            burgerBtn.classList.remove('active');
        }
    }
});

// Обновляем имя пользователя в сайдбаре
function updateSidebarUser() {
    const userNameDisplay = document.getElementById('sidebar-user-name');
    if (userNameDisplay) {
        if (currentUser) {
            userNameDisplay.textContent = currentUser.username;
        } else {
            userNameDisplay.textContent = 'Войти';
        }
    }
}

function getPlaceholderImage(title, type) {
    var colors = ['#1a3a5a', '#3a2a5a', '#5a1a3a', '#1a4a3a', '#4a3a1a', '#2a4a6a', '#6a2a4a', '#4a2a6a', '#2a5a4a', '#5a4a2a', '#1a5a7a', '#7a1a5a', '#5a1a7a', '#1a6a5a', '#6a5a1a'];
    var hash = 0;
    for (var i = 0; i < title.length; i++) {
        hash = title.charCodeAt(i) + ((hash << 5) - hash);
    }
    var color = colors[Math.abs(hash) % colors.length];
    var emoji = type === 'film' ? '🎬' : '📺';
    return 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">' +
            '<rect width="300" height="450" fill="' + color + '"/>' +
            '<text x="150" y="200" font-family="Arial" font-size="64" text-anchor="middle" fill="rgba(255,255,255,0.3)">' + emoji + '</text>' +
            '<text x="150" y="260" font-family="Arial" font-size="18" text-anchor="middle" fill="rgba(255,255,255,0.6)">' + title.substring(0, 20) + '</text>' +
            '<text x="150" y="290" font-family="Arial" font-size="14" text-anchor="middle" fill="rgba(255,255,255,0.4)">' + (type === 'film' ? 'Фильм' : 'Сериал') + '</text>' +
        '</svg>'
    );
}

function getDefaultMovies() {
    return [
        { id: 1, title: 'Начало', year: 2010, director: 'Кристофер Нолан', genre: 'Фантастика', type: 'film', country: 'США, Великобритания', isRussian: false, rating: null, poster: 'images/1.jpg', description: 'Кобб — талантливый вор, лучший в опасном искусстве извлечения: он крадет ценные секреты из глубин подсознания во время сна, когда человеческий разум наиболее уязвим. Его уникальные навыки делают его ценным игроком в мире корпорального шпионажа, но также превращают в беглеца, оторванного от семьи. Кобб получает последний шанс вернуть свою жизнь: вместо привычного извлечения он должен совершить невозможное — внедрение идеи в подсознание человека. Для этого ему собирается команда профессионалов, каждый из которых — лучший в своей области. Миссия кажется невыполнимой, но награда стоит риска: Кобб сможет вернуться к своим детям. Фильм поражает зрителя многослойностью сюжета, визуальными эффектами и глубокими философскими вопросами о природе реальности, времени и памяти. Гениальная музыка Ханса Циммера и блестящий актерский ансамбль делают «Начало» одним из самых знаковых фильмов XXI века.', actors: ['Леонардо ДиКаприо', 'Джозеф Гордон-Левитт', 'Эллен Пейдж', 'Том Харди', 'Киллиан Мёрфи', 'Марион Котийяр'], duration: '148 мин.', ageRating: '16+', reviews: [] },
        { id: 2, title: 'Матрица', year: 1999, director: 'Лана Вачовски, Лилли Вачовски', genre: 'Фантастика', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/2.jpg', description: 'Томас Андерсон ведёт двойную жизнь: днём он — обычный программист в крупной корпорации, ночью — хакер под псевдонимом Нео. Его поиски ответов на вопросы о загадочной «Матрице» приводят его к встрече с Морфеусом и Тринити. Нео узнаёт шокирующую правду: мир, в котором он жил — это компьютерная симуляция, созданная разумными машинами для управления человечеством. Теперь Нео должен присоединиться к восстанию и стать Избранным, способным изменить судьбу всего человечества. Фильм поражает зрителя новаторскими визуальными эффектами, стилем, боевыми сценами и глубокими философскими вопросами о реальности, свободе и предназначении. «Матрица» стала не просто фильмом, а культурным феноменом, определившим развитие киноиндустрии на десятилетия вперёд.', actors: ['Киану Ривз', 'Лоренс Фишберн', 'Кэрри-Энн Мосс', 'Хьюго Уивинг'], duration: '136 мин.', ageRating: '16+', reviews: [] },
        { id: 3, title: 'Крёстный отец', year: 1972, director: 'Фрэнсис Форд Коппола', genre: 'Драма', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/3.jpg', description: 'Фильм рассказывает историю семьи Корлеоне, одной из самых влиятельных мафиозных семей Нью-Йорка. Вито Корлеоне — мудрый и уважаемый глава семьи, который строит свою империю на принципах чести, уважения и справедливости. Когда на Вито совершается покушение, управление семьёй переходит к его младшему сыну Майклу, который изначально хотел жить честной жизнью, но постепенно погружается в мир насилия, интриг и криминала. «Крёстный отец» — это не просто гангстерская сага, а глубокое исследование природы власти, семьи и морали. Каждая сцена пропитана драматизмом, а актёрские работы Брандо и Пачино стали легендарными. Фильм заслуженно признан одним из лучших фильмов всех времён и народов.', actors: ['Марлон Брандо', 'Аль Пачино', 'Джеймс Каан', 'Роберт Дювалл', 'Дайан Китон'], duration: '175 мин.', ageRating: '18+', reviews: [] },
        { id: 4, title: 'Интерстеллар', year: 2014, director: 'Кристофер Нолан', genre: 'Фантастика', type: 'film', country: 'США, Великобритания', isRussian: false, rating: null, poster: 'images/4.jpg', description: 'В недалёком будущем Земля страдает от экологического кризиса: урожаи гибнут, песчаные бури уничтожают города, человечество находится на грани вымирания. Бывший пилот НАСА Купер соглашается на последнюю миссию, чтобы спасти человечество. Вместе с командой учёных он отправляется через червоточину в неизведанные галактики в поисках планеты, пригодной для жизни. Фильм поражает зрителя масштабом и визуальной красотой. Нолан мастерски сочетает научную достоверность с эмоциональной глубиной, показывая невероятные пространства, чёрные дыры и парадоксы времени. В центре этой грандиозной истории — любовь отца и дочери, способная преодолеть время и пространство.', actors: ['Мэттью МакКонахи', 'Энн Хэтэуэй', 'Джессика Честейн', 'Майкл Кейн'], duration: '169 мин.', ageRating: '12+', reviews: [] },
        { id: 5, title: 'Криминальное чтиво', year: 1994, director: 'Квентин Тарантино', genre: 'Криминал', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/5.jpg', description: 'Вместо линейного повествования зритель погружается в калейдоскоп ярких историй, связанных между собой. Мы встречаем двух наёмных убийц — Винсента Вегу и Джулса Винфилда, которые обсуждают чудеса, философию и бургеры. Видим боксёра Бутча Кулиджа, который должен проиграть бой, но решает пойти против мафии. Знакомимся с женой босса Мией Уоллес, которая любит танцевать и превышать скорости. Тарантино создал уникальный язык кино — ироничный, жестокий и невероятно стильный. Диалоги, музыка, визуальный стиль и нелинейная структура сделали «Криминальное чтиво» одним из самых влиятельных фильмов 90-х, завоевавшим Золотую пальмовую ветвь Каннского фестиваля.', actors: ['Джон Траволта', 'Ума Турман', 'Сэмюэл Л. Джексон', 'Брюс Уиллис', 'Тим Рот'], duration: '154 мин.', ageRating: '18+', reviews: [] },
        { id: 6, title: 'Бойцовский клуб', year: 1999, director: 'Дэвид Финчер', genre: 'Триллер', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/6.jpg', description: 'Безымянный рассказчик — типичный офисный работник, который страдает от бессонницы и чувства пустоты. Его жизнь меняется после встречи с харизматичным торговцем мылом Тайлером Дёрденом. Вместе они создают подпольный бойцовский клуб — место, где мужчины могут сражаться друг с другом, чтобы почувствовать себя живыми. Но организация быстро перерастает в нечто большее — культ, нацеленный на подрыв современной потребительской системы. Фильм Финчера — это яростный и ироничный протест против общества потребления, пустоты современной жизни и поиска смысла. Он поражает зрителя своим визуальным стилем, неожиданными поворотами сюжета и мощным финалом, который переворачивает всё восприятие.', actors: ['Брэд Питт', 'Эдвард Нортон', 'Хелена Бонем Картер', 'Мит Лоуф'], duration: '139 мин.', ageRating: '18+', reviews: [] },
        { id: 7, title: 'Джокер', year: 2019, director: 'Тодд Филлипс', genre: 'Триллер', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/7.jpg', description: 'Артур Флек — неудачливый комик, который живёт в Готэме вместе с больной матерью. Его жизнь — это череда унижений и разочарований. Фильм показывает, как обычный человек, доведённый до отчаяния жестокостью общества, превращается в символ хаоса и анархии. Это не просто фильм о суперзлодее — это глубокое исследование проблем психического здоровья, социального неравенства и человеческой жестокости. Хоакин Феникс создал один из самых запоминающихся образов в истории кино, за который получил премию «Оскар». «Джокер» — это мрачная психологическая драма, которая заставляет зрителя задуматься о том, кто мы есть и что нас окружает.', actors: ['Хоакин Феникс', 'Роберт Де Ниро', 'Зази Битц', 'Фрэнсис Конрой'], duration: '122 мин.', ageRating: '18+', reviews: [] },
        { id: 8, title: 'Побег из Шоушенка', year: 1994, director: 'Фрэнк Дарабонт', genre: 'Драма', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/8.jpg', description: 'Энди Дюфрейн — успешный банкир, чья жизнь рушится, когда его несправедливо приговаривают к пожизненному заключению за убийство, которого он не совершал. В тюрьме Шоушенк он встречает Эллиса «Рэда» Реддинга, который становится его близким другом. Несмотря на все трудности тюремной жизни, Энди сохраняет достоинство и надежду, используя свои финансовые знания, чтобы завоевать уважение заключённых и администрации. Фильм — это гимн человеческому духу, дружбе и вере в справедливость. Его финал стал одним из самых трогательных в истории кинематографа. «Побег из Шоушенка» — одна из самых любимых и высокооценённых драм в истории кино.', actors: ['Тим Роббинс', 'Морган Фримен', 'Боб Гантон', 'Уильям Сэдлер'], duration: '142 мин.', ageRating: '16+', reviews: [] },
        { id: 9, title: 'Брат 2', year: 2000, director: 'Алексей Балабанов', genre: 'Криминал', type: 'film', country: 'Россия', isRussian: true, rating: null, poster: 'images/9.jpg', description: 'Данила Багров отправляется в Америку, чтобы помочь своему брату-хоккеисту, который попал в беду из-за американского бизнесмена. В Америке Данила сталкивается с миром, где деньги решают всё, где понятия чести и справедливости подменены выгодой. Он продолжает следовать своим принципам, защищая слабых и наказывая виновных. Фильм стал символом целой эпохи в российском кино, а фразы Данилы разошлись на цитаты. Балабанов показал Россию и Америку начала нулевых с их контрастами и проблемами. Сергей Бодров-младший создал образ, который стал культовым для целого поколения зрителей.', actors: ['Сергей Бодров-младший', 'Виктор Сухоруков', 'Сергей Маковецкий', 'Ирина Салтыкова'], duration: '120 мин.', ageRating: '16+', reviews: [] },
        { id: 10, title: 'Жмурки', year: 2005, director: 'Алексей Балабанов', genre: 'Комедия', type: 'film', country: 'Россия', isRussian: true, rating: null, poster: 'images/10.jpg', description: 'Действие происходит в Нижнем Новгороде 90-х годов. Два братка — Сергей и Симон — получают задание от своего босса найти деньги, которые были украдены. На их пути встречаются самые колоритные персонажи: фарцовщики, бандиты, милиционеры и просто случайные люди. Фильм полон чёрного юмора, неожиданных поворотов и ярких диалогов. В фильме снялся звёздный состав российского кино: Никита Михалков, Дмитрий Дюжев, Алексей Панин, Сергей Маковецкий. Это одна из лучших российских комедий 2000-х, которая до сих пор смотрится с огромным удовольствием.', actors: ['Никита Михалков', 'Дмитрий Дюжев', 'Алексей Панин', 'Сергей Маковецкий'], duration: '105 мин.', ageRating: '18+', reviews: [] },
        { id: 11, title: 'Форрест Гамп', year: 1994, director: 'Роберт Земекис', genre: 'Драма', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/11.jpg', description: 'Форрест Гамп — это удивительная история человека, который, несмотря на свой низкий IQ, оказывается в центре важнейших событий второй половины XX века. Он становится звездой американского футбола, героем Вьетнамской войны, успешным бизнесменом, открывает свою прачечную и даже встречается с президентами. Но самое главное в его жизни — это любовь к Дженни, его другу детства. Фильм — это трогательная история о любви, дружбе, вере и судьбе. Том Хэнкс создал один из самых запоминающихся образов в истории кино, а фильм завоевал множество наград, включая «Оскар» за лучший фильм.', actors: ['Tom Hanks', 'Робин Райт', 'Гэри Синиз', 'Салли Филд'], duration: '142 мин.', ageRating: '12+', reviews: [] },
        { id: 12, title: 'Зеленая миля', year: 1999, director: 'Фрэнк Дарабонт', genre: 'Драма', type: 'film', country: 'США', isRussian: false, rating: null, poster: 'images/12.jpg', description: 'В тюрьме «Холодная гора» появляется новый заключённый — Джон Коффи. Огромный и пугающий, он оказывается добрым и чувствительным человеком, обладающим невероятным даром исцелять людей. Надзиратель Пол Эджкомб наблюдает за Коффи и постепенно понимает, что этот человек не способен на то преступление, за которое его осудили. Но справедливость в этом мире не всегда торжествует. Фильм — это история о добра и зле, вере и чуде, дружбе и несправедливости. Его финал остаётся с зрителем навсегда. «Зеленая миля» — одна из самых пронзительных драм в истории кинематографа.', actors: ['Том Хэнкс', 'Майкл Кларк Дункан', 'Дэвид Морс', 'Бонни Хант'], duration: '189 мин.', ageRating: '16+', reviews: [] },
        { id: 13, title: 'Вокзал для двоих', year: 1982, director: 'Эльдар Рязанов', genre: 'Мелодрама', type: 'film', country: 'Россия', isRussian: true, rating: null, poster: 'images/13.jpg', description: 'Платон Рябинин едет к жене в городок, но по дороге попадает в неприятности и оказывается в зале ожидания на вокзале. Там он встречает Веру — официантку, которая работает в местном буфете. Их знакомство начинается с конфликта, но постепенно они узнают друг друга ближе. Платон скрывает от Веры, что едет к жене, а Вера рассказывает о своей непростой жизни. Между ними возникает чувство, которое оказывается сильнее обстоятельств. Фильм — это история о любви, которая приходит неожиданно и меняет жизнь двух одиноких людей. Гурченко и Басилашвили создали один из самых ярких дуэтов в советском кино.', actors: ['Людмила Гурченко', 'Олег Басилашвили', 'Никита Михалков', 'Нонна Мордюкова'], duration: '142 мин.', ageRating: '12+', reviews: [] },
        { id: 14, title: 'Игра престолов', year: 2011, director: 'Дэвид Бениофф, Д.Б. Уайсс', genre: 'Фэнтези', type: 'series', country: 'США', isRussian: false, rating: null, poster: 'images/14.jpg', description: 'Действие происходит в вымышленном мире Вестероса, где несколько благородных домов ведут борьбу за Железный трон — символ власти над Семью Королевствами. В центре сюжета — несколько сюжетных линий: борьба дома Старков и Ланнистеров, приключения Дейенерис Таргариен в Эссосе, а также угроза с Севера — Белые Ходоки. Сериал известен своей непредсказуемостью, жестокостью и эпическими масштабами. Это сериал о власти, предательстве, чести и любви. Он изменил представление о том, каким может быть телевидение, и собрал рекордное количество премий «Эмми».', actors: ['Кит Харингтон', 'Эмилия Кларк', 'Питер Динклэйдж', 'Лена Хиди', 'Николай Костер-Вальдау'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4', 'Сезон 5', 'Сезон 6', 'Сезон 7', 'Сезон 8'], ageRating: '18+', reviews: [] },
        { id: 15, title: 'Слово пацана', year: 2023, director: 'Жора Крыжовников', genre: 'Криминал', type: 'series', country: 'Россия', isRussian: true, rating: null, poster: 'images/15.jpg', description: 'Действие происходит в Казани конца 1980-х годов, на закате СССР. В городе действуют молодёжные уличные группировки, которые делят территории, занимаются рэкетом и живут по своим законам. Главный герой — 14-летний Андрей, который из обычного школьника становится участником уличной банды. Сериал показывает мир, где понятия чести, дружбы и преданности соседствуют с жестокостью и насилием. Это история о взрослении, выборе и последствиях, которые он влечёт. Сериал вызвал огромный резонанс в обществе, став одной из главных культурных событий года.', actors: ['Иван Янковский', 'Рузиль Минекаев', 'Леон Кемстач', 'Анна Пересильд'], seasons: ['Сезон 1'], ageRating: '18+', reviews: [] },
        { id: 16, title: 'Во все тяжкие', year: 2008, director: 'Винс Гиллиган', genre: 'Криминал', type: 'series', country: 'США', isRussian: false, rating: null, poster: 'images/16.jpg', description: 'Уолтер Уайт — обычный школьный учитель химии, который узнаёт, что у него рак лёгких. Чтобы обеспечить свою семью после смерти, он решается на отчаянный шаг — начать производить метамфетамин. Вместе со своим бывшим учеником Джесси Пинкманом он погружается в мир наркоторговли, где ему приходится сталкиваться с опасными преступниками и делать выбор, который меняет его до неузнаваемости. Сериал — это история о том, как обычный человек становится преступником, о морали, выборе и последствиях. Он получил множество наград и признан лучшим сериалом всех времён по версии многих изданий.', actors: ['Брайан Крэнстон', 'Аарон Пол', 'Анна Ганн', 'Дин Норрис', 'Джанкарло Эспозито'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4', 'Сезон 5'], ageRating: '18+', reviews: [] },
        { id: 17, title: 'Шерлок', year: 2010, director: 'Стивен Моффат, Марк Гэтисс', genre: 'Детектив', type: 'series', country: 'Великобритания', isRussian: false, rating: null, poster: 'images/17.jpg', description: 'Современная адаптация классических рассказов Артура Конан Дойла. Действие перенесено в современный Лондон, где Шерлок Холмс и его друг доктор Джон Ватсон расследуют самые запутанные и необычные преступления. Сериал отличается невероятно стильной визуальной эстетикой, остроумными диалогами и мастерскими сценариями. Каждая серия — это полноценный фильм с неожиданными поворотами и блестящей детективной интригой. Камбербэтч и Фримен создали один из лучших дуэтов в истории телевидения. Сериал получил множество наград и стал мировым феноменом.', actors: ['Бенедикт Камбербэтч', 'Мартин Фримен', 'Уна Стаббс', 'Марк Гэтисс'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4'], ageRating: '16+', reviews: [] },
        { id: 18, title: 'Метод', year: 2015, director: 'Юрий Быков', genre: 'Триллер', type: 'series', country: 'Россия', isRussian: true, rating: null, poster: 'images/18.jpg', description: 'Следователь Родион Меглин — человек с необычным методом расследования. Он учит своих стажёров, как мыслить как преступник. Его новая стажёрка Есеня оказывается вовлечена в мир хитроумных преступлений и сложных психологических игр. Сериал мастерски сочетает детективную интригу, психологию и социальную драму. Хабенский создал один из самых ярких образов в своём творчестве. Сериал получил признание критиков и зрителей за оригинальный сюжет и качественную постановку, а также стал первым российским сериалом, который приобрёл международную известность.', actors: ['Константин Хабенский', 'Паулина Андреева', 'Виталий Хаев', 'Алексей Булдаков'], seasons: ['Сезон 1', 'Сезон 2'], ageRating: '18+', reviews: [] },
        { id: 19, title: 'Чернобыль', year: 2019, director: 'Йохан Ренк', genre: 'Исторический', type: 'series', country: 'США, Великобритания', isRussian: false, rating: null, poster: 'images/19.jpg', description: 'Сериал с беспрецедентной точностью воссоздаёт события, связанные с аварией на Чернобыльской АЭС в 1986 году. Сериал показывает причину катастрофы, её последствия и героические усилия людей, которые пожертвовали собой, чтобы остановить распространение радиации. Сериал исследует не только технические аспекты аварии, но и психологию людей, работающих в системе, которая скрывает правду. Это история о лжи, героизме и цене, которую платят люди, когда власть ставит свою репутацию выше человеческих жизней. Сериал получил огромное количество наград, включая 10 премий «Эмми».', actors: ['Джаред Харрис', 'Стеллан Скарсгард', 'Эмили Уотсон', 'Пол Риттер'], seasons: ['Сезон 1'], ageRating: '18+', reviews: [] },
        { id: 20, title: 'Кухня', year: 2012, director: 'Дмитрий Дьяченко', genre: 'Комедия', type: 'series', country: 'Россия', isRussian: true, rating: null, poster: 'images/20.jpg', description: 'Молодой повар Максим Лавров устраивается в ресторан «Claude Monet», где оказывается в мире кулинарного искусства, профессиональных амбиций и романтических отношений. Сериал показывает жизнь кухни с её интригами, конфликтами, шутками и настоящими эмоциями. Зрители полюбили персонажей сериала и следили за их историями на протяжении нескольких сезонов. «Кухня» стала стартовой площадкой для многих известных актёров и положила начало целой серии проектов, включая полнометражные фильмы. Сериал остаётся одной из самых любимых комедий российского телевидения.', actors: ['Дмитрий Назаров', 'Марк Богатырёв', 'Елена Подкаминская', 'Дмитрий Лысенков', 'Сергей Лавыгин'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4', 'Сезон 5', 'Сезон 6'], ageRating: '12+', reviews: [] },
        { id: 21, title: 'Друзья', year: 1994, director: 'Дэвид Крейн, Марта Кауффман', genre: 'Комедия', type: 'series', country: 'США', isRussian: false, rating: null, poster: 'images/21.jpg', description: 'Шесть друзей — Рэйчел, Моника, Фиби, Джоуи, Чендлер и Росс — живут в Нью-Йорке, пытаясь найти себя в жизни, любви и карьере. Сериал покорил зрителей своим юмором, искренностью и харизмой актёров. «Друзья» стали символом целого поколения, породив множество мемов, цитат и культурных отсылок. Даже спустя десятилетия после завершения сериал остаётся актуальным и любимым зрителями по всему миру. Это история о дружбе, которая оказывается важнее всего остального. «Друзья» — легендарный американский ситком, который стал одним из самых популярных телешоу в истории.', actors: ['Дженнифер Энистон', 'Кортни Кокс', 'Лиза Кудроу', 'Мэтт ЛеБлан', 'Мэттью Перри', 'Дэвид Швиммер'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4', 'Сезон 5', 'Сезон 6', 'Сезон 7', 'Сезон 8', 'Сезон 9', 'Сезон 10'], ageRating: '12+', reviews: [] },
        { id: 22, title: 'Острые козырьки', year: 2013, director: 'Стивен Найт', genre: 'Криминал', type: 'series', country: 'Великобритания', isRussian: false, rating: null, poster: 'images/22.jpg', description: 'Бирмингем, 1919 год. Банда «Острые козырьки» захватывает контроль над городом. Томас Шелби — лидер банды, которая носит кепки с зашитыми в них бритвами. Он умён, жесток и амбициозен, стремясь расширить влияние своей семьи. Сериал показывает мир, где бандиты, полиция, политики и коммунисты борются за власть в послевоенной Англии. Шелби — персонаж, который одновременно внушает страх и уважение. Сериал отличается невероятной визуальной эстетикой, качественной музыкой и мощными актёрскими работами. Он стал одним из самых популярных британских сериалов последнего десятилетия.', actors: ['Киллиан Мёрфи', 'Хелен Маккрори', 'Пол Андерсон', 'Софи Рандл', 'Джо Коул'], seasons: ['Сезон 1', 'Сезон 2', 'Сезон 3', 'Сезон 4', 'Сезон 5', 'Сезон 6'], ageRating: '18+', reviews: [] },
        { id: 23, title: 'Топи', year: 2021, director: 'Владимир Мирзоев', genre: 'Триллер', type: 'series', country: 'Россия', isRussian: true, rating: null, poster: 'images/23.jpg', description: 'Группа друзей решает отправиться в заброшенный посёлок в лесах, где, как говорят, происходят необъяснимые явления. На месте они сталкиваются с таинственными событиями, которые ставят под угрозу их жизни. Сериал — это смесь мистики, психологического триллера и социальной драмы. Он исследует тему веры, коллективного бессознательного и поиска истины в мире, где реальность и иллюзия переплетаются. В сериале снялись известные российские актёры, а его атмосфера и визуальный стиль приближены к мировым стандартам качественного триллера.', actors: ['Иван Янковский', 'Анастасия Крылова', 'Алексей Розин', 'Дарья Мороз'], seasons: ['Сезон 1'], ageRating: '18+', reviews: [] },
        { id: 24, title: 'Эйфория', year: 2019, director: 'Сэм Левинсон', genre: 'Драма', type: 'series', country: 'США', isRussian: false, rating: null, poster: 'images/24.jpg', description: 'В центре сюжета — Ру, девушка, которая борется с наркотической зависимостью, пытаясь найти себя в мире, где каждый ищет своё место. Сериал показывает разные стороны подростковой жизни: любовь, травмы, давление соцсетей, отношения с родителями и наркотики. Он не боится показывать сложные и болезненные темы, делая это с удивительной честностью и красотой. Сериал получил множество наград, а Зендея стала самой молодой обладательницей премии «Эмми» за лучшую женскую роль в драматическом сериале. «Эйфория» — провокационный и визуально потрясающий сериал о жизни современных подростков.', actors: ['Зендея', 'Хантер Шафер', 'Мод Апатоу', 'Эрик Дэйн', 'Ангус Клауд'], seasons: ['Сезон 1', 'Сезон 2'], ageRating: '18+', reviews: [] },
        { id: 25, title: 'Король и Шут', year: 2023, director: 'Рустам Мосафир', genre: 'Биографический', type: 'series', country: 'Россия', isRussian: true, rating: null, poster: 'images/25.jpg', description: 'Сериал рассказывает историю создания легендарной панк-группы «Король и Шут» и её лидера Михаила Горшенёва. Сериал переносит зрителя в 90-е годы и показывает путь Михаила и его товарищей от дворовых концертов до огромных стадионов. Это история не только о музыке, но и о дружбе, творчестве, борьбе с системой и любви к своему делу. Сериал передаёт дух времени и показывает, как рождались песни, ставшие гимнами целого поколения. Сериал вызвал огромный интерес и получил высокие оценки как от поклонников группы, так и от кинокритиков.', actors: ['Константин Плотников', 'Влад Коноплёв', 'Даниил Толчинский', 'Евгений Ткачук', 'Иван Фоминов'], seasons: ['Сезон 1'], ageRating: '18+', reviews: [] }
    ];
}

var defaultMoviesData = getDefaultMovies();

function saveUsers() {
    localStorage.setItem('users', JSON.stringify(users));
}

function saveMovies() {
    localStorage.setItem('movieCollection', JSON.stringify(movies));
}

// РАСЧЕТ СРЕДНЕЙ ОЦЕНКИ ФИЛЬМА НА ОСНОВЕ ВСЕХ ПОЛЬЗОВАТЕЛЕЙ
function getAverageRating(movieId) {
    let total = 0;
    let count = 0;
    for (let username in users) {
        if (users[username].movieRatings && users[username].movieRatings[movieId] !== undefined && users[username].movieRatings[movieId] !== null) {
            total += parseFloat(users[username].movieRatings[movieId]);
            count++;
        }
    }
    if (count === 0) return null;
    return (total / count).toFixed(1);
}

// ПОЛУЧЕНИЕ СТАТУСА ФИЛЬМА ДЛЯ КОНКРЕТНОГО АВТОРИЗОВАННОГО ПОЛЬЗОВАТЕЛЯ
function getMovieStatusForCurrentUser(movieId) {
    if (!currentUser) return 'none';
    if (!users[currentUser.username]) return 'none';
    if (!users[currentUser.username].movieStatus) users[currentUser.username].movieStatus = {};
    return users[currentUser.username].movieStatus[movieId] || 'none';
}

function init() {
    var savedUsers = localStorage.getItem('users');
    
    // Инициализация демонстрационных пользователей для расчета средней оценки
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    } else {
        users = {
            "Киноман": {
                password: "123",
                movieStatus: { "1": "watched", "2": "watched" },
                movieRatings: { "1": 9, "2": 8, "3": 10, "4": 8, "5": 9 }
            },
            "Критик": {
                password: "123",
                movieStatus: { "1": "watched" },
                movieRatings: { "1": 7, "2": 9, "3": 8, "4": 9, "5": 7 }
            }
        };
        saveUsers();
    }

    var savedCurrentUser = localStorage.getItem('currentUser');
    if (savedCurrentUser) {
        currentUser = JSON.parse(savedCurrentUser);
    } else {
        currentUser = null;
    }

    var savedMovies = localStorage.getItem('movieCollection');
    if (savedMovies) {
        movies = JSON.parse(savedMovies);
    } else {
        movies = JSON.parse(JSON.stringify(defaultMoviesData));
        for (var i = 0; i < movies.length; i++) {
            movies[i].status = 'none';
            movies[i].rating = null;
            movies[i].reviews = [];
        }
        saveMovies();
    }
    
    render();
    updateUI();
    updateSidebarUser();
    initRatingStars();
}

function render() {
    var search = searchInput.value.toLowerCase().trim();
    var type = filterType.value;
    var status = filterStatus.value;
    var genre = filterGenre.value;
    var year = filterYear.value;
    var country = filterCountry.value;
    var sort = sortBy.value;

    var filtered = [];
    for (var i = 0; i < movies.length; i++) {
        var m = movies[i];
        var matchSearch = m.title.toLowerCase().includes(search) || m.director.toLowerCase().includes(search);
        var matchType = type === 'all' || m.type === type;
        
        // ФИЛЬТРАЦИЯ ПО СТАТУСУ (ТЕПЕРЬ УЧИТЫВАЕТ ЛИЧНЫЕ СТАТУСЫ)
        var mStatus = getMovieStatusForCurrentUser(m.id);
        var matchStatus = status === 'all' || mStatus === status;
        
        var matchGenre = genre === 'all' || m.genre === genre;
        var matchCountry = country === 'all' || m.country.includes(country);
        
        var matchYear = false;
        if (year === 'all') {
            matchYear = true;
        } else {
            var range = year.split('-');
            var startYear = parseInt(range[0], 10);
            var endYear = parseInt(range[1], 10);
            matchYear = m.year >= startYear && m.year <= endYear;
        }
        
        if (matchSearch && matchType && matchStatus && matchGenre && matchYear && matchCountry) {
            filtered.push(m);
        }
    }

    // СОРТИРОВКА ПО СРЕДНЕЙ ОЦЕНКЕ
    filtered.sort(function(a, b) {
        switch (sort) {
            case 'title': return a.title.localeCompare(b.title);
            case 'year': return b.year - a.year;
            case 'rating': 
                var ratingA = parseFloat(getAverageRating(a.id)) || 0;
                var ratingB = parseFloat(getAverageRating(b.id)) || 0;
                return ratingB - ratingA;
            default: return 0;
        }
    });

    var films = 0, series = 0;
    for (var i = 0; i < movies.length; i++) {
        if (movies[i].type === 'film') films++;
        else series++;
    }
    
    totalCount.textContent = movies.length;
    filmsCount.textContent = films;
    seriesCount.textContent = series;

    // СТАТИСТИКА ОТОБРАЖАЕТСЯ ТОЛЬКО ДЛЯ АВТОРИЗОВАННОГО ПОЛЬЗОВАТЕЛЯ
    var watched = 0;
    var want = 0;
    if (currentUser && users[currentUser.username] && users[currentUser.username].movieStatus) {
        for (var mId in users[currentUser.username].movieStatus) {
            var st = users[currentUser.username].movieStatus[mId];
            if (st === 'watched') watched++;
            if (st === 'favorite') want++;
        }
    }
    watchedCount.textContent = watched;
    wantCount.textContent = want;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    emptyState.style.display = 'none';

    var html = '';
    for (var i = 0; i < filtered.length; i++) {
        html += createCard(filtered[i]);
    }
    grid.innerHTML = html;
}

function createCard(movie) {
    var avgRating = getAverageRating(movie.id);
    var ratingText = avgRating ? '★ ' + avgRating : '—';
    
    // СТАТУС БЕРЕТСЯ ИЗ ДАННЫХ ТЕКУЩЕГО ПОЛЬЗОВАТЕЛЯ
    var currentStatus = getMovieStatusForCurrentUser(movie.id);
    var statusClass = currentStatus === 'watched' ? 'status-watched' : (currentStatus === 'favorite' ? 'status-favorite' : 'status-none');
    var statusLabel = currentStatus === 'watched' ? 'Просмотрено' : (currentStatus === 'favorite' ? 'В избранном' : '');
    
    var typeLabel = movie.type === 'film' ? 'Фильм' : 'Сериал';
    var typeClass = movie.type === 'film' ? 'type-film' : 'type-series';
    var posterSrc = movie.poster || getPlaceholderImage(movie.title, movie.type);

    var favoriteBtnText = currentStatus === 'favorite' ? 'Удалить из избранного' : 'В избранное';

    var durationDisplay = '';
    if (movie.type === 'film' && movie.duration) {
        durationDisplay = '<span>⏱ ' + movie.duration + '</span>';
    }
    
    var ageDisplay = '';
    if (movie.ageRating) {
        ageDisplay = '<span>' + movie.ageRating + '</span>';
    }

    // СТАТУС ОТОБРАЖАЕТСЯ ТОЛЬКО ДЛЯ АВТОРИЗОВАННОГО ПОЛЬЗОВАТЕЛЯ
    var statusBadgeHtml = '';
    if (currentUser && currentStatus !== 'none') {
        statusBadgeHtml = '<span class="movie-status-badge ' + statusClass + '">' + statusLabel + '</span>';
    }

    return '<div class="movie-card" onclick="showDetail(' + movie.id + ')">' +
        '<img src="' + posterSrc + '" alt="' + movie.title + '" class="movie-poster" onerror="this.src=\'' + getPlaceholderImage(movie.title, movie.type) + '\'">' +
        '<div class="movie-info">' +
            '<div class="movie-title"><span class="movie-type-badge ' + typeClass + '">' + typeLabel + '</span> ' + movie.title + '</div>' +
            '<div class="movie-meta">' +
                '<span>📅 ' + movie.year + '</span>' +
                '<span>🎭 ' + movie.genre + '</span>' +
                (movie.country ? '<span>' + movie.country + '</span>' : '') +
                durationDisplay +
                ageDisplay +
            '</div>' +
            '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0;">' +
                '<span class="movie-rating">' + ratingText + '</span>' +
                statusBadgeHtml +
            '</div>' +
            '<div class="movie-actions" onclick="event.stopPropagation();">' +
                '<button class="btn-toggle-status" onclick="handleFavoriteClick(' + movie.id + ')">' + favoriteBtnText + '</button>' +
            '</div>' +
        '</div>' +
    '</div>';
}

function showRecommendations(currentMovie) {
    const recSection = document.getElementById('recommendations');
    const recGrid = document.getElementById('recommendations-grid');
    if (!recSection || !recGrid) return;

    let list = movies.filter(function(m) { return m.id !== currentMovie.id; });
    
    list.sort(function(a, b) {
        let scoreA = 0;
        let scoreB = 0;
        if (a.genre === currentMovie.genre) scoreA += 2;
        if (a.type === currentMovie.type) scoreA += 1;
        if (b.genre === currentMovie.genre) scoreB += 2;
        if (b.type === currentMovie.type) scoreB += 1;
        return scoreB - scoreA;
    });

    let recs = list.slice(0, 4);

    if (recs.length > 0) {
        recSection.style.display = 'block';
        let html = '';
        for (let i = 0; i < recs.length; i++) {
            html += createCard(recs[i]);
        }
        recGrid.innerHTML = html;
    } else {
        recSection.style.display = 'none';
    }
}

function showDetail(id, preventScroll) {
    var movie = null;
    for (var i = 0; i < movies.length; i++) {
        if (movies[i].id === id) { movie = movies[i]; break; }
    }
    if (!movie) return;

    currentMovieId = id;
    mainPage.style.display = 'none';
    detailPage.style.display = 'block';

    if (!preventScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    var avgRating = getAverageRating(movie.id);
    var ratingText = avgRating ? '★ ' + avgRating : '—';
    
    var currentStatus = getMovieStatusForCurrentUser(movie.id);
    var watchedBtnText = currentStatus === 'watched' ? 'Удалить из просмотренного' : 'Просмотрено';
    var favoriteBtnText = currentStatus === 'favorite' ? 'Удалить из избранного' : 'В избранное';
    
    var watchedBtnClass = currentStatus === 'watched' ? 'btn-status-detail active watched' : 'btn-status-detail';
    var favoriteBtnClass = currentStatus === 'favorite' ? 'btn-status-detail active favorite' : 'btn-status-detail';
    
    var titleLabel = movie.type === 'film' ? 'О фильме' : 'О сериале';
    var typeLabel = movie.type === 'film' ? '🎬 Фильм' : '📺 Сериал';
    var typeClass = movie.type === 'film' ? 'type-film' : 'type-series';
    var posterSrc = movie.poster || getPlaceholderImage(movie.title, movie.type);

    var actorsHtml = '';
    if (movie.actors && movie.actors.length > 0) {
        var actorsList = '';
        for (var a = 0; a < movie.actors.length; a++) { actorsList += '<span>' + movie.actors[a] + '</span>'; }
        actorsHtml = '<div class="movie-detail-section"><h3>🎭 Актёры</h3><div class="movie-detail-actors">' + actorsList + '</div></div>';
    }

    var seasonsHtml = '';
    if (movie.seasons && movie.seasons.length > 0) {
        var seasonsList = '';
        for (var s = 0; s < movie.seasons.length; s++) { seasonsList += '<span>' + movie.seasons[s] + '</span>'; }
        seasonsHtml = '<div class="movie-detail-section"><h3>📺 Сезоны</h3><div class="movie-detail-seasons">' + seasonsList + '</div></div>';
    }

    var watchButtonHtml = '<button class="btn-watch-big" onclick="alert(\'Смотреть фильм пока недоступно\')">▶ Смотреть ' + (movie.type === 'film' ? 'фильм' : 'сериал') + '</button>';
    var trailerButtonHtml = '<button class="btn-trailer-big" onclick="alert(\'Трейлер пока недоступен\')">🎬 Трейлер</button>';

    var ratingButtonHtml = '';
    if (currentUser && currentStatus === 'watched') {
        ratingButtonHtml = '<button class="btn-status-detail" onclick="openRatingModal(' + movie.id + ')">⭐ Оценить</button>';
    }

    var reviewButtonHtml = '';
    if (currentUser && currentStatus === 'watched') {
        reviewButtonHtml = '<button class="btn-status-detail" onclick="openReviewModal(' + movie.id + ')">💬 Отзыв</button>';
    }

    var reviewsHtml = '';
    if (movie.reviews && movie.reviews.length > 0) {
        var reviewItems = '';
        for (var r = 0; r < movie.reviews.length; r++) {
            var rev = movie.reviews[r];
            var authorName = rev.author || 'Пользователь';
            reviewItems += '<div class="review-item"><div class="review-header"><span class="review-author">' + authorName + '</span><span class="review-date">' + rev.date + '</span></div><div class="review-text">' + rev.text + '</div></div>';
        }
        reviewsHtml = reviewItems;
    } else {
        reviewsHtml = '<div class="review-empty">Пока нет отзывов. Будьте первым!</div>';
    }

    var metaItems = '';
    metaItems += '<span>⭐ ' + ratingText + '</span>';
    metaItems += '<span>📅 ' + movie.year + '</span>';
    metaItems += '<span>🎭 ' + movie.genre + '</span>';
    metaItems += '<span>🎬 ' + movie.director + '</span>';
    if (movie.country) {
        metaItems += '<span>🌍 ' + movie.country + '</span>';
    }
    if (movie.duration) {
        metaItems += '<span>⏱ ' + movie.duration + '</span>';
    }
    if (movie.ageRating) {
        metaItems += '<span>' + movie.ageRating + '</span>';
    }

    var statusButtonsHtml = '';
    if (currentUser) {
        statusButtonsHtml = 
            '<button class="' + watchedBtnClass + '" onclick="handleWatchedClick(' + movie.id + ')">' + watchedBtnText + '</button>' +
            '<button class="' + favoriteBtnClass + '" onclick="handleFavoriteDetailClick(' + movie.id + ')">' + favoriteBtnText + '</button>' +
            ratingButtonHtml +
            reviewButtonHtml;
    }

    movieDetail.innerHTML = 
        '<div class="movie-detail-container">' +
            '<img src="' + posterSrc + '" alt="' + movie.title + '" class="movie-detail-poster" onerror="this.src=\'' + getPlaceholderImage(movie.title, movie.type) + '\'">' +
            '<div class="movie-detail-info">' +
                '<h1 class="movie-detail-title">' + movie.title + '</h1>' +
                '<div class="movie-detail-type"><span class="movie-type-badge ' + typeClass + '">' + typeLabel + '</span></div>' +
                '<div class="movie-detail-meta">' +
                    metaItems +
                '</div>' +
                '<p class="movie-detail-description">' + movie.description + '</p>' +
                seasonsHtml +
                actorsHtml +
                '<div class="movie-detail-watch-section">' +
                    '<div class="movie-detail-buttons-row">' +
                        watchButtonHtml +
                        trailerButtonHtml +
                    '</div>' +
                    (currentUser ? '<div class="movie-detail-status-row">' + statusButtonsHtml + '</div>' : '') +
                '</div>' +
                '<div class="reviews-section">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
                        '<h3>💬 Отзывы</h3>' +
                    '</div>' +
                    reviewsHtml +
                '</div>' +
            '</div>' +
        '</div>';

    showRecommendations(movie);
}

function goBack() {
    mainPage.style.display = 'block';
    detailPage.style.display = 'none';
    render();
}
backToMainBtn.addEventListener('click', goBack);

function initRatingStars() {
    var stars = ratingStars.querySelectorAll('.star');
    for (var i = 0; i < stars.length; i++) {
        stars[i].addEventListener('click', function(e) {
            var value = parseInt(e.target.dataset.value);
            setRatingValue(value);
        });
        stars[i].addEventListener('mouseenter', function(e) {
            var value = parseInt(e.target.dataset.value);
            highlightStars(value);
        });
        stars[i].addEventListener('mouseleave', function() {
            highlightStars(selectedRating);
        });
    }
}

function highlightStars(value) {
    var stars = ratingStars.querySelectorAll('.star');
    for (var i = 0; i < stars.length; i++) {
        if (i < value) {
            stars[i].classList.add('active');
        } else {
            stars[i].classList.remove('active');
        }
    }
}

function setRatingValue(value) {
    selectedRating = value;
    ratingValueDisplay.textContent = value;
    highlightStars(value);
}

// ПРИ ОТКРЫТИИ ОКНА ОЦЕНКИ ЗАГРУЖАЕТСЯ ЛИЧНАЯ ОЦЕНКА ПОЛЬЗОВАТЕЛЯ
function openRatingModal(movieId) {
    ratingMovieId = movieId;
    var userRating = 0;
    if (currentUser && users[currentUser.username] && users[currentUser.username].movieRatings) {
        userRating = users[currentUser.username].movieRatings[movieId] || 0;
    }
    selectedRating = userRating;
    setRatingValue(selectedRating);
    ratingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeRatingModal() {
    ratingModal.classList.remove('active');
    document.body.style.overflow = '';
    ratingMovieId = null;
}

ratingModalClose.addEventListener('click', closeRatingModal);
ratingModalCancel.addEventListener('click', closeRatingModal);
ratingModal.addEventListener('click', function(e) {
    if (e.target === ratingModal) closeRatingModal();
});

// СОХРАНЕНИЕ ОЦЕНКИ ВНУТРЬ ПРОФИЛЯ ПОЛЬЗОВАТЕЛЯ
ratingModalSave.addEventListener('click', function() {
    if (selectedRating < 1 || selectedRating > 10) {
        alert('Выберите оценку от 1 до 10');
        return;
    }
    if (!currentUser) return;
    
    if (!users[currentUser.username].movieRatings) {
        users[currentUser.username].movieRatings = {};
    }
    users[currentUser.username].movieRatings[ratingMovieId] = selectedRating;
    saveUsers();
    closeRatingModal();
    showDetail(ratingMovieId, true);
    render();
});

function openReviewModal(movieId) {
    reviewMovieId = movieId;
    reviewText.value = '';
    reviewModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReviewModal() {
    reviewModal.classList.remove('active');
    document.body.style.overflow = '';
    reviewMovieId = null;
}

reviewModalClose.addEventListener('click', closeReviewModal);
reviewModalCancel.addEventListener('click', closeReviewModal);
reviewModal.addEventListener('click', function(e) {
    if (e.target === reviewModal) closeReviewModal();
});

reviewForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var text = reviewText.value.trim();
    if (!text) {
        alert('Введите текст отзыва');
        return;
    }
    var movie = null;
    for (var i = 0; i < movies.length; i++) {
        if (movies[i].id === reviewMovieId) { movie = movies[i]; break; }
    }
    if (movie) {
        if (!movie.reviews) movie.reviews = [];
        var date = new Date().toLocaleDateString('ru-RU');
        var author = currentUser ? currentUser.username : 'Пользователь';
        movie.reviews.push({ text: text, date: date, author: author });
        saveMovies();
        closeReviewModal();
        showDetail(reviewMovieId, true);
        render();
    }
});

function openLoginModal() {
    loginUsername.value = '';
    loginPassword.value = '';
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeLoginModal() {
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
}

loginBtn.addEventListener('click', openLoginModal);
loginModalClose.addEventListener('click', closeLoginModal);
loginModalCancel.addEventListener('click', closeLoginModal);
loginModal.addEventListener('click', function(e) {
    if (e.target === loginModal) closeLoginModal();
});

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    var username = loginUsername.value.trim();
    var password = loginPassword.value.trim();
    if (!username) { alert('Введите имя пользователя'); return; }
    if (!password) { alert('Введите пароль'); return; }
    
    if (users[username]) {
        if (users[username].password === password) {
            currentUser = { username: username };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeLoginModal();
            updateUI();
            updateSidebarUser();
            render();
        } else { 
            alert('❌ Неверный пароль!'); 
        }
    } else {
        users[username] = { password: password, movieStatus: {}, movieRatings: {}, movieReviews: {} };
        saveUsers();
        currentUser = { username: username };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        closeLoginModal();
        updateUI();
        updateSidebarUser();
        render();
    }
});

logoutBtn.addEventListener('click', function() {
    if (confirm('Выйти из аккаунта?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUI();
        updateSidebarUser();
        render();
    }
});

const sidebarUser = document.getElementById('sidebar-user');
if (sidebarUser) {
    sidebarUser.addEventListener('click', function() {
        if (!currentUser) {
            openLoginModal();
        }
    });
}

function updateUI() {
    if (currentUser) {
        userNameDisplay.textContent = '👤 ' + currentUser.username;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-flex';
    } else {
        userNameDisplay.textContent = '';
        loginBtn.style.display = 'inline-flex';
        logoutBtn.style.display = 'none';
    }
}

function checkAuth() {
    if (!currentUser) {
        alert('⚠️ Для этого действия необходимо авторизоваться!');
        openLoginModal();
        return false;
    }
    return true;
}

function handleFavoriteClick(id) {
    if (!checkAuth()) return;
    toggleFavorite(id);
}

function handleFavoriteDetailClick(id) {
    if (!checkAuth()) return;
    toggleFavorite(id);
}

function handleWatchedClick(id) {
    if (!checkAuth()) return;
    toggleWatched(id);
}

// ТОГГЛ ИЗБРАННОГО ВНУТРИ ПРОФИЛЯ ПОЛЬЗОВАТЕЛЯ
function toggleFavorite(id) {
    if (!currentUser) return;
    if (!users[currentUser.username].movieStatus) {
        users[currentUser.username].movieStatus = {};
    }
    var currentStatus = users[currentUser.username].movieStatus[id] || 'none';
    if (currentStatus === 'favorite') {
        users[currentUser.username].movieStatus[id] = 'none';
    } else {
        users[currentUser.username].movieStatus[id] = 'favorite';
    }
    saveUsers();
    render();
    if (detailPage.style.display !== 'none' && currentMovieId === id) { showDetail(id, true); }
}

// ТОГГЛ ПРОСМОТРЕННОГО ВНУТРИ ПРОФИЛЯ ПОЛЬЗОВАТЕЛЯ
function toggleWatched(id) {
    if (!currentUser) return;
    if (!users[currentUser.username].movieStatus) {
        users[currentUser.username].movieStatus = {};
    }
    var currentStatus = users[currentUser.username].movieStatus[id] || 'none';
    if (currentStatus === 'watched') {
        users[currentUser.username].movieStatus[id] = 'none';
    } else {
        users[currentUser.username].movieStatus[id] = 'watched';
    }
    saveUsers();
    render();
    if (detailPage.style.display !== 'none' && currentMovieId === id) { showDetail(id, true); }
}

searchInput.addEventListener('input', render);
filterType.addEventListener('change', render);
filterStatus.addEventListener('change', render);
filterGenre.addEventListener('change', render);
filterYear.addEventListener('change', render);
filterCountry.addEventListener('change', render);
sortBy.addEventListener('change', render);

clearFiltersBtn.addEventListener('click', function() {
    searchInput.value = '';
    filterType.value = 'all';
    filterStatus.value = 'all';
    filterGenre.value = 'all';
    filterYear.value = 'all';
    filterCountry.value = 'all';
    sortBy.value = 'year';
    render();
});

init();