import { Product } from '@/types/product';

import imgVenus from '@/assets/images/venus.png';
import imgLastSupper from '@/assets/images/last-supper.png';
import imgAdam from '@/assets/images/adam.png';
import imgAnatomy from '@/assets/images/anatomy.png';

export const PRODUCTS: Product[] = [
  {
    id: 'venus',
    title: 'Рождение Венеры',
    artist: 'Сандро Боттичелли',
    displayName: '«Рождение Венеры» Сандро Боттичелли',
    description:
      'Шедевр раннего Возрождения, написанный около 1485 года. Богиня любви появляется из морской пены на раковине, окружённая ветрами и нимфой, готовой укрыть её. Картина хранится в галерее Уффици во Флоренции.',
    price: 1000000,
    oldPrice: 2000000,
    sold: false,
    image: imgVenus,
    imagePosition: 'center center',
    images: [
      { src: imgVenus, objectPosition: 'center center', alt: 'Общий вид' },
      { src: imgVenus, objectPosition: '20% 40%', alt: 'Фрагмент: Венера' },
      { src: imgVenus, objectPosition: '80% 30%', alt: 'Фрагмент: нимфа' },
      { src: imgVenus, objectPosition: '50% 85%', alt: 'Фрагмент: раковина' },
    ],
  },
  {
    id: 'last-supper',
    title: 'Тайная вечеря',
    artist: 'Леонардо да Винчи',
    displayName: '«Тайная вечеря» Леонардо да Винчи',
    description:
      'Монументальная фреска (1495–1498) в трапезной монастыря Санта-Мария-делле-Грацие в Милане. Христос и апостолы в момент объявления о предательстве — кульминация драматической композиции Леонардо.',
    price: 3000000,
    oldPrice: null,
    sold: false,
    image: imgLastSupper,
    imagePosition: 'center center',
    images: [
      { src: imgLastSupper, objectPosition: 'center center', alt: 'Общий вид' },
      { src: imgLastSupper, objectPosition: '50% 35%', alt: 'Фрагмент: Христос' },
      { src: imgLastSupper, objectPosition: '15% 50%', alt: 'Фрагмент: левая группа' },
    ],
  },
  {
    id: 'adam',
    title: 'Сотворение Адама',
    artist: 'Микеланджело',
    displayName: '«Сотворение Адама» Микеланджело',
    description:
      'Центральная сцена росписи потолка Сикстинской капеллы (около 1512 года). Бог-Отец протягивает руку к Адаму — один из самых узнаваемых образов мировой живописи, символ передачи жизни.',
    price: 5000000,
    oldPrice: 6000000,
    sold: false,
    image: imgAdam,
    imagePosition: 'center center',
    imageFrame: {
      width: '126.93%',
      left: '-1.28%',
    },
    images: [
      { src: imgAdam, objectPosition: 'center center', alt: 'Общий вид' },
      { src: imgAdam, objectPosition: '35% 55%', alt: 'Фрагмент: рука Адама' },
      { src: imgAdam, objectPosition: '65% 40%', alt: 'Фрагмент: рука Бога' },
      { src: imgAdam, objectPosition: '80% 25%', alt: 'Фрагмент: ангелы' },
    ],
  },
  {
    id: 'anatomy',
    title: 'Урок анатомии',
    artist: 'Рембрандт',
    displayName: '«Урок анатомии» Рембрандт',
    description:
      '«Урок анатомии доктора Николаса Тульпа» (1632) — групповой портрет амстердамских хирургов. Рембрандт мастерски передаёт свет, внимание слушателей и напряжение научного момента. Картина продана на аукционе.',
    price: null,
    oldPrice: null,
    sold: true,
    image: imgAnatomy,
    imagePosition: 'center center',
    images: [
      { src: imgAnatomy, objectPosition: 'center center', alt: 'Общий вид' },
      { src: imgAnatomy, objectPosition: '70% 30%', alt: 'Фрагмент: доктор Тульп' },
      { src: imgAnatomy, objectPosition: '40% 70%', alt: 'Фрагмент: демонстрация' },
      { src: imgAnatomy, objectPosition: '20% 40%', alt: 'Фрагмент: слушатели' },
    ],
  },
];

export const NAV_LINKS = [
  { label: 'Каталог', href: '#catalog' },
  { label: 'Доставка', href: '#delivery' },
  { label: 'Оплата', href: '#payment' },
  { label: 'Контакты', href: '#contacts' },
  { label: 'О компании', href: '#about' },
];
