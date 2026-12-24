'use strict';
const one = selector => document.querySelector(selector);

// Авторская памятка из брифа, адаптированная к порядку показа, включая 09 (1).
const speakerNotes = [
  'Давайте начнём с просьбы, которую наверняка хоть раз хотелось написать в чат. «GPT, а нарисуй-ка…» А дальше что? Сегодня покажу, как мы делали один пост для SECON и в какой момент мне вообще понадобилась нейросеть.',
  'У меня есть довольно простая тактика. Прежде чем открывать генератор, я пытаюсь понять, что хочу получить от зрителя. Иначе можно за вечер собрать сотню красивых картинок и утром выбросить их все.',
  'Посмотрите на стрелки. Пока мы разбираемся в контексте, может измениться сама задача. А когда показываем черновик коллеге, иногда приходится возвращаться к идее. Я поэтому и рисую процесс с петлями.',
  'Вот первый вопрос, который я себе задаю. Если завтра картинка уже опубликована, что должно измениться? Ответ «у нас в ленте появился пост» меня пока не устраивает.',
  'Давайте прочитаем задачу глазами человека, который её поставил. У конференции скоро меняется цена билета. Человек собирался пойти, но покупку всё откладывает. Вот с ним нам и нужно поговорить.',
  'Я раскладываю это на простые слова. Билеты, повышение цены, осталось мало времени. А теперь попробуйте на секунду забыть про билеты. Что вы представляете, когда слышите, что срок уже совсем близко?',
  'С идеями пока повременим. У нас есть конкретная конференция, и люди уже что-то о ней знают. Хочу разобраться, за что глаз зацепится ещё до того, как человек прочитает заголовок.',
  'На этом этапе я собираю всё подряд. Фотографии, старые посты, обрывки фраз, даже странные ассоциации. Если я прямо сейчас начну оценивать каждую мысль, то до самых интересных могу и не добраться.',
  'Вот SECON глазами человека, который туда пришёл. Сцена, знакомые лица, люди у стендов. Какие детали вы бы узнали, если бы я закрыл логотип?',
  'А теперь отойдём на шаг и посмотрим на подборку целиком. Мне удобно держать всё на одном поле. Так проще заметить, какие образы повторяются, а какие появились случайно.',
  'Здесь уже можно выписать то, что хочется сохранить. Этот синий, клетку, характерную форму головы и гриву. Если мы поменяем сюжет, у зрителя всё равно должны остаться подсказки, что это SECON.',
  'Знакомьтесь, это Секонь. Посмотрите, как он выглядит в городе. Мне здесь интересен сам эффект — знакомое место, а посреди него вдруг стоит вот такой персонаж.',
  'На этом месте я возвращаюсь к своим записям. Было «билеты», «цена», «спешка». Теперь рядом есть Секонь. Пока оставляю все варианты, даже если понятия не имею, как они сложатся вместе.',
  'Теперь можно делать быстрые пробы. Я хочу понять, какая идея сработает в ленте. На этом этапе жалко тратить время на идеальные материалы и свет.',
  'Смотрите, три раза мы говорим о билетах и три раза показываем билет. По отдельности всё понятно. А если вы вчера видели один из этих постов, сегодня остановитесь на втором?',
  'Я в какой-то момент поймал себя на том, что уже знаю, как будет выглядеть следующий пост. Если мне самому скучно его представлять, почему зрителю должно быть интересно?',
  'Попробуем другой ход. Когда узнаёшь знакомую картинку в неожиданном месте, на секунду задерживаешься. Мне как раз нужна эта секунда, чтобы человек успел прочитать про повышение цены.',
  'Вот такой мысленный блендер. Берём знакомую ситуацию и добавляем к ней что-то своё. Главное, вовремя остановиться. Если в кадре сразу пять шуток, какую из них зритель должен заметить первой?',
  'Я перебираю мемы и примеряю их к нашей задаче. Вспомните, как вы сами себя чувствуете, когда дедлайн уже горит, а вы всё ещё совершенно спокойны. Какая картинка приходит в голову?',
  'Конечно, This is fine. В комнате пожар, а собака спокойно сидит за столом. Что, если вместо неё посадить сюда Секоня? Вот теперь у меня есть два референса и вполне конкретная задача для модели.',
  'Дальше я хочу проверить две вещи. Узнаётся ли шутка после замены героя? И останется ли в этой истории место для билетов? Давайте посмотрим на пробы по порядку.',
  'Загружаю мем и картинку с маскотом в GPT-Image. Прошу заменить героя на первом изображении персонажем со второго. Когда картинок несколько, я прямо указываю номера, чтобы было понятно, откуда что брать.',
  'Теперь прошу сделать сцену фотореалистичной. И посмотрите на огонь. Мне уже немного тревожно за Секоня. Хочется вернуть ту лёгкость, которая была в исходном меме.',
  'Пробую уточнить материал. Пусть всё выглядит как мягкая игрушка, а пламя будет из фетра. Видите, даже пожар теперь довольно милый. Но посмотрите, что стоит на столе.',
  'Сначала я прошу оставить только персонажа на стуле и столик. Так мне проще рассмотреть детали. И если я захочу подвинуть героя, мне не придётся заново генерировать всю комнату.',
  'Помните синие билеты, которые Секонь держал в руке? Прошу взять их с исходной картинки и положить на стол вместо чашки. Одной заменой мы вернули в кадр повод для публикации.',
  'А вот моя сборка по частям. Огонёк я тоже попросил отдельно. В Figma ставлю несколько копий за персонажем, пару выношу вперёд. Слежу, чтобы пламя не перекрыло билеты и осталось место под текст.',
  'Вот что в итоге увидит человек в ленте. Дайте себе две секунды и закройте картинку. Что запомнилось? Если только конь и пожар, я бы ещё поработал с заголовком.',
  'Теперь посмотрите на три поста рядом. Сюжеты разные, но героя, цвета и шрифт вы уже узнаёте. Именно поэтому я каждый раз возвращаюсь к исходным материалам бренда.',
  'Покажу и то, что обычно остаётся за кадром. Здесь можно поиграть в поиск лишних деталей. Я проверяю силуэт, ноги, гриву, куда падает тень. Иногда проще забрать один удачный фрагмент и собрать остальное руками.',
  'Чтобы потом не искать этот фрагмент по десятку чатов, я складываю всё на один лист в Figma. Рядом держу логотипы, цвета, шрифты, размеры, удачные запросы. Будущий я за это очень благодарен.',
  'Ещё пара привычек, которые экономят мне время. Пока выбираю идею, беру дешёвые черновики. За высокое разрешение есть смысл платить, когда я уже понимаю, какой конкретно кусок пойдёт в работу.',
  'Часто мне нравится на картинке какая-то одна вещь. Например, как отражается свет на полупрозрачном пластике. Хочется научиться переносить это свойство на другие предметы.',
  'Вот как я собираю такие примеры в Pinterest. Смотрю на фактуру, форму, освещение. Если вижу удачный материал, сохраняю его, даже когда в текущем проекте он мне совершенно не нужен.',
  'Допустим, мне понравился этот объёмный курсор. Я прикладываю его к сообщению и прошу описать, как превратить любой другой предмет в такой же воксельный объект. Важно, чтобы в ответе можно было заменить сам предмет.',
  'Ответ обычно получается длинным. Я вынимаю из него несколько вещей — геометрию, материал, свет и ограничения. А дальше подставляю в начало нужный объект, поворот и положение в кадре.',
  'Проверим на палитре. Слева обычная иконка, в середине описание стиля, справа результат. Я смотрю, сохранились ли узнаваемая форма и отверстие для пальца, когда всё стало состоять из кубиков.',
  'А теперь посмотрите на эти предметы вместе. Для блока «Академии разработки игр» я менял объекты, оставляя описание стиля общим. На сборку блока ушло около часа.',
  'Меня часто интересует, чем именно сделана картинка. Но когда я выбираю инструмент для себя, сначала спрашиваю, что у меня уже есть. Готовое фото, грубый эскиз или пока только мысль?',
  'Например, для удаления фона я могу остаться в Figma, для перевода картинки в вектор взять Recraft, а для разбора референса открыть ChatGPT или Claude. Если нужна 3D-модель, после генерации закладываю время на доработку в Blender.',
  'Напоследок попробуйте показать свою работу одному человеку без всяких пояснений. Спросите, что он увидел и что ему захотелось сделать. По QR-коду я оставил памятку, примеры запросов и список инструментов. Спасибо!'
];

