/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真の枠（キー）はページで使う場所の名前で、どの宿でも同じ（テンプレートをコピーしたら、写真のファイルとこの対応だけを変える）。
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import breakfast from './breakfast.webp'
import dining from './dining.webp'
import entrance from './entrance.webp'
import hero from './hero.webp'
import lawn from './lawn.webp'
import lounge from './lounge.webp'
import pond from './pond.webp'
import triple from './triple.webp'
import twin from './twin.webp'
import vegetables from './vegetables.webp'

/** 写真の枠。bath1・bath2 は温泉・お風呂のページ（sitePages に 'onsen' がある宿）だけで使う */
type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

export const photos: PhotoSet = {
  /** トップの大きな写真・宿泊プランのページの上（外観。木造りの建物と、庭の草花） */
  hero,
  /** 外観・玄関（アクセス・ご利用案内・お知らせのページの上。入口までのアプローチの草花） */
  exterior: entrance,
  /** トップの WELCOME の写真（談話室） */
  welcome: lounge,
  /** 館内（館内施設のページの上と1つ目のカード。暖炉・絵本とマンガの本棚・お茶のセット） */
  lounge,
  /** 客室（1つ目の部屋・トップの客室のカード。ツイン） */
  room1: twin,
  /** 客室（2つ目の部屋・客室のページの上。トリプル） */
  room2: triple,
  /** お料理（お料理のページの上・トップのお料理のカード。野菜のオムレツ・パン・ジャムの朝食） */
  meal1: breakfast,
  /** お料理・食事の場所（2つ目の食事・館内の2つ目のカード。食堂） */
  meal2: dining,
  /** 食材・土地の恵み（お料理のページの下・土地の魅力の1枚目。高原野菜の畑） */
  food: vegetables,
  /** 周辺の景色（周辺観光・土地の魅力・季節の楽しみ。自然文化園のような芝生の広場） */
  spot1: lawn,
  /** 周辺の景色（周辺観光のページの上・土地の魅力の3枚目。紅葉の湖と八ヶ岳） */
  spot2: pond,
}
