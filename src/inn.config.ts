/**
 * ★宿の設定ファイル（営業用の見本は、このファイルだけを書き換えて作る）
 *
 * 営業用の見本は「ヒーロー＋タブだけ」。ヒーローの下に宿の魅力（points、写真の枠つき）・アクセス（access と address の地図）・予約ボタン（電話で予約／空室を見る）を出す
 * 客室・お料理・アクセスはタブ（メニュー）だけ出し、中身は作らない
 * - 宿名・地名・電話・アクセスは、出典をたどれる公開情報（予約サイト・観光協会など）の事実だけを書く。出典は CLAUDE.md に残す
 * - 宿の魅力は口コミで多く褒められている点から選ぶ。口コミの文は写さず、宿の立場の短い言葉にする。誇張（絶品・最高級など）はしない
 * - 分からないものは null のまま（仮の値で埋めない）
 * - 写真は使わない。ヒーローはラベル付きの色の枠（label にどんな写真を入れるかを書く）
 * - 書き終えたら npm run check
 */
import type { InnConfig } from './content/schema'

export const inn: InnConfig = {
  slug: 'fukinotou',
  kind: 'ペンション',
  name: 'ペンション ふきのとう',
  area: '八ヶ岳・原村',
  description: '八ヶ岳・原村のペンション「ペンション ふきのとう」。',
  intro: null,
  catchcopy: null,
  theme: 'sora',
  tabs: [
    { to: '/rooms', label: '客室' },
    { to: '/cuisine', label: 'お料理' },
    { to: '/access', label: 'アクセス' },
  ],
  logoChar: 'ふ',
  phone: '0266-74-2416',
  phoneButton: true,
  hero: [
    { label: '八ヶ岳と高原の景色の写真', alt: '宿のまわりの八ヶ岳の景色', tone: 'sky' },
    { label: '草花の咲く庭と木造の宿の写真', alt: '草花の咲く庭とペンション ふきのとう', tone: 'moss' },
    { label: '朝食の写真', alt: '朝食', tone: 'wood' },
  ],
  points: [
    {
      text: '4室だけの木造の小さな宿',
      description: '1981年から営む、4室だけの木造の小さなペンションです。少ない組数のお客様をお迎えしています。庭には草花が咲きます。',
      photos: [
        { label: '宿の外観の写真', alt: '木造のペンション ふきのとう', tone: 'wood' },
        { label: '庭の草花の写真', alt: '庭に咲く草花', tone: 'moss' },
      ],
    },
    {
      text: '標高1,200mの八ヶ岳山麓',
      description: '八ヶ岳山麓の標高1,200〜1,300mの高原にあり、高原の散策に出かけやすい場所です。',
      photos: [
        { label: '八ヶ岳の写真', alt: '八ヶ岳', tone: 'sky' },
        { label: '高原の散策路の写真', alt: '高原の散策路', tone: 'moss' },
      ],
    },
  ],
  pointsTitle: 'ふきのとうの特徴',
  // お部屋はどの宿でも書く。お食事は食事を出す宿は書く。温泉は宿の強みのときだけ書き、そうでなければ null
  rooms: {
    title: 'お部屋',
    lead: '客室4室の小さな宿です。',
    features: [
      { title: '定員', text: '4室で、宿全体で10名前後' },
      { title: 'アメニティ', text: null, items: ['Free Wi-Fi', '建物内はすべて禁煙', 'お部屋に洗いタオル', '浴室に石鹸・ボディソープ・シャンプー'] },
    ],
    photos: [
      { label: '客室の写真', alt: '客室', tone: 'wood' },
    ],
  },
  cuisine: {
    title: 'お料理',
    lead: '原則として朝食付き（夕食なし）での営業です。夕食付きはご相談ください。',
    features: [],
    photos: [
      { label: '食堂の写真', alt: 'ふきのとう食堂', tone: 'wood' },
    ],
  },
  bath: null,
  access: '中央自動車道 諏訪南ICから車で約15分。JR茅野駅からタクシーで約25分',
  address: '長野県諏訪郡原村第2ペンション村',
  bookingUrl: null,
  bookingLabel: '空室を見る',
  heroBooking: true,
  en: {
    name: 'Pension Fukinotou',
    area: 'Yatsugatake / Hara',
    description: 'Pension Fukinotou, a pension in Hara Village at the foot of the Yatsugatake Mountains.',
    intro: null,
    catchcopy: null,
    tabs: { '/rooms': 'Rooms', '/cuisine': 'Cuisine', '/access': 'Access' },
    hero: [
      { label: 'Photo of Yatsugatake and the highland scenery', alt: 'The Yatsugatake scenery around the inn' },
      { label: 'Photo of the flower garden and the wooden pension', alt: 'The flower garden and Pension Fukinotou' },
      { label: 'Photo of breakfast', alt: 'Breakfast' },
    ],
    points: [
      {
        text: 'A small wooden pension with only 4 rooms',
        description: 'A small wooden pension with only 4 rooms, run since 1981. We welcome just a few groups of guests at a time. Flowers bloom in the garden.',
        photos: [
          { label: 'Photo of the pension', alt: 'The wooden Pension Fukinotou' },
          { label: 'Photo of the garden flowers', alt: 'Flowers blooming in the garden' },
        ],
      },
      {
        text: 'At the foot of Yatsugatake, 1,200 m up',
        description: 'The pension stands on a highland 1,200 to 1,300 m above sea level at the foot of the Yatsugatake Mountains, a convenient place for highland walks.',
        photos: [
          { label: 'Photo of Yatsugatake', alt: 'The Yatsugatake Mountains' },
          { label: 'Photo of a highland walking trail', alt: 'A highland walking trail' },
        ],
      },
    ],
    pointsTitle: 'Features of Fukinotou',
    access: 'About 15 minutes by car from Suwa-Minami IC on the Chuo Expressway. About 25 minutes by taxi from JR Chino Station',
    bookingLabel: 'Check Availability',
    rooms: {
      title: 'Rooms',
      lead: 'A small pension with 4 guest rooms.',
      features: [
        { title: 'Capacity', text: '4 rooms, around 10 guests in total' },
        { title: 'Amenities', text: null, items: ['Free Wi-Fi', 'Non-smoking throughout the building', 'Washcloths in the rooms', 'Soap, body soap and shampoo in the bathroom'] },
      ],
      photos: [{ label: 'Photo of a guest room', alt: 'A guest room' }],
    },
    cuisine: {
      title: 'Cuisine',
      lead: 'As a rule, we offer stays with breakfast only (no dinner). Please ask us about stays with dinner.',
      features: [],
      photos: [{ label: 'Photo of the dining room', alt: 'The Fukinotou dining room' }],
    },
  },
}