const captions = [
  'Титул доклада','Дизайн-процесс','Этапы и обратные связи','Поиск проблемы','Бриф','От продажи билетов к ассоциациям','Погружение в контекст','Разбор проблемы','Фотографии SECON','Коллаж технологических референсов','Айдентика SECON','Скульптура маскота','Сбор идей','Создание концептов','Три поста с билетами','Повторение образа','Знакомые образы','Соединение образов','Подборка мемов','This is fine и Секонь','Проработка и внедрение','Замена персонажа','Реалистичный огонь','Фетровая комната','Герой за столом','Замена чашки билетами','Слои сцены','Финальный пост','Серия постов','Неудачные генерации','Рабочий лист','Практические советы','Материалы и стиль','Доска референсов','Запрос для разбора стиля','Описание стиля','Палитра в воксельной стилистике','Академия разработки игр','Стек ИИ-инструментов','Инструменты по задачам','QR-код публикации'
];
const viewer = one('#viewer'), screenBox = one('#screen'), slide = one('#slide');
const motion = one('#motion');
const play = one('#play');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
// Positions in the viewer include the additional 09 (1) frame.
const clips = {
  12: [['media/penza.mp4', 'Секонь в Пензе']],
  29: [
    ['media/48-hours.mp4', 'Осталось 48 часов!', 'post first'],
    ['../secon-2026/assets/published05.mp4', 'Зачем бизнесу СЕКОН?', 'post last']
  ],
  34: [['media/references.mp4', 'Просмотр доски референсов']]
};
let visible = false;
let requested = false;

