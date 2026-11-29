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
  catchcopy: ['八ヶ岳山麓、標高1,200〜1,300mの高原にある', '木造りの小さなペンションです。'],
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
    { label: '草花の咲く庭と木造りの宿の写真', alt: '草花の咲く庭とペンション ふきのとう', tone: 'moss' },
    { label: 'まるやち湖から見る秋の八ヶ岳の写真', alt: 'まるやち湖から見る秋の八ヶ岳', tone: 'sky' },
    { label: '八ヶ岳自然文化園の芝生広場の写真', alt: '宿から歩いて2分の八ヶ岳自然文化園', tone: 'moss' },
  ],
  points: [
    {
      text: 'ほっとする、アットホームな空間',
      description: '木造りの小さな館内に、暖炉のある談話室がございます。絵本やマンガ、お茶のセットをご用意しており、まるでご自宅にいるようにくつろいでいただけます。肌寒い夜は暖炉のそばでゆっくりお過ごしください。',
      photos: [
        { label: '談話室の暖炉の写真', alt: '談話室の暖炉', tone: 'kaki' },
        { label: '絵本やマンガのある談話室の写真', alt: '絵本やマンガのある談話室', tone: 'wood' },
      ],
    },
    {
      text: '原村の高原野菜を使ったお料理',
      description: '原村は高原野菜の産地で、夏はセロリの収穫量が日本一です。朝食では、地元で採れた野菜を生かしたお料理をお出ししています。',
      photos: [
        { label: '朝食のオムレツの写真', alt: '朝食のオムレツ', tone: 'wood' },
        { label: '原村の高原野菜の写真', alt: '原村の高原野菜', tone: 'moss' },
      ],
    },
    {
      text: 'あたたかいおもてなし',
      description: '1981年から、八ヶ岳のふもとでお客様をお迎えしています。周辺の観光地やお店のご案内、小さなお子さま連れのご家族への心配りなど、また泊まりに来たいと思っていただけるような、あたたかいおもてなしを目指しています。',
      photos: [
        { label: '宿の玄関の写真', alt: 'ペンション ふきのとうの玄関', tone: 'wood' },
        { label: '庭の草花の写真', alt: '入口までの庭に咲く草花', tone: 'moss' },
      ],
    },
  ],
  pointsTitle: 'ふきのとうの特徴',
  // お部屋はどの宿でも書く。お食事は食事を出す宿は書く。温泉は宿の強みのときだけ書き、そうでなければ null
  rooms: {
    title: 'お部屋',
    lead: '客室は4室ですべて洋室です。',
    features: [
      { title: 'ベッドタイプ', text: 'ツインベッド・トリプルベッド・4ベッドのお部屋がございます' },
      { title: '定員', text: 'お部屋により1〜4名' },
      { title: '設備', text: null, items: ['Wi-Fi あり', 'タオルあり', '館内は全面禁煙', 'お客様用の冷蔵庫あり'] },
    ],
    photos: [
      { label: '客室の写真', alt: 'ベッドの客室', tone: 'wood' },
    ],
  },
  cuisine: {
    title: 'お料理',
    lead: 'お食事は食堂でお出しします。',
    features: [
      { title: '朝食', text: null, items: ['内容：原村で採れたおいしい高原野菜を使ったお料理'] },
      { title: '夕食', text: null, items: ['原則としてご提供しておりません。必要であればご相談ください。'] },
    ],
    photos: [
      { label: '食堂の写真', alt: 'ふきのとうの食堂', tone: 'wood' },
    ],
  },
  bath: null,
  access: '中央自動車道 諏訪南ICから車で約15分。JR茅野駅からタクシーで約25分',
  address: '長野県諏訪郡原村17217-1668',
  bookingUrl: 'https://hotel.travel.rakuten.co.jp/hotelinfo/plan/2249',
  bookingLabel: '空室を見る',
  heroBooking: true,
  en: {
    name: 'Pension Fukinotou',
    area: 'Yatsugatake / Hara',
    description: 'Pension Fukinotou, a pension in Hara Village at the foot of the Yatsugatake Mountains.',
    intro: null,
    catchcopy: ['A small wooden pension on a highland', '1,200 to 1,300 m up at the foot of Yatsugatake.'],
    tabs: { '/rooms': 'Rooms', '/cuisine': 'Cuisine', '/access': 'Access' },
    hero: [
      { label: 'Photo of the flower garden and the wooden pension', alt: 'The flower garden and Pension Fukinotou' },
      { label: 'Photo of Yatsugatake in autumn from Maruyachi Pond', alt: 'Yatsugatake in autumn seen from Maruyachi Pond' },
      { label: 'Photo of the lawn at Yatsugatake Nature Park', alt: 'Yatsugatake Nature Park, a 2-minute walk from the pension' },
    ],
    points: [
      {
        text: 'A relaxing, homey space',
        description: 'Our small wooden pension has a lounge with a fireplace, picture books, manga and a tea set, where you can relax just as if you were at home. On chilly nights, take your time by the fire.',
        photos: [
          { label: 'Photo of the fireplace in the lounge', alt: 'The fireplace in the lounge' },
          { label: 'Photo of the lounge with picture books and manga', alt: 'The lounge with picture books and manga' },
        ],
      },
      {
        text: 'Meals with Hara highland vegetables',
        description: 'Hara Village is known for its highland vegetables and grows more celery in summer than anywhere else in Japan. For breakfast, we serve dishes that make the most of locally grown vegetables.',
        photos: [
          { label: 'Photo of the breakfast omelette', alt: 'An omelette for breakfast' },
          { label: 'Photo of Hara highland vegetables', alt: 'Highland vegetables from Hara' },
        ],
      },
      {
        text: 'Warm hospitality',
        description: 'We have welcomed guests at the foot of Yatsugatake since 1981. From tips on local sights and shops to care for families with small children, we aim for warm hospitality that makes you want to stay with us again.',
        photos: [
          { label: 'Photo of the entrance', alt: 'The entrance of Pension Fukinotou' },
          { label: 'Photo of the garden flowers', alt: 'Flowers along the path to the entrance' },
        ],
      },
    ],
    pointsTitle: 'Features of Fukinotou',
    access: 'About 15 minutes by car from Suwa-Minami IC on the Chuo Expressway. About 25 minutes by taxi from JR Chino Station',
    bookingLabel: 'Check Availability',
    rooms: {
      title: 'Rooms',
      lead: 'We have 4 guest rooms, all Western-style.',
      features: [
        { title: 'Beds', text: 'Rooms with twin beds, triple beds or 4 beds' },
        { title: 'Capacity', text: '1 to 4 guests depending on the room' },
        { title: 'Facilities', text: null, items: ['Wi-Fi', 'Towels', 'Non-smoking throughout', 'Refrigerator for guests'] },
      ],
      photos: [
        { label: 'Photo of a guest room', alt: 'A guest room with beds' },
      ],
    },
    cuisine: {
      title: 'Cuisine',
      lead: 'Meals are served in the dining room.',
      features: [
        { title: 'Breakfast', text: null, items: ['Menu: dishes made with delicious highland vegetables grown in Hara'] },
        { title: 'Dinner', text: null, items: ['As a rule, dinner is not served. Please ask us if you need it.'] },
      ],
      photos: [{ label: 'Photo of the dining room', alt: 'The Fukinotou dining room' }],
    },
  },
}
