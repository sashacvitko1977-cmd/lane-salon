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
  community: '/media/book-lashes.jpg',
}

export const services = [
  {
    id: 'manicure',
    title: 'Маникюр',
    price: 'от 2 200 ₽',
    image: '/media/svc-manicure.jpg',
    tag: 'хит',
    text: 'Аппаратный или комбинированный маникюр: обработка кутикулы, идеальная форма и стойкое покрытие. Подберём оттенок под ваш стиль — от nude до яркого акцента.',
  },
  {
    id: 'pedicure',
    title: 'Педикюр',
    price: 'от 2 800 ₽',
    image: '/media/svc-pedicure.jpg',
    tag: null as string | null,
    text: 'Бережный уход за стопами и ногтями ног: гигиена, полировка, покрытие. Комфортная процедура и аккуратный результат, который держится неделями.',
  },
  {
    id: 'lashes',
    title: 'Ресницы',
    price: 'от 2 800 ₽',
    image: '/media/svc-lashes.jpg',
    tag: 'хит',
    text: 'Классика, 2D–3D и fox-eye эффект. Наращивание и ламинирование с естественным объёмом — взгляд выразительнее без ежедневной туши.',
  },
  {
    id: 'brows',
    title: 'Брови',
    price: 'от 1 800 ₽',
    image: '/media/svc-brows.jpg',
    tag: null as string | null,
    text: 'Архитектура формы, окрашивание и долговременная укладка. Брови, которые подчёркивают лицо и не требуют ежедневной коррекции.',
  },
]
