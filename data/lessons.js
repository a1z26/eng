// 24 темы грамматики. *звёздочки* в примерах выделяют изучаемую форму.
// tasks: [предложение с ___, допустимые ответы, пояснение]
// test: [предложение, верный ответ, неверные варианты]
window.LESSONS = [
{
  title: "Глагол to be",
  why: "В русском «я дома» обходится без глагола. В английском глагол нужен всегда.",
  rules: ["I am, you / we / they are, he / she / it is.", "Отрицание: добавляем not. I'm not, she isn't, they aren't.", "Вопрос: меняем местами. Are you ready? Is he at home?"],
  trap: "Не «I tired», а «I'm tired». Возраст тоже через be: I'm 25, а не I have 25.",
  ex: [["I*'m* tired today.", "Я сегодня уставший / уставшая."], ["She *isn't* at work.", "Она не на работе."], ["*Are* you ready?", "Вы готовы?"], ["We*'re* from Kazakhstan.", "Мы из Казахстана."], ["It*'s* cold outside.", "На улице холодно."]],
  tasks: [["My brother ___ a doctor.", ["is"], "He → is."], ["They ___ not at home now.", ["are"], "They → are."], ["___ you hungry?", ["are"], "В вопросе are стоит перед you."], ["I ___ 30 years old.", ["am"], "Возраст — через be."], ["Where ___ my keys?", ["are"], "Keys — множественное число."], ["It ___ (not) expensive, only five dollars.", ["isn't", "is not"], "It → isn't."]],
  test: ["My parents ___ at home now.", "are", ["is", "be"]]
},
{
  title: "Present Simple: привычки и факты",
  why: "Это время для всего, что происходит регулярно или верно вообще: работа, привычки, вкусы.",
  rules: ["I / you / we / they work. He / she / it works.", "После -ch, -sh, -s, -x, -o добавляем -es: watches, goes.", "Согласная + y даёт -ies: study → studies. Исключение: have → has.", "Always, usually, often, never стоят перед глаголом: I often walk."],
  trap: "Самая частая ошибка даже на высоком уровне — забыть -s: she works, а не she work.",
  ex: [["She *works* in a bank.", "Она работает в банке."], ["I usually *get* up at seven.", "Я обычно встаю в семь."], ["He *has* two sisters.", "У него две сестры."], ["My friend *studies* design.", "Мой друг изучает дизайн."], ["The shop *closes* at nine.", "Магазин закрывается в девять."]],
  tasks: [["My sister ___ (live) in Almaty.", ["lives"], "She → -s."], ["We ___ (drink) coffee every morning.", ["drink"], "We — без окончания."], ["He ___ (watch) TV in the evening.", ["watches"], "После -ch пишем -es."], ["She ___ (have) a new phone.", ["has"], "Have → has."], ["The bus ___ (go) to the city centre.", ["goes"], "После -o пишем -es."], ["Tom ___ (study) every day.", ["studies"], "Согласная + y → -ies."]],
  test: ["She usually ___ to work by bus.", "goes", ["go", "is go"]]
},
{
  title: "Вопросы и отрицания с do и does",
  why: "Большинству глаголов для вопроса и отрицания нужен помощник: do или does.",
  rules: ["Отрицание: I don't know. She doesn't know.", "Вопрос: Do you work? Does he work?", "Вопросительное слово — в начало: Where do you live?", "Does забирает -s себе: Does she work?, а не Does she works?"],
  trap: "С be помощник не нужен: Are you busy?, а не Do you be busy?",
  ex: [["I *don't* understand this word.", "Я не понимаю это слово."], ["She *doesn't* eat meat.", "Она не ест мясо."], ["Where *do* you live?", "Где вы живёте?"], ["*Does* he speak English?", "Он говорит по-английски?"], ["What time *does* the film start?", "Во сколько начинается фильм?"]],
  tasks: [["___ you like spicy food?", ["do"], "You → do."], ["He ___ (not) drive a car.", ["doesn't", "does not"], "He → doesn't."], ["Where ___ she work?", ["does"], "She → does."], ["Does he ___ (play) football?", ["play"], "После does глагол без -s."], ["We ___ (not) have a car.", ["don't", "do not"], "We → don't."], ["How much ___ it cost?", ["does"], "It → does."]],
  test: ["___ your brother speak English?", "Does", ["Do", "Is"]]
},
{
  title: "Артикли a, an, the",
  why: "Артикль отвечает на вопрос: собеседник знает, о каком именно предмете речь?",
  rules: ["A / an — один из многих, впервые: I bought a book.", "An — перед гласным звуком: an apple, an hour. Но: a university.", "The — понятно, какой именно: The book is great.", "Без артикля — множественное или неисчисляемое вообще: I like books. I drink water."],
  trap: "С профессией в единственном числе нужен артикль: I'm a designer, а не I'm designer.",
  ex: [["I need *a* new laptop.", "Мне нужен новый ноутбук."], ["She's *an* engineer.", "Она инженер."], ["Can you close *the* door, please?", "Закройте, пожалуйста, дверь."], ["I don't like coffee.", "Я не люблю кофе."], ["*The* sun is very bright today.", "Солнце сегодня очень яркое."]],
  tasks: [["He's ___ teacher.", ["a"], "Профессия — с a."], ["I'll be back in ___ hour.", ["an"], "H не читается, звук гласный."], ["I saw a cat. ___ cat was black.", ["the"], "Второе упоминание: уже ясно, какая."], ["___ moon is beautiful tonight.", ["the"], "Луна такая одна."], ["She wants to go to ___ university in London.", ["a"], "Первый звук — [j], согласный."], ["Is there ___ bank near here?", ["a"], "Любой банк, не конкретный."]],
  test: ["I bought a jacket and a hat. ___ jacket was cheap.", "The", ["A", "An"]]
},
{
  title: "Present Continuous: прямо сейчас",
  why: "В русском одно настоящее время, в английском разница важна: I work — вообще, I'm working — сейчас.",
  rules: ["Be + глагол с -ing: I'm reading, she's cooking.", "Сейчас или временно: I'm living with my parents this month.", "Know, like, want, need, understand обычно не ставим в -ing.", "Сигналы: now, at the moment, today, this week."],
  trap: "Нужны обе части: She is working. Ни «she working», ни «she is work».",
  ex: [["I*'m working* from home today.", "Сегодня я работаю из дома."], ["What *are* you *doing*?", "Что вы делаете?"], ["She*'s talking* on the phone.", "Она говорит по телефону."], ["It *isn't raining* now.", "Сейчас дождя нет."], ["I *want* a cup of tea.", "Я хочу чашку чая."]],
  tasks: [["Be quiet! The baby ___ (sleep).", ["is sleeping", "'s sleeping"], "Происходит сейчас."], ["I ___ (know) the answer.", ["know"], "Know не ставим в -ing."], ["They ___ (watch) a film at the moment.", ["are watching", "'re watching"], "At the moment → Continuous."], ["He ___ (go) to the gym every Monday.", ["goes"], "Every Monday — привычка, Present Simple."], ["Why ___ you crying?", ["are"], "Be перед подлежащим."], ["We ___ (not, work) today.", ["aren't working", "are not working", "'re not working"], "Today — временно."]],
  test: ["Look! It ___.", "is snowing", ["snows", "snowing"]]
},
{
  title: "Much, many, some, any",
  why: "Английские существительные делятся на те, что можно посчитать, и те, что нельзя. От этого зависят слова «много» и «мало».",
  rules: ["Считаем: many friends, a few friends.", "Не считаем: much time, a little time.", "A lot of подходит к обоим: a lot of friends, a lot of time.", "Some — в утверждениях и предложениях, any — в вопросах и отрицаниях."],
  trap: "Advice, information, money, news, furniture в английском неисчисляемые: some advice, the news is good.",
  ex: [["I don't have *much* time.", "У меня мало времени."], ["How *many* people are coming?", "Сколько человек придёт?"], ["Would you like *some* tea?", "Хотите чаю?"], ["There isn't *any* milk.", "Молока нет."], ["Can you give me *some* advice?", "Можете дать мне совет?"]],
  tasks: [["How ___ money do you need?", ["much"], "Money не считаем штуками."], ["How ___ languages do you speak?", ["many"], "Languages считаем."], ["I have a ___ questions. (несколько)", ["few"], "A few — для исчисляемых."], ["We don't have ___ bread.", ["any", "much"], "В отрицании any (или much)."], ["Just a ___ sugar, please. (немного)", ["little"], "A little — для неисчисляемых."], ["The news ___ good today.", ["is"], "News — единственное число."]],
  test: ["How ___ water do you drink every day?", "much", ["many", "few"]]
},
{
  title: "There is, there are и место",
  why: "Русское «на столе лежит книга» по-английски начинается с there is.",
  rules: ["There is a book. There are two books.", "Отрицание: there isn't a lift, there aren't any shops.", "Вопрос: Is there a pharmacy near here?", "In — внутри, on — на поверхности, at — в точке: in the bag, on the table, at the bus stop."],
  trap: "There is сообщает, что предмет есть. It is описывает уже названный: There's a café. It's nice.",
  ex: [["*There's* a good café near my house.", "Рядом с моим домом есть хорошее кафе."], ["*There are* five people in my team.", "В моей команде пять человек."], ["*Is there* a pharmacy near here?", "Здесь рядом есть аптека?"], ["*There aren't* any free tables.", "Свободных столиков нет."], ["I'm *at* the bus stop.", "Я на остановке."]],
  tasks: [["___ is a problem with my order.", ["there"], "Сообщаем, что проблема есть."], ["There ___ a lot of cars in the street.", ["are"], "Cars — множественное."], ["___ there a lift in this building?", ["is"], "Вопрос про один предмет."], ["Your phone is ___ the table.", ["on"], "На поверхности."], ["The keys are ___ my bag.", ["in"], "Внутри."], ["There ___ any eggs in the fridge. (нет)", ["aren't", "are not"], "Eggs — множественное, отрицание."]],
  test: ["___ two banks in this street.", "There are", ["There is", "They are"]]
},
{
  title: "Past Simple: что произошло",
  why: "Главное время для рассказов: законченное действие в прошлом.",
  rules: ["Правильные глаголы: + -ed. Work → worked, study → studied, stop → stopped.", "Неправильные учим с примерами: go → went, see → saw, buy → bought.", "Форма одна для всех лиц: I went, she went.", "Сигналы: yesterday, last week, two days ago, in 2020."],
  trap: "Не смешивайте с was: «I went», а не «I was went».",
  ex: [["I *went* to bed late yesterday.", "Вчера я поздно лёг / легла спать."], ["We *watched* a great film last night.", "Вчера вечером мы посмотрели отличный фильм."], ["She *bought* a ticket online.", "Она купила билет онлайн."], ["They *moved* here two years ago.", "Они переехали сюда два года назад."], ["He *told* me the truth.", "Он сказал мне правду."]],
  tasks: [["I ___ (see) Anna yesterday.", ["saw"], "See → saw."], ["We ___ (stop) at a small café.", ["stopped"], "Согласная удваивается."], ["She ___ (write) me an email last week.", ["wrote"], "Write → wrote."], ["He ___ (study) in Astana in 2020.", ["studied"], "Y → -ied."], ["They ___ (come) home at midnight.", ["came"], "Come → came."], ["I ___ (lose) my keys two days ago.", ["lost"], "Lose → lost."]],
  test: ["We ___ to the cinema yesterday.", "went", ["go", "were go"]]
},
{
  title: "Вопросы и отрицания в прошлом",
  why: "Помощник did показывает прошлое, поэтому сам глагол возвращается в начальную форму.",
  rules: ["Отрицание: I didn't go.", "Вопрос: Did you go? Where did you go?", "С be без did: I wasn't there. Were you there?", "Was — I / he / she / it. Were — you / we / they."],
  trap: "Прошлое отмечаем один раз: «I didn't go», а не «I didn't went».",
  ex: [["I *didn't see* your message.", "Я не видел(а) ваше сообщение."], ["What *did* you *do* yesterday?", "Что вы делали вчера?"], ["*Were* you at home last night?", "Вы были дома вчера вечером?"], ["The food *wasn't* very good.", "Еда была не очень."], ["Why *did* she *leave* so early?", "Почему она ушла так рано?"]],
  tasks: [["___ you sleep well?", ["did"], "Вопрос в прошлом → did."], ["I didn't ___ (buy) anything.", ["buy"], "После didn't — начальная форма."], ["They ___ (not, be) at the party.", ["weren't", "were not"], "С be без did."], ["Where ___ you born?", ["were"], "Born — через be."], ["When did he ___ (call) you?", ["call"], "После did — начальная форма."], ["She ___ (not, like) the film.", ["didn't like", "did not like"], "Didn't + глагол."]],
  test: ["I ___ him at the meeting yesterday.", "didn't see", ["didn't saw", "don't saw"]]
},
{
  title: "Past Continuous: фон рассказа",
  why: "Past Continuous рисует фон, Past Simple — событие, которое его прервало.",
  rules: ["Was / were + -ing: I was sleeping, they were talking.", "Фон + событие: I was cooking when you called.", "Два процесса одновременно — while: While I was reading, he was cooking.", "В конкретный момент: At 8 pm I was driving."],
  trap: "Цепочку событий рассказываем в Past Simple: I got up, had breakfast and left.",
  ex: [["I *was sleeping* when you called.", "Я спал(а), когда вы позвонили."], ["What *were* you *doing* at eight?", "Что вы делали в восемь?"], ["It *was raining* when we left.", "Когда мы уходили, шёл дождь."], ["They *weren't listening* to me.", "Они меня не слушали."], ["I saw him while I *was waiting* for the bus.", "Я увидел(а) его, пока ждал(а) автобус."]],
  tasks: [["I ___ (cook) when the phone rang.", ["was cooking"], "Фон → was + -ing."], ["While we were walking, it ___ (start) to rain.", ["started"], "Событие → Past Simple."], ["What ___ you doing at 10 pm?", ["were"], "You → were."], ["He broke his leg while he ___ (ski).", ["was skiing"], "Процесс после while."], ["I got up and ___ (have) breakfast.", ["had"], "Цепочка событий."], ["They ___ (not, sleep) at midnight.", ["weren't sleeping", "were not sleeping"], "They → weren't."]],
  test: ["I ___ dinner when she arrived.", "was having", ["had been", "am having"]]
},
{
  title: "Будущее: will, going to, Present Continuous",
  why: "Выбор формы показывает, когда было принято решение.",
  rules: ["Going to — план или видимые признаки: I'm going to learn English.", "Will — решение сейчас, обещание, прогноз: I'll help you.", "Present Continuous — договорённость: I'm meeting Ann at six.", "После when, if, before, after будущее не ставим: when I come home."],
  trap: "Решили только что? I'll take it, а не I take it.",
  ex: [["I*'m going to* change my job.", "Я собираюсь сменить работу."], ["I*'ll call* you back in five minutes.", "Я перезвоню через пять минут."], ["We*'re meeting* at six tomorrow.", "Завтра мы встречаемся в шесть."], ["I think it *will be* fine.", "Думаю, всё будет хорошо."], ["I'll text you when I *get* home.", "Я напишу, когда доберусь домой."]],
  tasks: [["The phone's ringing. I ___ answer it! (решение сейчас)", ["will", "'ll"], "Спонтанное решение → will."], ["Look at the sky! It's ___ to rain.", ["going"], "Видимые признаки → going to."], ["I'll tell him when I ___ (see) him.", ["see"], "После when — настоящее."], ["We ___ going to buy a flat next year.", ["are", "'re"], "Be going to."], ["Don't worry, I ___ (not) tell anyone.", ["won't", "will not"], "Обещание: won't."], ["What are you ___ (do) tonight?", ["doing"], "Планы на вечер → Present Continuous."]],
  test: ["I'll call you when I ___ home.", "get", ["will get", "got"]]
},
{
  title: "Can, must, have to, should",
  why: "Эти слова меняют оттенок: могу, обязан, стоит.",
  rules: ["Can / could — умение, возможность, просьба: Could you help me?", "Have to — так требуют обстоятельства: I have to work.", "Should — совет: You should see a doctor.", "Mustn't — нельзя. Don't have to — не обязательно."],
  trap: "После can, must, should нет to: I can swim, а не I can to swim.",
  ex: [["*Could* you *repeat* that, please?", "Повторите, пожалуйста."], ["I *have to* get up early tomorrow.", "Завтра мне нужно рано встать."], ["You *should* get some rest.", "Вам стоит отдохнуть."], ["You *don't have to* pay now.", "Платить сейчас не обязательно."], ["You *mustn't* park here.", "Здесь нельзя парковаться."]],
  tasks: [["You look ill. You ___ see a doctor. (совет)", ["should"], "Совет → should."], ["She ___ to work on Saturdays. (вынуждена)", ["has"], "She → has to."], ["It's free. You don't ___ to pay.", ["have"], "Не обязательно → don't have to."], ["___ you speak more slowly, please? (вежливо)", ["could", "can", "would"], "Вежливая просьба → could."], ["I can't ___ (find) my phone.", ["find"], "После can — глагол без to."], ["You ___ smoke here. It's a hospital. (нельзя)", ["mustn't", "must not", "can't", "cannot"], "Запрет → mustn't или can't."]],
  test: ["Tomorrow is Sunday, so I ___ get up early.", "don't have to", ["mustn't to", "haven't"]]
},
{
  title: "Сравнения",
  why: "Короткие слова меняют окончание, длинные берут помощника more или most.",
  rules: ["Короткие: cheap → cheaper → the cheapest.", "Длинные: expensive → more expensive → the most expensive.", "Особые: good → better → the best, bad → worse → the worst.", "Одинаково: as tall as. Не такой: not as tall as."],
  trap: "Или -er, или more: better, а не more better. И сравниваем через than, а не that.",
  ex: [["This phone is *cheaper than* that one.", "Этот телефон дешевле того."], ["It's *the best* restaurant in the city.", "Это лучший ресторан в городе."], ["English is *easier than* I thought.", "Английский легче, чем мне казалось."], ["Today is *as cold as* yesterday.", "Сегодня так же холодно, как вчера."], ["My new job is *more interesting*.", "Моя новая работа интереснее."]],
  tasks: [["My room is ___ (big) than yours.", ["bigger"], "Согласная удваивается."], ["This is the ___ (bad) day of my life.", ["worst"], "Bad → the worst."], ["Trains are ___ comfortable than buses.", ["more"], "Длинное слово → more."], ["She's older ___ me.", ["than"], "Сравнение через than."], ["He's not as tall ___ his father.", ["as"], "As … as."], ["I feel ___ (good) today than yesterday.", ["better"], "Good → better."]],
  test: ["This hotel is ___ than the other one.", "better", ["more good", "the best"]]
},
{
  title: "Present Perfect: опыт и результат",
  why: "Время связывает прошлое с настоящим: важно, что есть сейчас, а не когда это случилось.",
  rules: ["Have / has + третья форма: I've seen, she's gone.", "Опыт: Have you ever been to London? I've never tried sushi.", "Результат сейчас: I've lost my keys (и не могу войти).", "Just, already — в середине: I've just eaten. Yet — в конце: not yet."],
  trap: "Been to — съездил и вернулся. Gone to — уехал и ещё там.",
  ex: [["*Have* you ever *been* to London?", "Вы когда-нибудь были в Лондоне?"], ["I*'ve lost* my passport.", "Я потерял(а) паспорт."], ["She*'s* just *left*.", "Она только что ушла."], ["I *haven't finished* yet.", "Я ещё не закончил(а)."], ["We*'ve* already *eaten*.", "Мы уже поели."]],
  tasks: [["I've never ___ (try) Indian food.", ["tried"], "Третья форма: tried."], ["She ___ already done it.", ["has", "'s"], "She → has."], ["Have you ever ___ (see) the ocean?", ["seen"], "See → saw → seen."], ["I haven't read it ___. (ещё)", ["yet"], "Yet — в конце отрицания."], ["He has ___ (break) his phone.", ["broken"], "Break → broke → broken."], ["___ they arrived yet?", ["have"], "They → have."]],
  test: ["Have you ever ___ to Japan?", "been", ["was", "be"]]
},
{
  title: "Present Perfect или Past Simple",
  why: "По-русски и то и другое — «я видел этот фильм». Решает один вопрос: сказано ли, когда?",
  rules: ["Время названо → Past Simple: I saw it yesterday.", "Время не названо или не важно → Present Perfect: I've seen it.", "Период ещё идёт → Perfect: I've had three meetings today.", "Разговор часто начинается в Perfect, а детали — в Past: Have you been there? When did you go?"],
  trap: "С yesterday, ago, last, in 2020 Present Perfect не используем.",
  ex: [["I*'ve seen* this film before.", "Я уже видел(а) этот фильм раньше."], ["I *saw* it last week.", "Я смотрел(а) его на прошлой неделе."], ["*Have* you *had* lunch today?", "Вы сегодня обедали?"], ["When *did* you *arrive*?", "Когда вы приехали?"], ["I*'ve had* three meetings today.", "У меня сегодня уже было три встречи."]],
  tasks: [["I ___ (meet) him two years ago.", ["met"], "Ago → Past Simple."], ["I ___ never been to Paris.", ["have", "'ve"], "Опыт → Perfect."], ["She ___ (buy) this car in 2022.", ["bought"], "Год назван."], ["When ___ you start this job?", ["did"], "When → Past Simple."], ["We ___ already seen this film.", ["have", "'ve"], "Already, время не названо."], ["They ___ (go) to Spain last summer.", ["went"], "Last summer → Past."]],
  test: ["I ___ this book last year.", "read", ["have read", "have readed"]]
},
{
  title: "For, since и Present Perfect Continuous",
  why: "«Я живу здесь пять лет» — в русском настоящее, в английском Perfect: действие началось в прошлом и длится.",
  rules: ["Have been + -ing: I've been learning English for a month.", "For — сколько длится: for two hours.", "Since — с какого момента: since Monday, since 2020.", "Know, be, have, like — обычный Perfect: I've known her for years."],
  trap: "Не «I live here since 2020», а «I've lived here since 2020».",
  ex: [["I*'ve been learning* English *for* two months.", "Я учу английский два месяца."], ["She*'s lived* here *since* 2020.", "Она живёт здесь с 2020 года."], ["How long *have* you *known* him?", "Сколько вы его знаете?"], ["It*'s been raining* all day.", "Дождь идёт весь день."], ["I*'ve been waiting for* an hour.", "Я жду уже час."]],
  tasks: [["I've known her ___ ten years.", ["for"], "Длительность → for."], ["He has worked here ___ March.", ["since"], "Момент начала → since."], ["I have ___ waiting for an hour.", ["been"], "Have been + -ing."], ["How long ___ you lived here?", ["have"], "How long + Perfect."], ["She's been ___ (study) since morning.", ["studying"], "-ing после been."], ["We ___ (be) friends since school.", ["have been", "'ve been"], "Be не ставим в Continuous здесь."]],
  test: ["I ___ here since 2019.", "have lived", ["live", "am living"]]
},
{
  title: "Глагол после глагола: to или -ing",
  why: "Форму второго глагола определяет первый. Учить лучше сразу парой.",
  rules: ["С to: want, need, decide, hope, plan, would like.", "С -ing: enjoy, finish, avoid, mind, keep, suggest.", "После предлога всегда -ing: good at cooking, before leaving.", "«Чтобы» = to: I came to help."],
  trap: "«Я хочу, чтобы ты пришёл» — I want you to come, а не I want that you come.",
  ex: [["I *want to learn* English quickly.", "Я хочу быстро выучить английский."], ["I *enjoy cooking* for my friends.", "Мне нравится готовить для друзей."], ["I *want you to come* with us.", "Я хочу, чтобы вы пошли с нами."], ["She's good *at explaining* things.", "Она хорошо объясняет."], ["We *decided to stay* at home.", "Мы решили остаться дома."]],
  tasks: [["I enjoy ___ (read) before bed.", ["reading"], "Enjoy + -ing."], ["She decided ___ (leave) early.", ["to leave"], "Decide + to."], ["He finished ___ (work) at six.", ["working"], "Finish + -ing."], ["I want you ___ (help) me.", ["to help"], "Want + кого + to."], ["Thank you for ___ (come).", ["coming"], "После предлога -ing."], ["I hope ___ (see) you soon.", ["to see"], "Hope + to."]],
  test: ["I enjoy ___ to music.", "listening", ["to listen", "listen"]]
},
{
  title: "Предлоги времени и глаголы с предлогами",
  why: "Предлоги не переводятся один в один, поэтому их запоминают вместе со словом.",
  rules: ["At — точное время: at six, at night, at the weekend.", "On — день и дата: on Monday, on 5 May.", "In — месяц, год, часть дня: in June, in 2025, in the morning.", "Сочетания: wait for, listen to, depend on, look at, talk about."],
  trap: "После last, next, this, every предлог не нужен: last Monday, а не on last Monday.",
  ex: [["The meeting is *on* Monday *at* ten.", "Встреча в понедельник в десять."], ["I was born *in* May.", "Я родился / родилась в мае."], ["It *depends on* the weather.", "Это зависит от погоды."], ["*Listen to* me, please.", "Послушайте меня, пожалуйста."], ["I'm *waiting for* a friend.", "Я жду друга."]],
  tasks: [["See you ___ Friday!", ["on"], "День → on."], ["I get up ___ seven.", ["at"], "Время → at."], ["We moved here ___ 2021.", ["in"], "Год → in."], ["What are you listening ___?", ["to"], "Listen to."], ["I'm waiting ___ the bus.", ["for"], "Wait for."], ["I work best ___ the morning.", ["in"], "Часть дня → in."]],
  test: ["My exam is ___ 5 June.", "on", ["in", "at"]]
},
{
  title: "Условия: если … , то …",
  why: "Две базовые модели: то, что верно всегда, и то, что реально может случиться.",
  rules: ["Всегда верно: If you heat ice, it melts.", "Реальное будущее: If it rains, I'll stay at home.", "После if — настоящее, will живёт в другой половине.", "Unless = if not: I'll go unless it rains."],
  trap: "«Если я буду» — If I have time, а не If I will have time.",
  ex: [["*If* it *rains*, we*'ll stay* at home.", "Если пойдёт дождь, мы останемся дома."], ["I*'ll help* you *if* I *have* time.", "Я помогу, если будет время."], ["*If* you *don't hurry*, you*'ll miss* the bus.", "Если не поторопитесь, опоздаете на автобус."], ["What *will* you *do if* he *says* no?", "Что вы сделаете, если он откажет?"], ["I won't go *unless* you come too.", "Я не пойду, если вы не пойдёте."]],
  tasks: [["If I ___ (see) her, I'll tell her.", ["see"], "После if — настоящее."], ["If you study every day, you ___ (speak) well.", ["will speak", "'ll speak"], "Результат → will."], ["We'll be late if we ___ (not, leave) now.", ["don't leave", "do not leave"], "Отрицание в настоящем."], ["If he ___ (call), I'll let you know.", ["calls"], "He → -s."], ["I'll come ___ I'm busy. (если только не)", ["unless"], "Unless = if not."], ["If you mix blue and yellow, you ___ (get) green.", ["get", "will get", "'ll get"], "Верно всегда → настоящее."]],
  test: ["If it ___ tomorrow, we'll stay at home.", "rains", ["will rain", "rained"]]
},
{
  title: "Если бы: воображаемые ситуации",
  why: "Чтобы показать нереальность, английский сдвигает время на шаг назад.",
  rules: ["If + Past Simple, would + глагол: If I had money, I would travel.", "Речь о настоящем, хотя форма прошедшая.", "С be часто were для всех: If I were you, I would wait.", "Could = смог бы: If I had a car, I could drive you."],
  trap: "Would не ставим после if: If I had, а не If I would have.",
  ex: [["*If* I *had* more time, I*'d learn* Spanish.", "Если бы у меня было больше времени, я бы учил(а) испанский."], ["*If* I *were* you, I *wouldn't worry*.", "На вашем месте я бы не волновался / не волновалась."], ["What *would* you *do if* you *won* a million?", "Что бы вы сделали, если бы выиграли миллион?"], ["I*'d go if* it *weren't* so far.", "Я бы пошёл / пошла, если бы это не было так далеко."], ["*If* we *had* a car, we *could* go today.", "Если бы у нас была машина, мы могли бы поехать сегодня."]],
  tasks: [["If I ___ (have) a dog, I'd call it Max.", ["had"], "После if — Past."], ["If I ___ you, I'd take the job.", ["were", "was"], "If I were you."], ["She ___ help us if she could.", ["would", "'d"], "Воображаемый результат → would."], ["What would you do if you ___ (lose) your phone?", ["lost"], "Lose → lost."], ["If he ___ (know) the answer, he'd tell us.", ["knew"], "Know → knew."], ["I would ___ (travel) more if I had money.", ["travel"], "После would — начальная форма."]],
  test: ["If I ___ rich, I would buy a house by the sea.", "were", ["am", "would be"]]
},
{
  title: "Пассив: важно действие, а не кто",
  why: "Если неважно или неизвестно, кто сделал, начинаем с предмета.",
  rules: ["Be + третья форма: It is made. It was stolen.", "Время показывает be: is built, was built, will be built.", "Кто сделал — через by: written by Orwell.", "Прямо сейчас: It is being repaired."],
  trap: "Be обязателен: «The house was built», а не «The house built».",
  ex: [["This phone *is made* in China.", "Этот телефон сделан в Китае."], ["My bike *was stolen* last week.", "На прошлой неделе у меня украли велосипед."], ["The book *was written by* George Orwell.", "Книгу написал Джордж Оруэлл."], ["Breakfast *is included* in the price.", "Завтрак включён в стоимость."], ["You*'ll be told* tomorrow.", "Вам скажут завтра."]],
  tasks: [["English is ___ (speak) all over the world.", ["spoken"], "Третья форма: spoken."], ["The house ___ built in 1990.", ["was"], "Год в прошлом → was."], ["The letters ___ sent yesterday.", ["were"], "Множественное, прошлое."], ["The results will ___ announced on Friday.", ["be"], "Will be + третья форма."], ["This photo was taken ___ my sister.", ["by"], "Кто сделал → by."], ["Coffee is ___ (grow) in Brazil.", ["grown"], "Grow → grew → grown."]],
  test: ["This bridge ___ in 1950.", "was built", ["built", "is built"]]
},
{
  title: "Who, which, that: который",
  why: "Одним придаточным можно заменить два коротких предложения — и речь сразу звучит взрослее.",
  rules: ["Люди — who, предметы — which, that — и то и другое.", "Место — where, принадлежность — whose.", "That можно убрать, если дальше идёт подлежащее: the film (that) I saw.", "После who, which, that глагол не теряем: the man who lives here."],
  trap: "Не дублируйте предмет: «the book that I read», а не «the book that I read it».",
  ex: [["She's the woman *who* helped me.", "Это женщина, которая мне помогла."], ["This is the book *that* I told you about.", "Это книга, о которой я вам говорил(а)."], ["I know a place *where* we can talk.", "Я знаю место, где мы можем поговорить."], ["I have a friend *whose* father is a pilot.", "У меня есть друг, чей отец пилот."], ["The film *we watched* was boring.", "Фильм, который мы смотрели, был скучным."]],
  tasks: [["The man ___ lives next door is a chef.", ["who", "that"], "Человек → who."], ["This is the app ___ helps me study.", ["that", "which"], "Предмет → that / which."], ["That's the café ___ we first met.", ["where"], "Место → where."], ["I met a girl ___ brother is famous.", ["whose"], "Чей → whose."], ["People who ___ (work) at night need more rest.", ["work"], "People — множественное."], ["The phone ___ I bought is already broken.", ["that", "which"], "Предмет; здесь that можно и убрать."]],
  test: ["The woman ___ called you is my boss.", "who", ["which", "where"]]
},
{
  title: "Косвенная речь и вежливые вопросы",
  why: "Нужно, чтобы пересказывать разговоры и спрашивать мягче: Could you tell me …?",
  rules: ["Время сдвигается назад: «I'm busy» → She said she was busy.", "Will → would, can → could.", "Say без адресата, tell с адресатом: he said, he told me.", "В косвенном вопросе порядок прямой: Do you know where he is?"],
  trap: "«Can you tell me where the station is?», а не «where is the station».",
  ex: [["She *said* she *was* tired.", "Она сказала, что устала."], ["He *told me* he *would* call.", "Он сказал мне, что позвонит."], ["Could you tell me *where the station is*?", "Не подскажете, где вокзал?"], ["I don't know *what he wants*.", "Я не знаю, чего он хочет."], ["She *asked if* I *was* married.", "Она спросила, в браке ли я."]],
  tasks: [["He ___ me that he was busy.", ["told"], "С адресатом → told."], ["She said she ___ (can) help.", ["could"], "Can → could."], ["Do you know what time it ___?", ["is"], "Прямой порядок: it is."], ["They said they ___ (will) come.", ["would"], "Will → would."], ["He asked ___ I liked coffee. (ли)", ["if", "whether"], "«Ли» → if."], ["I don't know where she ___ (live).", ["lives"], "Без does, поэтому -s."]],
  test: ["Could you tell me where ___?", "the bank is", ["is the bank", "does the bank"]]
},
{
  title: "Used to и be used to",
  why: "Похожи внешне, но значат разное: «раньше делал» и «привык».",
  rules: ["Used to + глагол — раньше, а теперь нет: I used to smoke.", "Отрицание и вопрос: didn't use to, did you use to.", "Be used to + -ing или предмет — привык: I'm used to getting up early.", "Get used to — привыкать: You'll get used to it."],
  trap: "Для привычек сейчас used to не подходит: I usually run, а не I use to run.",
  ex: [["I *used to live* in a small town.", "Раньше я жил(а) в маленьком городе."], ["She *didn't use to like* tea.", "Раньше она не любила чай."], ["I*'m used to working* at night.", "Я привык(ла) работать ночью."], ["You*'ll get used to* it.", "Вы к этому привыкнете."], ["*Did* you *use to play* sports?", "Вы раньше занимались спортом?"]],
  tasks: [["I used to ___ (play) the piano.", ["play"], "Used to + начальная форма."], ["He's used to ___ (live) alone.", ["living"], "Привык → -ing."], ["We didn't ___ to have a car.", ["use"], "После didn't — use."], ["It's hard to ___ used to the cold.", ["get"], "Привыкать → get used to."], ["Did she ___ to work here?", ["use"], "После did — use."], ["I'm used ___ the noise.", ["to"], "Be used to + предмет."]],
  test: ["I ___ smoke, but I stopped two years ago.", "used to", ["use to", "am used to"]]
}
];
