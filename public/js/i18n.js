/**
 * Переводы RU / KZ / EN и переключение языка.
 *
 * Разметка:
 *   data-i18n="key"                 — заменить textContent
 *   data-i18n-attr="attr:key;..."   — заменить атрибуты (aria-label, placeholder, title)
 * Код:
 *   t('key', { var: value })        — строка с подстановкой {var}
 *   onLangChange(fn)                — подписка на смену языка (для динамических блоков)
 *
 * Код языка для казахского — ISO 639-1 «kk», на кнопке выводится «KZ».
 */

export const LANGS = ['ru', 'kk', 'en'];
const DEFAULT_LANG = 'ru';
const STORAGE_KEY = 'lang';

export const DICT = {
  /* ============================== РУССКИЙ ============================== */
  ru: {
    'meta.title': 'ЭлекСиС — механическая обработка металла в Павлодаре',
    'meta.description': 'Токарная, фрезерная, шлифовальная и электроэрозионная обработка. Детали и запчасти по чертежам для энергетики, машиностроения, горной добычи и нефтегаза. Павлодар, Казахстан.',
    'skip': 'Перейти к содержимому',
    'brand.name': 'ЭлекСиС',
    'brand.tagline': 'Механическая обработка металла',

    'nav.label': 'Основная навигация',
    'nav.about': 'О компании',
    'nav.services': 'Услуги',
    'nav.allServices': 'Все услуги',
    'nav.production': 'Производство',
    'nav.products': 'Продукция',
    'nav.quality': 'Контроль качества',
    'nav.contacts': 'Контакты',
    'nav.open': 'Открыть меню',
    'nav.close': 'Закрыть меню',
    'header.cta': 'Запросить КП',

    'ctl.lang': 'Язык сайта',
    'ctl.themeToDark': 'Включить тёмную тему',
    'ctl.themeToLight': 'Включить светлую тему',
    'ctl.soundOn': 'Звук включён — выключить',
    'ctl.soundOff': 'Звук выключен — включить',

    'hero.carousel': 'Направления работы',
    'hero.dots': 'Выбор слайда',
    'hero.slide': 'Слайд {n} из {total}',
    'hero.eyebrow': 'Промышленное производство | Казахстан, Павлодар',
    'hero.s1.title': 'Механическая обработка металла',
    'hero.s1.lead': 'Изготавливаем детали, комплектующие и запасные части по чертежам и техническим требованиям заказчика.',
    'hero.s2.title': 'Запчасти для ТЭЦ, ГРЭС и ГЭС',
    'hero.s2.lead': 'Валы, втулки, шестерни и узлы для насосов, мельниц и тягодутьевых машин — по образцу или чертежу.',
    'hero.s3.title': 'От одной детали до серии',
    'hero.s3.lead': 'Берём срочные ремонтные заказы и плановые партии. Технологию, срок и цену согласуем до запуска в работу.',
    'hero.ctaPrimary': 'Отправить чертежи на расчёт',
    'hero.ctaSecondary': 'Наши возможности',
    'hero.f1.t': 'Высокая точность',
    'hero.f1.d': 'до 0,01–0,05 мм',
    'hero.f2.t': 'Контроль качества',
    'hero.f2.d': 'на всех этапах',
    'hero.f3.t': 'Соблюдение сроков',
    'hero.f3.d': 'фиксируем в договоре',

    'about.title': 'О компании',
    'about.p1': 'ТОО «ЭлекСиС» — производственная компания из Павлодара. Мы занимаемся механической обработкой металла и изготавливаем детали промышленного назначения.',
    'about.p2': 'Решаем производственные и инженерные задачи предприятий энергетики, машиностроения, горной добычи и нефтегаза: восстанавливаем изношенные детали, изготавливаем замену по образцу, выпускаем серийные партии.',
    'about.p3': 'Работаем с юридическими лицами по договору. Чертежи принимаем в PDF, DWG, DXF и STEP, а если чертежа нет — снимаем размеры с образца и готовим эскиз сами.',
    'about.more': 'Подробнее о компании',
    'about.less': 'Свернуть',
    'about.a1.t': 'Современное оборудование',
    'about.a1.d': 'Станки с ЧПУ и универсальный парк',
    'about.a2.t': 'Опытная команда',
    'about.a2.d': 'Токари, фрезеровщики, технологи',
    'about.a3.t': 'Комплексное изготовление',
    'about.a3.d': 'От заготовки до готового узла',
    'about.a4.t': 'Долгосрочное сотрудничество',
    'about.a4.d': 'Повторные заказы по сохранённым чертежам',

    'services.title': 'Наши услуги',
    'services.lead': 'Полный цикл механической обработки деталей из стали, чугуна, цветных металлов и сплавов',

    'svc.turning.title': 'Токарная обработка',
    'svc.turning.short': 'Валы, втулки, фланцы, резьбы',
    'svc.turning.desc': 'Обработка тел вращения на универсальных токарных станках и станках с ЧПУ — от единичной ремонтной детали до партии.',
    'svc.turning.items': [
      'Наружное и внутреннее точение, расточка',
      'Метрическая, дюймовая и трапецеидальная резьба',
      'Валы, оси, втулки, фланцы, шкивы',
      'Изготовление по образцу, если чертежа нет',
    ],
    'svc.milling.title': 'Фрезерная обработка',
    'svc.milling.short': 'Корпуса, пазы, шлицы, зубья',
    'svc.milling.desc': 'Фрезеровка плоскостей, пазов и контуров, обработка корпусных деталей на вертикальных и горизонтальных станках.',
    'svc.milling.items': [
      'Плоскости, уступы, пазы и карманы',
      'Шпоночные пазы и шлицевые соединения',
      'Нарезание зубьев шестерён и звёздочек',
      'Сверление и расточка отверстий по координатам',
    ],
    'svc.grinding.title': 'Шлифовальная обработка',
    'svc.grinding.short': 'Точные посадочные поверхности',
    'svc.grinding.desc': 'Финишная обработка, когда важны точный размер, геометрия и низкая шероховатость поверхности.',
    'svc.grinding.items': [
      'Круглое наружное и внутреннее шлифование',
      'Плоское шлифование',
      'Посадочные места под подшипники и уплотнения',
      'Обработка после термообработки и наплавки',
    ],
    'svc.edm.title': 'Электроэрозионная обработка',
    'svc.edm.short': 'Сложные контуры в закалённой стали',
    'svc.edm.desc': 'Резка и прошивка токопроводящих материалов любой твёрдости — там, где режущий инструмент не справляется.',
    'svc.edm.items': [
      'Проволочная вырезка контуров',
      'Прошивка глухих отверстий и полостей',
      'Обработка закалённых сталей и твёрдых сплавов',
      'Штампы, матрицы, пуансоны',
    ],
    'svc.parts.title': 'Изготовление деталей и узлов',
    'svc.parts.short': 'От заготовки до сборки',
    'svc.parts.desc': 'Берём на себя весь маршрут: подбор заготовки, механическую обработку, термообработку у партнёров, сборку и контроль.',
    'svc.parts.items': [
      'Запчасти для насосов, редукторов, мельниц, конвейеров',
      'Сварные и сборные узлы',
      'Восстановление изношенных деталей',
      'Серийное изготовление по согласованному графику',
    ],
    'svcModal.what': 'Что делаем',
    'svcModal.quote': 'Рассчитать эту услугу',
    'modal.close': 'Закрыть',

    'ind.title': 'Отрасли применения',
    'ind.energy.t': 'Энергетика',
    'ind.energy.d': 'ТЭЦ, ГРЭС, ГЭС',
    'ind.machine.t': 'Машиностроение',
    'ind.machine.d': 'Детали и узлы оборудования',
    'ind.mining.t': 'Горнодобывающая промышленность',
    'ind.mining.d': 'Запчасти для дробилок и конвейеров',
    'ind.oil.t': 'Нефтегазовая отрасль',
    'ind.oil.d': 'Фланцы, переходники, детали насосов',
    'ind.general.t': 'Общая промышленность',
    'ind.general.d': 'Ремонт и модернизация оборудования',

    'prod.title': 'Производство',
    'prod.lead': 'Собственный цех в Павлодаре: участки токарной, фрезерной, шлифовальной и электроэрозионной обработки.',
    'prod.g1.t': 'Токарный участок',
    'prod.g1.d': 'Универсальные и токарно-винторезные станки, токарные станки с ЧПУ',
    'prod.g2.t': 'Фрезерный участок',
    'prod.g2.d': 'Вертикально- и горизонтально-фрезерные станки, зубофрезерная обработка',
    'prod.g3.t': 'Шлифовальный участок',
    'prod.g3.d': 'Круглошлифовальные и плоскошлифовальные станки',
    'prod.g4.t': 'Электроэрозия',
    'prod.g4.d': 'Проволочно-вырезные и копировально-прошивочные станки',

    'products.title': 'Продукция',
    'products.lead': 'Детали, которые мы делаем чаще всего. Если вашей нет в списке — пришлите чертёж или фото образца.',
    'products.i1': 'Валы и оси',
    'products.i2': 'Шестерни и зубчатые колёса',
    'products.i3': 'Втулки и вкладыши',
    'products.i4': 'Фланцы и переходники',
    'products.i5': 'Звёздочки и шкивы',
    'products.i6': 'Корпусные детали',
    'products.i7': 'Нестандартный крепёж',
    'products.i8': 'Детали насосов и арматуры',

    'quality.title': 'Контроль качества',
    'quality.lead': 'Деталь уходит заказчику только после проверки размеров и соответствия чертежу.',
    'quality.q1.t': 'Входной контроль',
    'quality.q1.d': 'Проверяем марку и сертификаты материала заготовки.',
    'quality.q2.t': 'Операционный контроль',
    'quality.q2.d': 'Замеры после каждой операции — ошибка не уходит дальше станка.',
    'quality.q3.t': 'Приёмочный контроль',
    'quality.q3.d': 'Размеры, допуски и шероховатость проверяем мерительным инструментом.',
    'quality.q4.t': 'Документы',
    'quality.q4.d': 'По запросу прикладываем паспорт изделия и протокол замеров.',

    'cta.title': 'Рассчитаем ваш заказ',
    'cta.text': 'Пришлите чертежи, техническое задание или фото детали — подготовим коммерческое предложение с ценой и сроком изготовления.',
    'cta.attach': 'Прикрепить файлы (чертежи)',
    'cta.drop': 'или перетащите файлы сюда',
    'cta.orEmail': 'или отправьте на e-mail:',

    'contacts.title': 'Контакты',
    'contacts.phone': 'Телефон',
    'contacts.address': 'Адрес',
    'contacts.addressVal': 'Казахстан, г. Павлодар',
    'contacts.hours': 'Режим работы',
    'contacts.hoursVal': 'Пн–Пт, 9:00–18:00',
    'contacts.whatsapp': 'Написать в WhatsApp',
    'contacts.map': 'Павлодар',

    'footer.copy': '© {year} ТОО «ЭлекСиС». Механическая обработка металла, Павлодар.',
    'footer.top': 'Наверх ↑',

    'form.title': 'Запрос коммерческого предложения',
    'form.subtitle': 'Ответим в течение рабочего дня. Поля со звёздочкой обязательны.',
    'form.name': 'Имя',
    'form.company': 'Компания',
    'form.phone': 'Телефон',
    'form.service': 'Вид обработки',
    'form.serviceAny': 'Не знаю / несколько видов',
    'form.comment': 'Комментарий',
    'form.commentPh': 'Материал, количество, желаемый срок…',
    'form.files': 'Чертежи и файлы',
    'form.filesDrop': 'Перетащите файлы сюда или',
    'form.filesBtn': 'выберите на компьютере',
    'form.filesHint': 'PDF, DWG, DXF, STEP, IGES, JPG, PNG, ZIP — до 10 файлов, до 20 МБ каждый',
    'form.fileRemove': 'Удалить файл {name}',
    'form.filesTotal': 'Файлов: {n} · всего {size}',
    'form.consent': 'Согласен на обработку персональных данных',
    'form.submit': 'Отправить заявку',
    'form.sending': 'Отправляем… {p}%',
    'form.successTitle': 'Заявка отправлена',
    'form.successText': 'Номер заявки — {id}. Инженер свяжется с вами в течение рабочего дня.',
    'form.again': 'Отправить ещё одну',

    'err.required': 'Заполните это поле',
    'err.phone': 'Укажите номер полностью, например +7 777 123-45-67',
    'err.email': 'Проверьте адрес e-mail',
    'err.consent': 'Нужно согласие на обработку данных',
    'err.form': 'Проверьте отмеченные поля',
    'err.fileType': '«{name}» — такой тип файла не принимаем',
    'err.fileSize': '«{name}» больше 20 МБ',
    'err.fileCount': 'Можно прикрепить не больше 10 файлов',
    'err.fileTotal': 'Общий размер файлов больше 50 МБ',
    'err.tooLarge': 'Файлы слишком большие для отправки. Отправьте их на {email}.',
    'err.network': 'Не удалось отправить заявку. Проверьте соединение или напишите нам на {email}.',

    'unit.b': 'Б',
    'unit.kb': 'КБ',
    'unit.mb': 'МБ',
  },

  /* ============================== ҚАЗАҚША ============================== */
  kk: {
    'meta.title': 'ЭлекСиС — Павлодарда металды механикалық өңдеу',
    'meta.description': 'Токарлық, фрезерлік, ажарлау және электроэрозиялық өңдеу. Энергетика, машина жасау, тау-кен және мұнай-газ салаларына сызба бойынша бөлшектер мен қосалқы бөлшектер. Павлодар, Қазақстан.',
    'skip': 'Мазмұнға өту',
    'brand.name': 'ЭлекСиС',
    'brand.tagline': 'Металды механикалық өңдеу',

    'nav.label': 'Негізгі навигация',
    'nav.about': 'Компания туралы',
    'nav.services': 'Қызметтер',
    'nav.allServices': 'Барлық қызметтер',
    'nav.production': 'Өндіріс',
    'nav.products': 'Өнімдер',
    'nav.quality': 'Сапа бақылауы',
    'nav.contacts': 'Байланыс',
    'nav.open': 'Мәзірді ашу',
    'nav.close': 'Мәзірді жабу',
    'header.cta': 'КҰ сұрату',

    'ctl.lang': 'Сайт тілі',
    'ctl.themeToDark': 'Қараңғы тақырыпты қосу',
    'ctl.themeToLight': 'Жарық тақырыпты қосу',
    'ctl.soundOn': 'Дыбыс қосулы — өшіру',
    'ctl.soundOff': 'Дыбыс өшірулі — қосу',

    'hero.carousel': 'Жұмыс бағыттары',
    'hero.dots': 'Слайдты таңдау',
    'hero.slide': '{total} слайдтың {n}-і',
    'hero.eyebrow': 'Өнеркәсіптік өндіріс | Қазақстан, Павлодар',
    'hero.s1.title': 'Металды механикалық өңдеу',
    'hero.s1.lead': 'Тапсырыс берушінің сызбалары мен техникалық талаптары бойынша бөлшектер, жинақтауыштар және қосалқы бөлшектер жасаймыз.',
    'hero.s2.title': 'ЖЭО, МАЭС және СЭС үшін қосалқы бөлшектер',
    'hero.s2.lead': 'Сорғыларға, диірмендерге және түтін сорғыш машиналарға арналған біліктер, төлкелер, тісті дөңгелектер мен тораптар — үлгі немесе сызба бойынша.',
    'hero.s3.title': 'Бір бөлшектен сериялық партияға дейін',
    'hero.s3.lead': 'Шұғыл жөндеу тапсырыстарын және жоспарлы партияларды қабылдаймыз. Технологияны, мерзімді және бағаны жұмысты бастамас бұрын келісеміз.',
    'hero.ctaPrimary': 'Сызбаларды есептеуге жіберу',
    'hero.ctaSecondary': 'Біздің мүмкіндіктер',
    'hero.f1.t': 'Жоғары дәлдік',
    'hero.f1.d': '0,01–0,05 мм дейін',
    'hero.f2.t': 'Сапаны бақылау',
    'hero.f2.d': 'барлық кезеңде',
    'hero.f3.t': 'Мерзімдерді сақтау',
    'hero.f3.d': 'шартта бекітеміз',

    'about.title': 'Компания туралы',
    'about.p1': '«ЭлекСиС» ЖШС — Павлодардағы өндірістік компания. Біз металды механикалық өңдеумен айналысамыз және өнеркәсіптік мақсаттағы бөлшектер жасаймыз.',
    'about.p2': 'Энергетика, машина жасау, тау-кен және мұнай-газ кәсіпорындарының өндірістік және инженерлік міндеттерін шешеміз: тозған бөлшектерді қалпына келтіреміз, үлгі бойынша ауыстыратын бөлшек жасаймыз, сериялық партиялар шығарамыз.',
    'about.p3': 'Заңды тұлғалармен шарт бойынша жұмыс істейміз. Сызбаларды PDF, DWG, DXF және STEP форматтарында қабылдаймыз, ал сызба болмаса — үлгіден өлшем алып, эскизді өзіміз дайындаймыз.',
    'about.more': 'Компания туралы толығырақ',
    'about.less': 'Жасыру',
    'about.a1.t': 'Заманауи жабдық',
    'about.a1.d': 'СББ станоктары және әмбебап станоктар паркі',
    'about.a2.t': 'Тәжірибелі команда',
    'about.a2.d': 'Токарьлар, фрезерлеушілер, технологтар',
    'about.a3.t': 'Кешенді өндіру',
    'about.a3.d': 'Дайындамадан дайын торапқа дейін',
    'about.a4.t': 'Ұзақ мерзімді ынтымақтастық',
    'about.a4.d': 'Сақталған сызбалар бойынша қайта тапсырыстар',

    'services.title': 'Біздің қызметтер',
    'services.lead': 'Болаттан, шойыннан, түсті металдар мен қорытпалардан жасалған бөлшектерді механикалық өңдеудің толық циклі',

    'svc.turning.title': 'Токарлық өңдеу',
    'svc.turning.short': 'Біліктер, төлкелер, фланецтер, бұрандалар',
    'svc.turning.desc': 'Әмбебап токарлық станоктарда және СББ станоктарында айналу денелерін өңдеу — жеке жөндеу бөлшегінен партияға дейін.',
    'svc.turning.items': [
      'Сыртқы және ішкі жону, кеңейту',
      'Метрлік, дюймдік және трапециялық бұранда',
      'Біліктер, осьтер, төлкелер, фланецтер, шкивтер',
      'Сызба болмаса, үлгі бойынша жасау',
    ],
    'svc.milling.title': 'Фрезерлік өңдеу',
    'svc.milling.short': 'Корпустар, ойықтар, шлицтер, тістер',
    'svc.milling.desc': 'Тік және көлденең станоктарда жазықтықтарды, ойықтарды және контурларды фрезерлеу, корпустық бөлшектерді өңдеу.',
    'svc.milling.items': [
      'Жазықтықтар, кертпелер, ойықтар мен қалталар',
      'Кілтек ойықтары және шлицті қосылыстар',
      'Тісті дөңгелектер мен жұлдызшалардың тістерін кесу',
      'Координаттар бойынша тесіктерді бұрғылау және кеңейту',
    ],
    'svc.grinding.title': 'Ажарлау өңдеуі',
    'svc.grinding.short': 'Дәл отырғызу беттері',
    'svc.grinding.desc': 'Нақты өлшем, геометрия және беттің төмен кедір-бұдырлығы маңызды болғанда жүргізілетін соңғы өңдеу.',
    'svc.grinding.items': [
      'Дөңгелек сыртқы және ішкі ажарлау',
      'Жазық ажарлау',
      'Мойынтіректер мен тығыздағыштарға арналған отырғызу орындары',
      'Термиялық өңдеуден және балқытып қаптаудан кейінгі өңдеу',
    ],
    'svc.edm.title': 'Электроэрозиялық өңдеу',
    'svc.edm.short': 'Шыңдалған болаттағы күрделі контурлар',
    'svc.edm.desc': 'Кескіш құрал жарамайтын жерде кез келген қаттылықтағы ток өткізгіш материалдарды кесу және тесу.',
    'svc.edm.items': [
      'Контурларды сыммен кесу',
      'Тұйық тесіктер мен қуыстарды тесу',
      'Шыңдалған болаттар мен қатты қорытпаларды өңдеу',
      'Штамптар, матрицалар, пуансондар',
    ],
    'svc.parts.title': 'Бөлшектер мен тораптар жасау',
    'svc.parts.short': 'Дайындамадан құрастыруға дейін',
    'svc.parts.desc': 'Бүкіл жұмыс бағытын өз мойнымызға аламыз: дайындаманы таңдау, механикалық өңдеу, серіктестерде термиялық өңдеу, құрастыру және бақылау.',
    'svc.parts.items': [
      'Сорғыларға, редукторларға, диірмендерге, конвейерлерге қосалқы бөлшектер',
      'Дәнекерленген және құрастырмалы тораптар',
      'Тозған бөлшектерді қалпына келтіру',
      'Келісілген кесте бойынша сериялық өндіру',
    ],
    'svcModal.what': 'Не істейміз',
    'svcModal.quote': 'Осы қызметті есептеу',
    'modal.close': 'Жабу',

    'ind.title': 'Қолдану салалары',
    'ind.energy.t': 'Энергетика',
    'ind.energy.d': 'ЖЭО, МАЭС, СЭС',
    'ind.machine.t': 'Машина жасау',
    'ind.machine.d': 'Жабдық бөлшектері мен тораптары',
    'ind.mining.t': 'Тау-кен өнеркәсібі',
    'ind.mining.d': 'Ұсатқыштар мен конвейерлерге қосалқы бөлшектер',
    'ind.oil.t': 'Мұнай-газ саласы',
    'ind.oil.d': 'Фланецтер, өтпелер, сорғы бөлшектері',
    'ind.general.t': 'Жалпы өнеркәсіп',
    'ind.general.d': 'Жабдықты жөндеу және жаңғырту',

    'prod.title': 'Өндіріс',
    'prod.lead': 'Павлодардағы жеке цех: токарлық, фрезерлік, ажарлау және электроэрозиялық өңдеу учаскелері.',
    'prod.g1.t': 'Токарлық учаске',
    'prod.g1.d': 'Әмбебап және токарлық-бұрандакескіш станоктар, СББ токарлық станоктары',
    'prod.g2.t': 'Фрезерлік учаске',
    'prod.g2.d': 'Тік және көлденең фрезерлік станоктар, тіс фрезерлеу',
    'prod.g3.t': 'Ажарлау учаскесі',
    'prod.g3.d': 'Дөңгелек ажарлау және жазық ажарлау станоктары',
    'prod.g4.t': 'Электроэрозия',
    'prod.g4.d': 'Сыммен кесетін және көшіріп тесетін станоктар',

    'products.title': 'Өнімдер',
    'products.lead': 'Біз жиі жасайтын бөлшектер. Егер сіздікі тізімде болмаса — сызбаны немесе үлгінің фотосын жіберіңіз.',
    'products.i1': 'Біліктер мен осьтер',
    'products.i2': 'Тісті дөңгелектер',
    'products.i3': 'Төлкелер мен ендірмелер',
    'products.i4': 'Фланецтер мен өтпелер',
    'products.i5': 'Жұлдызшалар мен шкивтер',
    'products.i6': 'Корпустық бөлшектер',
    'products.i7': 'Стандартты емес бекіткіштер',
    'products.i8': 'Сорғылар мен арматура бөлшектері',

    'quality.title': 'Сапа бақылауы',
    'quality.lead': 'Бөлшек өлшемдері мен сызбаға сәйкестігі тексерілгеннен кейін ғана тапсырыс берушіге жіберіледі.',
    'quality.q1.t': 'Кіріс бақылауы',
    'quality.q1.d': 'Дайындама материалының маркасы мен сертификаттарын тексереміз.',
    'quality.q2.t': 'Операциялық бақылау',
    'quality.q2.d': 'Әр операциядан кейін өлшейміз — қате станоктан әрі кетпейді.',
    'quality.q3.t': 'Қабылдау бақылауы',
    'quality.q3.d': 'Өлшемдерді, шақтамаларды және кедір-бұдырлықты өлшеу құралымен тексереміз.',
    'quality.q4.t': 'Құжаттар',
    'quality.q4.d': 'Сұраныс бойынша бұйым паспорты мен өлшеу хаттамасын береміз.',

    'cta.title': 'Тапсырысыңызды есептейміз',
    'cta.text': 'Сызбаларды, техникалық тапсырманы немесе бөлшектің фотосын жіберіңіз — бағасы мен дайындау мерзімі көрсетілген коммерциялық ұсыныс дайындаймыз.',
    'cta.attach': 'Файлдарды тіркеу (сызбалар)',
    'cta.drop': 'немесе файлдарды осында сүйреңіз',
    'cta.orEmail': 'немесе e-mail арқылы жіберіңіз:',

    'contacts.title': 'Байланыс',
    'contacts.phone': 'Телефон',
    'contacts.address': 'Мекенжай',
    'contacts.addressVal': 'Қазақстан, Павлодар қ.',
    'contacts.hours': 'Жұмыс уақыты',
    'contacts.hoursVal': 'Дс–Жм, 9:00–18:00',
    'contacts.whatsapp': 'WhatsApp-қа жазу',
    'contacts.map': 'Павлодар',

    'footer.copy': '© {year} «ЭлекСиС» ЖШС. Металды механикалық өңдеу, Павлодар.',
    'footer.top': 'Жоғарыға ↑',

    'form.title': 'Коммерциялық ұсыныс сұрату',
    'form.subtitle': 'Жұмыс күні ішінде жауап береміз. Жұлдызшасы бар өрістер міндетті.',
    'form.name': 'Аты',
    'form.company': 'Компания',
    'form.phone': 'Телефон',
    'form.service': 'Өңдеу түрі',
    'form.serviceAny': 'Білмеймін / бірнеше түрі',
    'form.comment': 'Түсініктеме',
    'form.commentPh': 'Материал, саны, қажетті мерзім…',
    'form.files': 'Сызбалар мен файлдар',
    'form.filesDrop': 'Файлдарды осында сүйреңіз немесе',
    'form.filesBtn': 'компьютерден таңдаңыз',
    'form.filesHint': 'PDF, DWG, DXF, STEP, IGES, JPG, PNG, ZIP — 10 файлға дейін, әрқайсысы 20 МБ-қа дейін',
    'form.fileRemove': '{name} файлын жою',
    'form.filesTotal': 'Файлдар: {n} · барлығы {size}',
    'form.consent': 'Дербес деректерімді өңдеуге келісемін',
    'form.submit': 'Өтінімді жіберу',
    'form.sending': 'Жіберілуде… {p}%',
    'form.successTitle': 'Өтінім жіберілді',
    'form.successText': 'Өтінім нөмірі — {id}. Инженер жұмыс күні ішінде сізбен хабарласады.',
    'form.again': 'Тағы біреуін жіберу',

    'err.required': 'Бұл өрісті толтырыңыз',
    'err.phone': 'Нөмірді толық көрсетіңіз, мысалы +7 777 123-45-67',
    'err.email': 'E-mail мекенжайын тексеріңіз',
    'err.consent': 'Деректерді өңдеуге келісім қажет',
    'err.form': 'Белгіленген өрістерді тексеріңіз',
    'err.fileType': '«{name}» — бұл файл түрін қабылдамаймыз',
    'err.fileSize': '«{name}» 20 МБ-тан үлкен',
    'err.fileCount': '10 файлдан артық тіркеуге болмайды',
    'err.fileTotal': 'Файлдардың жалпы көлемі 50 МБ-тан асады',
    'err.tooLarge': 'Файлдар жіберу үшін тым үлкен. Оларды {email} мекенжайына жіберіңіз.',
    'err.network': 'Өтінімді жіберу мүмкін болмады. Байланысты тексеріңіз немесе бізге {email} мекенжайына жазыңыз.',

    'unit.b': 'Б',
    'unit.kb': 'КБ',
    'unit.mb': 'МБ',
  },

  /* ============================== ENGLISH ============================== */
  en: {
    'meta.title': 'ElekSiS — metal machining in Pavlodar, Kazakhstan',
    'meta.description': 'Turning, milling, grinding and EDM. Parts and spare parts made to drawings for power generation, machine building, mining and oil & gas. Pavlodar, Kazakhstan.',
    'skip': 'Skip to content',
    'brand.name': 'ElekSiS',
    'brand.tagline': 'Metal machining',

    'nav.label': 'Main navigation',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.allServices': 'All services',
    'nav.production': 'Production',
    'nav.products': 'Products',
    'nav.quality': 'Quality control',
    'nav.contacts': 'Contacts',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'header.cta': 'Request a quote',

    'ctl.lang': 'Site language',
    'ctl.themeToDark': 'Switch to dark theme',
    'ctl.themeToLight': 'Switch to light theme',
    'ctl.soundOn': 'Sound on — turn off',
    'ctl.soundOff': 'Sound off — turn on',

    'hero.carousel': 'What we do',
    'hero.dots': 'Choose a slide',
    'hero.slide': 'Slide {n} of {total}',
    'hero.eyebrow': 'Industrial manufacturing | Pavlodar, Kazakhstan',
    'hero.s1.title': 'Metal machining',
    'hero.s1.lead': 'We make parts, components and spare parts to your drawings and technical requirements.',
    'hero.s2.title': 'Spare parts for power plants',
    'hero.s2.lead': 'Shafts, bushings, gears and assemblies for pumps, mills and draft fans — from a sample or a drawing.',
    'hero.s3.title': 'From a single part to a batch',
    'hero.s3.lead': 'We take urgent repair jobs and planned batches. Process, lead time and price are agreed before work starts.',
    'hero.ctaPrimary': 'Send drawings for a quote',
    'hero.ctaSecondary': 'Our capabilities',
    'hero.f1.t': 'High precision',
    'hero.f1.d': 'down to 0.01–0.05 mm',
    'hero.f2.t': 'Quality control',
    'hero.f2.d': 'at every stage',
    'hero.f3.t': 'On-time delivery',
    'hero.f3.d': 'fixed in the contract',

    'about.title': 'About us',
    'about.p1': 'ElekSiS LLP is a manufacturing company based in Pavlodar. We machine metal and produce parts for industrial use.',
    'about.p2': 'We solve production and engineering problems for power, machine-building, mining and oil & gas companies: restoring worn parts, reproducing parts from samples and running series batches.',
    'about.p3': 'We work with companies under contract. Drawings are accepted as PDF, DWG, DXF or STEP; if there is no drawing, we measure the sample and prepare a sketch ourselves.',
    'about.more': 'More about us',
    'about.less': 'Show less',
    'about.a1.t': 'Modern equipment',
    'about.a1.d': 'CNC and conventional machines',
    'about.a2.t': 'Experienced team',
    'about.a2.d': 'Turners, millers, process engineers',
    'about.a3.t': 'Full-cycle manufacturing',
    'about.a3.d': 'From blank to finished assembly',
    'about.a4.t': 'Long-term partnership',
    'about.a4.d': 'Repeat orders from stored drawings',

    'services.title': 'Our services',
    'services.lead': 'Full-cycle machining of parts made of steel, cast iron, non-ferrous metals and alloys',

    'svc.turning.title': 'Turning',
    'svc.turning.short': 'Shafts, bushings, flanges, threads',
    'svc.turning.desc': 'Machining of rotational parts on conventional and CNC lathes, from a one-off repair part to a batch.',
    'svc.turning.items': [
      'External and internal turning, boring',
      'Metric, inch and trapezoidal threads',
      'Shafts, axles, bushings, flanges, pulleys',
      'Parts made from a sample when there is no drawing',
    ],
    'svc.milling.title': 'Milling',
    'svc.milling.short': 'Housings, slots, splines, gear teeth',
    'svc.milling.desc': 'Milling of flat surfaces, slots and contours; machining of housings on vertical and horizontal machines.',
    'svc.milling.items': [
      'Flat faces, shoulders, slots and pockets',
      'Keyways and spline joints',
      'Gear and sprocket tooth cutting',
      'Coordinate drilling and boring',
    ],
    'svc.grinding.title': 'Grinding',
    'svc.grinding.short': 'Precision fits and finishes',
    'svc.grinding.desc': 'Finishing operations when exact size, geometry and low surface roughness matter.',
    'svc.grinding.items': [
      'External and internal cylindrical grinding',
      'Surface grinding',
      'Bearing and seal seats',
      'Finishing after heat treatment or hardfacing',
    ],
    'svc.edm.title': 'EDM machining',
    'svc.edm.short': 'Complex contours in hardened steel',
    'svc.edm.desc': 'Electrical discharge cutting and sinking of conductive materials of any hardness, where cutting tools can’t do the job.',
    'svc.edm.items': [
      'Wire EDM contour cutting',
      'Sinker EDM for blind holes and cavities',
      'Hardened steels and hard alloys',
      'Dies, matrices and punches',
    ],
    'svc.parts.title': 'Parts and assemblies',
    'svc.parts.short': 'From blank to assembly',
    'svc.parts.desc': 'We handle the whole route: sourcing blanks, machining, heat treatment through partners, assembly and inspection.',
    'svc.parts.items': [
      'Spare parts for pumps, gearboxes, mills and conveyors',
      'Welded and bolted assemblies',
      'Restoration of worn parts',
      'Series production on an agreed schedule',
    ],
    'svcModal.what': 'What we do',
    'svcModal.quote': 'Get a quote for this service',
    'modal.close': 'Close',

    'ind.title': 'Industries we serve',
    'ind.energy.t': 'Power generation',
    'ind.energy.d': 'Thermal, CHP and hydro plants',
    'ind.machine.t': 'Machine building',
    'ind.machine.d': 'Equipment parts and assemblies',
    'ind.mining.t': 'Mining',
    'ind.mining.d': 'Crusher and conveyor parts',
    'ind.oil.t': 'Oil & gas',
    'ind.oil.d': 'Flanges, adapters, pump parts',
    'ind.general.t': 'General industry',
    'ind.general.d': 'Equipment repair and upgrades',

    'prod.title': 'Production',
    'prod.lead': 'Our own workshop in Pavlodar with turning, milling, grinding and EDM sections.',
    'prod.g1.t': 'Turning section',
    'prod.g1.d': 'Conventional and screw-cutting lathes, CNC lathes',
    'prod.g2.t': 'Milling section',
    'prod.g2.d': 'Vertical and horizontal milling machines, gear hobbing',
    'prod.g3.t': 'Grinding section',
    'prod.g3.d': 'Cylindrical and surface grinders',
    'prod.g4.t': 'EDM',
    'prod.g4.d': 'Wire-cut and sinker EDM machines',

    'products.title': 'Products',
    'products.lead': 'The parts we make most often. If yours isn’t listed, send us a drawing or a photo of the sample.',
    'products.i1': 'Shafts and axles',
    'products.i2': 'Gears and gear wheels',
    'products.i3': 'Bushings and bearing shells',
    'products.i4': 'Flanges and adapters',
    'products.i5': 'Sprockets and pulleys',
    'products.i6': 'Housings',
    'products.i7': 'Custom fasteners',
    'products.i8': 'Pump and valve parts',

    'quality.title': 'Quality control',
    'quality.lead': 'A part leaves the shop only after its dimensions and drawing compliance have been checked.',
    'quality.q1.t': 'Incoming inspection',
    'quality.q1.d': 'We check the grade and certificates of the blank material.',
    'quality.q2.t': 'In-process inspection',
    'quality.q2.d': 'Measurements after every operation, so an error never gets past the machine.',
    'quality.q3.t': 'Final inspection',
    'quality.q3.d': 'Dimensions, tolerances and roughness are checked with measuring instruments.',
    'quality.q4.t': 'Documentation',
    'quality.q4.d': 'On request we provide a product passport and a measurement report.',

    'cta.title': 'We’ll price your order',
    'cta.text': 'Send drawings, a spec or a photo of the part, and we’ll prepare a quote with price and lead time.',
    'cta.attach': 'Attach files (drawings)',
    'cta.drop': 'or drop files here',
    'cta.orEmail': 'or email them to:',

    'contacts.title': 'Contacts',
    'contacts.phone': 'Phone',
    'contacts.address': 'Address',
    'contacts.addressVal': 'Pavlodar, Kazakhstan',
    'contacts.hours': 'Working hours',
    'contacts.hoursVal': 'Mon–Fri, 9:00–18:00',
    'contacts.whatsapp': 'Message on WhatsApp',
    'contacts.map': 'Pavlodar',

    'footer.copy': '© {year} ElekSiS LLP. Metal machining, Pavlodar.',
    'footer.top': 'Back to top ↑',

    'form.title': 'Request a quote',
    'form.subtitle': 'We reply within one business day. Fields marked with * are required.',
    'form.name': 'Name',
    'form.company': 'Company',
    'form.phone': 'Phone',
    'form.service': 'Type of work',
    'form.serviceAny': 'Not sure / several',
    'form.comment': 'Comment',
    'form.commentPh': 'Material, quantity, required date…',
    'form.files': 'Drawings and files',
    'form.filesDrop': 'Drag files here or',
    'form.filesBtn': 'browse your computer',
    'form.filesHint': 'PDF, DWG, DXF, STEP, IGES, JPG, PNG, ZIP — up to 10 files, 20 MB each',
    'form.fileRemove': 'Remove file {name}',
    'form.filesTotal': 'Files: {n} · {size} total',
    'form.consent': 'I agree to the processing of my personal data',
    'form.submit': 'Send request',
    'form.sending': 'Sending… {p}%',
    'form.successTitle': 'Request sent',
    'form.successText': 'Your request number is {id}. An engineer will contact you within one business day.',
    'form.again': 'Send another one',

    'err.required': 'Please fill in this field',
    'err.phone': 'Enter the full number, e.g. +7 777 123 4567',
    'err.email': 'Check the email address',
    'err.consent': 'Consent to data processing is required',
    'err.form': 'Please check the highlighted fields',
    'err.fileType': '“{name}” — this file type is not accepted',
    'err.fileSize': '“{name}” is larger than 20 MB',
    'err.fileCount': 'You can attach up to 10 files',
    'err.fileTotal': 'Total file size exceeds 50 MB',
    'err.tooLarge': 'The files are too large to send. Please email them to {email}.',
    'err.network': 'Couldn’t send the request. Check your connection or email us at {email}.',

    'unit.b': 'B',
    'unit.kb': 'KB',
    'unit.mb': 'MB',
  },
};

