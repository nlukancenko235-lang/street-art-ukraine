/**
 * Street Art Ukraine - Топ-10 муралів (згідно зі списком)
 * Локалізація: Україна
 */

const artworks = [
  {
    id: 1,
    title: "Берегиня",
    author: "Julien Malland (Seth)",
    description: "Величезний мурал на Майдані Незалежності. Зображує дівчину в традиційному українському вбранні, символізує захист та материнство.",
    city: "Київ, Майдан Незалежності",
    image: "https://mistokyia.ua/wp-content/uploads/2024/05/mural-bereginya-1130x650.jpg",
    lat: 50.4501,
    lng: 30.5234,
    medium: "Аерозольна фарба",
    year: "2015",
    status: "Збережено",
    views: "150k"
  },
  {
    id: 2,
    title: "Кит",
    author: "Kailas-V",
    description: "Найбільший мурал-триптих в Україні, внесений до Національного реєстру рекордів. Зображує кита в космосі, що символізує свободу думки.",
    city: "Харків, вул. Клочківська",
    image: "https://kharkovgo.com/wp-content/uploads/2021/07/120064812_985028198640045_5395329094916109750_n.jpg",
    lat: 50.0050,
    lng: 36.2230,
    medium: "Фасадна фарба",
    year: "2017",
    status: "Збережено",
    views: "95k"
  },
  {
    id: 3,
    title: "Мілана",
    author: "Олександр Корбан",
    description: "Зображення маленької дівчинки, чия мама загинула при обстрілі у 2015 році. Став символом миру та трагедії Маріуполя.",
    city: "Маріуполь (до 2022 року)",
    image: "https://akhmetovfoundation.org/ckeditor_assets/old_site/34346/8G7A9733.jpg",
    lat: 47.0971,
    lng: 37.5412,
    medium: "Аерозольна фарба",
    year: "2018",
    status: "Знищено / Під окупацією",
    views: "210k"
  },
  {
    id: 4,
    title: "Дом-кросворд",
    author: "Сергій Петлюк",
    description: "30-метровий мурал, де зашифровані імена відомих діячів культури. Слова можна розгадати тільки в темну пору доби завдяки спеціальній фарбі.",
    city: "Львів, вул. Сахарова",
    image: "https://cdn.lviv-future.com.ua/wp-content/uploads/sites/12/2022/01/000.jpg",
    lat: 49.8276,
    lng: 24.0153,
    medium: "Світловідбивна фарба",
    year: "2008",
    status: "Збережено",
    views: "67k"
  },
  {
    id: 5,
    title: "Привид Києва",
    author: "Андрій Ковтун",
    description: "Мурал, присвячений легендарному пілоту-захиснику столичного неба. Це збірний образ пілотів 40-ї бригади тактичної авіації, які захищали Київ у перші дні повномасштабного вторгнення.",
    city: "Київ, вул. Межигірська, 3",
    image: "https://upload.wikimedia.org/wikipedia/uk/8/8e/%D0%9F%D1%80%D0%B8%D0%B2%D0%B8%D0%B4_%D0%9A%D0%B8%D1%94%D0%B2%D0%B0_2022.jpg",
    lat: 50.4632,
    lng: 30.5186,
    medium: "Аерозольна фарба",
    year: "2022",
    status: "Збережено",
    views: "89.3k"
  },
  {
    id: 6,
    title: "Портрет Сергія Нігояна",
    author: "Alex Maksiov",
    description: "Мурал, присвячений першому загиблому герою Небесної Сотні. Виконаний у техніці реалізму.",
    city: "Київ, вул. Михайлівська",
    image: "https://cans.com.ua/files/uploads/Blog%20Posts/photo_2023-02-12_16-46-33.jpg",
    lat: 50.4529,
    lng: 30.5143,
    medium: "Аерозольна фарба",
    year: "2015",
    status: "Збережено",
    views: "115k"
  },
  {
    id: 7,
    title: "Рукавичка",
    author: "Команда 'Mural Social Club'",
    description: "Яскравий мурал у стилі народної казки, який став місцевою визначною пам'яткою Маріуполя.",
    city: "Маріуполь (до 2022 року)",
    image: "https://static.rayon.in.ua/Attaches/2023/04/03/33d4634a07ae671d5bf4973b1e8bc6ee.jpg",
    lat: 47.1000,
    lng: 37.5500,
    medium: "Аерозоль",
    year: "2017",
    status: "Знищено / Під окупацією",
    views: "34k"
  },
  {
    id: 8,
    title: "Пан і Пані",
    author: "Олександр Бріцев",
    description: "Унікальний сюрреалістичний мурал на житловому будинку, що зображує традиційні образи в незвичному форматі.",
    city: "Дніпро, ж/м Сонячний",
    image: "https://komanchi.com.ua/wp-content/uploads/2020/11/mural-pan-i-pani-dnepra.jpg",
    lat: 48.4647,
    lng: 35.0462,
    medium: "Фасадна фарба",
    year: "2017",
    status: "Збережено",
    views: "58k"
  },
  {
    id: 9,
    title: "Свята Джавеліна",
    author: "Андрій Палваль",
    description: "Сучасний патріотичний мурал, створений під час війни. Став одним із головних символів українського спротиву.",
    city: "Рівне, вул. Коновальця",
    image: "https://bzh.life/static/img/2/8/283888951_5726998870663498_5283397885301113211_490x327.jpg",
    lat: 50.6199,
    lng: 26.2516,
    medium: "Аерозольна фарба",
    year: "2022",
    status: "Збережено",
    views: "280k"
  },
  {
    id: 10,
    title: "Піднятися з бруду",
    author: "Mata Ruda",
    description: "Відома робота, що закликає до саморозвитку та подолання життєвих труднощів, виконана в яскравих кольорах.",
    city: "Київ, вул. Верхній Вал",
    image: "https://bzh.life/static/ckef/img/2017/content-streetarttoday-bkfoxx-bestmuralsofthemonth.jpg",
    lat: 50.4628,
    lng: 30.5180,
    medium: "Аерозольна фарба",
    year: "2017",
    status: "Збережено",
    views: "49k"
  }
];

export default artworks;