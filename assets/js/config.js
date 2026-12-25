/* ==========================================================================
   ЕДИНЫЙ КОНФИГ САЙТА
   --------------------------------------------------------------------------
   Здесь меняется всё: имена, дата, тексты, фотографии, адрес,
   палитра dress code и настройки анкеты. HTML трогать не нужно.
   Пути к изображениям — относительно index.html.
   ========================================================================== */

window.WEDDING = {
  /* --- Мета ------------------------------------------------------------- */
  theme: {
    paper: "#F7F1E7",
  },
  meta: {
    title: "Евгений и Анна — 10 февраля 2027",
    description:
      "Свадебное приглашение Евгения и Анны. 10 февраля 2027 года, Санкт-Петербург, Александровский парк. Подтвердите своё присутствие.",
    ogImage: "assets/img/og-cover.jpg",
    themeColor: "#F7F1E7",
  },

  /* --- Пара и событие ---------------------------------------------------- */
  couple: {
    groom: "Евгений",
    bride: "Анна",
    monogram: "Е & А",
    heroAmpersand: "&",
  },
  event: {
    label: "WEDDING DAY",
    dateDisplay: "10.02.2027",
    dateShort: "10.02.2027",
    dateLong: "10 февраля 2027",
    invitationLine:
      "Приглашаем вас разделить с нами самый тёплый день нашей жизни",
    scrollHint: "Листай ниже",
    photoCaption: "OUR STORY",
    heroPhoto: {
      src: "assets/img/couple-hero-1500.jpg",
      srcset:
        "assets/img/couple-hero-900.jpg 900w, assets/img/couple-hero-1500.jpg 1500w",
      webpSrcset:
        "assets/img/couple-hero-900.webp 900w, assets/img/couple-hero-1500.webp 1500w",
      alt: "",
    },
  },

  /* --- Приглашение ---------------------------------------------------- */
  invitation: {
    eyebrow: "Invitation",
    title: "Дорогие наши родные и близкие",
    paragraphs: [
      "В нашей жизни начинается новая глава, и мы хотим разделить этот особенный день с самыми дорогими людьми",
      [
        "Будем счастливы видеть вас на нашей свадьбе",
        "10 февраля 2027 года",
        "в Санкт-Петербурге",
      ],
    ],
    signature: "с любовью, Евгений и Анна",
    circles: [
      {
        src: "assets/img/circle-2.jpg",
        webp: "assets/img/circle-2.webp",
        alt: "Евгений и Анна на зимней прогулке",
      },
    ],
  },

  /* --- Место ---------------------------------------------------------- */
  venue: {
    eyebrow: "Location",
    name: "Александровский парк",
    address: "Александровский парк, 1А, Санкт-Петербург, 197198",
    addressLines: ["Александровский парк, 1А", "Санкт-Петербург, 197198"],
    note: "Свадебный ужин и программа пройдут в историческом павильоне Александровского парка",
    mapUrl:
      "https://yandex.ru/maps/2/saint-petersburg/house/aleksandrovskiy_park_1a/Z0kYdQdpS0cGQFtjfXV0cnpiYQ==/?ll=30.309110%2C59.953765&z=14",
    mapLabel: "Открыть карту",
    photo: {
      src: "assets/img/al-park.jpg",
      webp: "assets/img/al-park.webp",
      alt: "Банкетный зал с хрустальными люстрами в Александровском парке",
      caption: "Александровский парк, банкетный зал",
    },
  },

  /* --- Программа ------------------------------------------------------ */
  program: {
    eyebrow: "Wedding program",
    title: "Программа дня",
    subtitle: "Каждый час этого дня мы хотим провести с вами",
    items: [
      {
        time: "11:30",
        title: "Встречаемся в ЗАГСе",
        description: "Собираемся во втором дворце бракосочетания",
        icon: "rings",
      },
      {
        time: "12:30",
        title: "Трансфер гостей",
        description: "Вместе едем к месту празднования",
        icon: "transfer",
      },
      {
        time: "14:00",
        title: "Welcome",
        description: "Знакомимся и начинаем праздновать",
        icon: "sparkles",
      },
      {
        time: "15:00",
        title: "Праздничный ужин",
        description: "Ужин, тосты и тёплые слова самых близких",
        icon: "dinner",
      },
      {
        time: "22:00",
        title: "Завершение банкета",
        description: "Обнимаемся на прощание и увозим с собой этот день",
        icon: "moon",
      },
    ],
  },

  /* --- Dress code ----------------------------------------------------- */
  dressCode: {
    eyebrow: "Dress code",
    title: "Dress code",
    subtitle:
      "Будем благодарны, если вы поддержите атмосферу и цветовую концепцию нашего праздника",
    groups: [
      {
        label: "Для неё",
        palette: [
          { key: "indigo", name: "Vintage Indigo", hex: "#4A4E69" },
          { key: "butter", name: "Buttercream", hex: "#F2E0C2" },
          { key: "blush", name: "Blush Pink", hex: "#EFD2CD" },
          { key: "mist", name: "Angel Falls", hex: "#B3C6D1" },
        ],
      },
      {
        label: "Для него",
        palette: [
          { key: "noir", name: "Black", hex: "#1C1C1E" },
          { key: "sapphire", name: "Vintage Indigo", hex: "#4A4E69" },
          // Плитка-картинка вместо образца цвета: plus ставит знак «+»
          // перед ней, hex не нужен.
          {
            image: "assets/img/shirt.png",
            webp: "assets/img/shirt.webp",
            name: "White Shirt",
            alt: "Белая рубашка — образец dress code",
            plus: true,
          },
        ],
      },
    ],
    note: "Торжественный формат: просим воздержаться от джинсов и спортивной обуви",
  },

  /* --- Анкета ----------------------------------------------------------- */
  rsvp: {
    navLabel: "Анкета",
    formTitle: "Анкета гостя — подтверждение присутствия",
    organizer: {
      label: "Организатор",
      text: "Дорогие друзья, если вы захотите подготовить для нас сюрприз или у вас будут вопросы, касающиеся мероприятия, можете обращаться к нашему организатору",
      name: "Юлия",
      phoneDisplay: "+7 981 788-42-28",
      phoneHref: "tel:+79817884228",
    },
    title: "Пожалуйста, подтвердите своё присутствие",
    subtitle: "Нам важно знать, сможете ли вы разделить с нами этот день",
    form: {
      // Яндекс Форма: код встраивания из задания
      embedScript: "https://forms.yandex.ru/_static/embed.js",
      src: "https://forms.yandex.ru/cloud/6b2d95f02c4f89a3a7dd8b97?iframe=1",
      publicUrl: "https://forms.yandex.ru/cloud/6b2d95f02c4f89a3a7dd8b97",
      name: "ya-form-6b2d95f02c4f89a3a7dd8b97",
      width: 650,
      height: 660,
    },
    fallbackNote:
      "Если анкета не отображается, откройте её по нажатию на ссылку",
    unavailable: {
      title: "Анкета не загрузилась",
      text: "Откройте её по нажатию на ссылку — форма откроется в новой вкладке",
    },
    success: {
      text: "Чтобы отправить форму повторно, обновите сайт или",
      actionLabel: "нажмите сюда",
    },
  },

  /* --- Финал ---------------------------------------------------------- */
  finale: {
    quote: ["С любовью", "и в предвкушении нашего дня"],
    date: "10.02.2027",
    city: "Санкт-Петербург",
    photo: {
      src: "assets/img/photo-down-2000.jpg",
      srcset:
        "assets/img/photo-down-1200.jpg 1200w, assets/img/photo-down-2000.jpg 2000w",
      webpSrcset:
        "assets/img/photo-down-1200.webp 1200w, assets/img/photo-down-2000.webp 2000w",
      sizes: "100vw",
      alt: "Евгений и Анна на берегу моря",
    },
    backToTop: "Наверх",
  },
};