/* ------------------------------ Логика ------------------------------ */

let current = detectLang();
const listeners = new Set();

function detectLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch { /* приватный режим */ }
  return DEFAULT_LANG;
}

export function getLang() {
  return current;
}

/** Перевод по ключу. Если в выбранном языке ключа нет — берём русский. */
export function t(key, vars) {
  let value = DICT[current][key] ?? DICT[DEFAULT_LANG][key];
  if (value === undefined) {
    console.warn(`[i18n] нет перевода: ${key}`);
    return key;
  }
  if (typeof value === 'string' && vars) {
    value = value.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? vars[name] : m));
  }
  return value;
}

export function onLangChange(fn) {
  listeners.add(fn);
}

/** Подставить переводы во всё, что размечено data-i18n внутри root. */
export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = key === 'footer.copy' ? t(key, { year: new Date().getFullYear() }) : t(key);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key) el.setAttribute(attr, t(key));
    });
  });

  if (root === document) {
    document.title = t('meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === current));
    });
  }
}

/**
 * Сменить язык: короткое затухание контента, подстановка текстов,
 * обновление <html lang>, сохранение выбора и уведомление подписчиков.
 */
export function setLang(lang, { animate = true } = {}) {
  if (!LANGS.includes(lang)) return;
  const changed = lang !== current;
  current = lang;
  try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }

  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const apply = () => {
    root.lang = lang;
    applyTranslations();
    listeners.forEach((fn) => fn(lang));
  };

  if (!animate || !changed || reduced) {
    apply();
    return;
  }
  root.classList.add('lang-switching');
  setTimeout(() => {
    apply();
    requestAnimationFrame(() => root.classList.remove('lang-switching'));
  }, 160);
}

/** Привязать кнопки [data-lang] и применить сохранённый язык без анимации. */
export function initI18n({ onSwitch } = {}) {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang === current) return;
      setLang(btn.dataset.lang);
      onSwitch?.();
    });
  });
  setLang(current, { animate: false });
  document.documentElement.classList.remove('i18n-pending');
}