function updatePlayback() {
  const running = requested && visible && !document.hidden;
  motion.classList.toggle('paused', !running);
  play.textContent = requested ? 'Пауза' : 'Пуск';
  for (const video of motion.querySelectorAll("video")) {
    if (!running) video.pause();
    else {
      video.play().catch(error => {
        if (!video.isConnected || error.name === 'AbortError') return;
        requested = false;
        play.textContent = 'Пуск';
      });
    }
  }
}
function loadMotion(number) {
  for (const video of motion.querySelectorAll("video")) {
    video.onplay = video.onpause = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  motion.replaceChildren();
  if (number === 9) {
    motion.innerHTML = '<div class="strip"></div><div class="strip lower"></div>';
  } else if (number === 38) {
    motion.innerHTML = '<div class="academy"><img class="wheel" src="media/wheel.webp" alt=""></div><div class="copy"></div>';
  } else if (clips[number]) {
    for (const [url, label, position = ''] of clips[number]) {
      const video = document.createElement('video');
      video.setAttribute('aria-label', label);
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.controls = number !== 29;
      video.preload = 'metadata';
      video.className = position;
      video.onplay = () => { requested = true; play.textContent = 'Пауза'; };
      video.onpause = () => {
        if (visible && !document.hidden && video.paused) {
          requested = false;
          play.textContent = 'Пуск';
        }
      };
      video.src = url;
      motion.append(video);
    }
  }
  play.hidden = !motion.childElementCount;
  requested = !play.hidden && !reduced.matches;
  updatePlayback();
}
play.onclick = () => { requested = !requested; updatePlayback(); };
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePlayback();
}).observe(screenBox);
document.addEventListener('visibilitychange', updatePlayback);
reduced.addEventListener('change', () => {
  if (reduced.matches) { requested = false; updatePlayback(); }
});

