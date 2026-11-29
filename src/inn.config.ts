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
  catchcopy: ['八ヶ岳山麓、標高1,200〜1,300mの高原にある、', '木造りの小さなペンションです。'],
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
    { label: '食堂の朝食の写真', alt: '食堂の朝食', tone: 'wood' },
  ],
  points: [
    {
      text: 'あたたかいおもてなし',
      description: '1981年から営む小さなペンションです。少ない組数のお客様をお迎えし、また泊まりに来たいと思っていただけるような、あたたかいおもてなしを目指しています。',
      photos: [
        { label: '宿の玄関の写真', alt: 'ペンション ふきのとうの玄関', tone: 'wood' },
        { label: '談話室の写真', alt: '絵本やマンガのある談話室', tone: 'kaki' },
      ],
    },
    {
      text: '高原野菜の産地 原村の朝ごはん',
      description: '原村は高原野菜の産地で、夏には地元の野菜がたくさん並びます。朝食付きでのご宿泊を基本にしています。',
      photos: [
        { label: '朝食のオムレツの写真', alt: '朝食のオムレツ', tone: 'wood' },
        { label: '原村の高原野菜の写真', alt: '原村の高原野菜', tone: 'moss' },
      ],
    },
    {
      text: '八ヶ岳自然文化園まで徒歩2分',
      description: '八ヶ岳山麓のなだらかな高原にあります。八ヶ岳自然文化園まで歩いて2分で、まるやち湖の散策にも出かけやすい場所です。',
      photos: [
        { label: '八ヶ岳自然文化園の写真', alt: '八ヶ岳自然文化園', tone: 'moss' },
        { label: 'まるやち湖の写真', alt: 'まるやち湖', tone: 'sky' },
      ],
    },
  ],
  pointsTitle: 'ふきのとうの特徴',
  // お部屋はどの宿でも書く。お食事は食事を出す宿は書く。温泉は宿の強みのときだけ書き、そうでなければ null
  rooms: {
    title: 'お部屋',
    lead: 'ツインとトリプルを中心にした、ベッドの洋室です。',
    features: [
      { title: 'ベッドタイプ', text: 'ツイン・トリプル。4ベッドのお部屋もございます' },
      { title: '定員', text: 'お部屋により1〜4名' },
      { title: '設備', text: null, items: ['Wi-Fi あり', 'タオルあり', '館内は全面禁煙', 'お客様用の冷蔵庫あり'] },
    ],
    photos: [
      { label: '客室の写真', alt: 'ベッドの客室', tone: 'wood' },
      { label: '談話室の暖炉の写真', alt: '談話室の暖炉', tone: 'kaki' },
    ],
  },
  cuisine: {
    title: 'お料理',
    lead: 'お食事は食堂でお出しします。',
    features: [
      { title: '朝食', text: null, items: ['内容：パンとオムレツなど'] },
      { title: '夕食', text: null, items: ['原則として夕食はありません（ご相談ください）'] },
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
      { label: 'Photo of breakfast in the dining room', alt: 'Breakfast in the dining room' },
    ],
    points: [
      {
        text: 'Warm hospitality',
        description: 'A small pension run since 1981. We welcome just a few groups at a time and aim for warm hospitality that makes you want to stay with us again.',
        photos: [
          { label: 'Photo of the entrance', alt: 'The entrance of Pension Fukinotou' },
          { label: 'Photo of the lounge', alt: 'The lounge with picture books and manga' },
        ],
      },
      {
        text: 'Breakfast in Hara, a highland vegetable region',
        description: 'Hara Village is known for its highland vegetables, and plenty of local produce is on sale in summer. Our stays are basically with breakfast.',
        photos: [
          { label: 'Photo of the breakfast omelette', alt: 'An omelette for breakfast' },
          { label: 'Photo of Hara highland vegetables', alt: 'Highland vegetables from Hara' },
        ],
      },
      {
        text: '2 minutes on foot to Yatsugatake Nature Park',
        description: 'The pension stands on a gentle highland at the foot of Yatsugatake. Yatsugatake Nature Park is a 2-minute walk away, and Maruyachi Pond is easy to stroll to.',
        photos: [
          { label: 'Photo of Yatsugatake Nature Park', alt: 'Yatsugatake Nature Park' },
          { label: 'Photo of Maruyachi Pond', alt: 'Maruyachi Pond' },
        ],
      },
    ],
    pointsTitle: 'Features of Fukinotou',
    access: 'About 15 minutes by car from Suwa-Minami IC on the Chuo Expressway. About 25 minutes by taxi from JR Chino Station',
    bookingLabel: 'Check Availability',
    rooms: {
      title: 'Rooms',
      lead: 'Western-style rooms with beds, mainly twins and triples.',
      features: [
        { title: 'Beds', text: 'Twin and triple rooms. Some rooms have 4 beds' },
        { title: 'Capacity', text: '1 to 4 guests depending on the room' },
        { title: 'Facilities', text: null, items: ['Wi-Fi', 'Towels', 'Non-smoking throughout', 'Refrigerator for guests'] },
      ],
      photos: [
        { label: 'Photo of a guest room', alt: 'A guest room with beds' },
        { label: 'Photo of the fireplace in the lounge', alt: 'The fireplace in the lounge' },
      ],
    },
    cuisine: {
      title: 'Cuisine',
      lead: 'Meals are served in the dining room.',
      features: [
        { title: 'Breakfast', text: null, items: ['Menu: bread, omelette and more'] },
        { title: 'Dinner', text: null, items: ['As a rule, no dinner (please ask us)'] },
      ],
      photos: [{ label: 'Photo of the dining room', alt: 'The Fukinotou dining room' }],
    },
  },
}
