/** 4 услуги салона — фото соответствуют описанию */

export const contacts = {
  phone: '+7 (495) 123-45-67',
  phoneHref: 'tel:+74951234567',
  email: 'hello@lane-salon.ru',
  emailHref: 'mailto:hello@lane-salon.ru',
  telegram: 'https://t.me/lane_salon',
  telegramLabel: 'Telegram',
  vk: 'https://vk.com/lane_salon',
  vkLabel: 'ВКонтакте',
  address: 'Москва · Патриаршие · Вт–Вс 10:00–21:00',
}

export const images = {
  heroFace: '/media/hero-nails.jpg',
  heroProduct: '/media/hero-polish.jpg',
  about: '/media/svc-manicure.jpg',
  /** Красивые ресницы — блок записи */
  community: '/media/book-lashes.jpg',
}

export const services = [
  {
    id: 'manicure',
    title: 'Маникюр',
    price: 'от 2 200 ₽',
    image: '/media/svc-manicure.jpg',
    tag: 'хит',
    text: 'Форма + покрытие',
  },
  {
    id: 'pedicure',
    title: 'Педикюр',
    price: 'от 2 800 ₽',
    image: '/media/svc-pedicure.jpg',
    tag: null as string | null,
    text: 'Ногти ног, уход + цвет',
  },
  {
    id: 'lashes',
    title: 'Ресницы',
    price: 'от 2 800 ₽',
    image: '/media/svc-lashes.jpg',
    tag: 'хит',
    text: 'Наращивание, объём',
  },
  {
    id: 'brows',
    title: 'Брови',
    price: 'от 1 800 ₽',
    image: '/media/svc-brows.jpg',
    tag: null as string | null,
    text: 'Форма и цвет',
  },
]