const seek = one('#seek');
seek.max = captions.length;
seek.oninput = () => show(Number(seek.value) - 1);
let index = 0;
function zoom(on) {
  screenBox.classList.toggle('zoom',on);
  screenBox.scrollTo(0,0);
  one('#zoom').textContent = on ? '−' : '+';
  one('#zoom').ariaLabel = on ? 'Уменьшить слайд' : 'Увеличить слайд';
}
function show(next) {
  index = Math.min(captions.length-1, Math.max(0,next));
  zoom(false);
  const source = 'slides/'+(index+1)+'.webp';
  if (slide.getAttribute('src') !== source) slide.src = source;
  slide.alt = captions[index];
  one('#notes p').textContent = speakerNotes[index];
  one('#notes').scrollTop = 0;
  one('#canvas').classList.toggle('portrait', index === 11);
  loadMotion(index+1);
  seek.value = index + 1;
  seek.setAttribute('aria-valuetext', (index+1)+' — '+captions[index]);
  seek.style.setProperty('--progress', (100*index/(captions.length-1))+'%');
  one('output').textContent = String(index+1).padStart(2,'0')+' / '+captions.length;
  one('#prev').disabled = index === 0;
  one('#next').disabled = index === captions.length-1;
}
one('#prev').onclick = () => show(index-1);
one('#next').onclick = () => show(index+1);
one('#zoom').onclick = () => zoom(!screenBox.classList.contains('zoom'));
function fullscreenLabel() {
  const expanded = document.fullscreenElement || viewer.classList.contains('expanded');
  one('#full').ariaLabel = expanded ? 'Свернуть' : 'На весь экран';
  one('#full path').setAttribute('d', expanded
    ? 'M9 3V9H3M15 3V9H21M21 15H15V21M3 15H9V21'
    : 'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15');
}
document.addEventListener('fullscreenchange',fullscreenLabel);
one('#full').onclick = async () => {
  if (document.fullscreenElement) return document.exitFullscreen();
  if (!viewer.classList.contains('expanded') && viewer.requestFullscreen) {
    try { await viewer.requestFullscreen(); return; } catch { /* Embedded browser */ }
  }
  viewer.classList.toggle('expanded');
  fullscreenLabel();
};
viewer.onkeydown = event => {
  if (event.target instanceof HTMLVideoElement) return;
  reveal();
  if(event.key === 'Escape' && viewer.classList.contains('expanded')) one('#full').click();
  if (event.key === 'Escape' && !notes.hidden) toggleNotes(false);
  if(event.target === seek || screenBox.classList.contains('zoom')) return;
  if(event.key === 'ArrowLeft') show(index-1);
  if(event.key === 'ArrowRight') show(index+1);
};
let start;
screenBox.ontouchstart = event => { start = event.touches[0]; };
screenBox.ontouchend = event => {
  if(!start || screenBox.classList.contains('zoom')) return;
  const end = event.changedTouches[0], dx = end.clientX-start.clientX;
  if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(end.clientY-start.clientY)) show(index-Math.sign(dx));
};

const notes = one('#notes');
const notesButton = one('#notesToggle');
const toolbar = one('#toolbar');
let idle;
function reveal() {
  clearTimeout(idle);
  viewer.classList.remove('quiet');
  idle = setTimeout(() => {
    if (toolbar.matches(':active') || !notes.hidden) return;
    if (toolbar.querySelector(':focus-visible')) viewer.focus({preventScroll:true});
    viewer.classList.add('quiet');
  }, 2400);
}
function toggleNotes(open) {
  notes.hidden = !open;
  notesButton.setAttribute('aria-expanded',String(open));
  if (!open) notesButton.focus({preventScroll:true});
  reveal();
}
notesButton.onclick = () => toggleNotes(notes.hidden);
one('#closeNotes').onclick = () => toggleNotes(false);
viewer.addEventListener('pointermove', event => {
  if (event.pointerType === 'mouse') reveal();
});
viewer.addEventListener('pointerup', reveal);
viewer.addEventListener('focusin', reveal);
viewer.addEventListener('focusout', reveal);
document.addEventListener('fullscreenchange', reveal);
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) reveal();
}, {threshold: .65}).observe(viewer);
show(0);

// Bring the example into view as the two lines settle.
const teaser = one('#teaser');
const question = one('.question');

const lines = question.querySelectorAll('span');
const firstView = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('drawn');
  observer.disconnect();
});
firstView.observe(one('.sketch'));
const character = one('.character');
const clamp = x => Math.max(0, Math.min(1, x));
let pending = false;
function compose() {
  pending = false;
  const rect = teaser.getBoundingClientRect();
  const height = innerHeight;
  const pinned = question.offsetHeight;
  if (reduced.matches) {
    for (const target of [...lines, character]) target.removeAttribute('style');
    return;
  }
  if (rect.top > height + 1 || rect.bottom < 0) return;
  const enter = clamp((height - rect.top) / (height * .78));
  const exit = clamp(-rect.top / Math.max(1,rect.height-pinned));
  const distance = (1-enter)**2 * 24;
  lines[0].style.transform = 'translateY('+distance+'px)';
  lines[1].style.transform = 'translateY('+(distance*1.6)+'px)';
  character.style.transform = 'translateY('+((1-enter)*12-exit*2)+'%) scale(' + (.86 + enter*.12 + exit*.02) + ')';
  character.style.opacity = .35 + enter*.65;
}
function schedule() {
  if (!pending) requestAnimationFrame(compose);
  pending = true;
}
addEventListener('scroll', schedule, {passive:true});
addEventListener('resize', schedule);
reduced.addEventListener('change', schedule);
compose();
