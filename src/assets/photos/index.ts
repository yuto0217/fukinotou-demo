/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真を足すときは、ここに追加してから各ページで使う
 */
import breakfast from './breakfast.webp'
import dining from './dining.webp'
import entrance from './entrance.webp'
import hero from './hero.webp'
import lawn from './lawn.webp'
import lounge from './lounge.webp'
import pond from './pond.webp'
import stars from './stars.webp'
import triple from './triple.webp'
import twin from './twin.webp'
import vegetables from './vegetables.webp'

export const photos = {
  /** 外観（木造りの建物と、庭の草花） */
  hero,
  /** 玄関（入口までのアプローチの草花） */
  entrance,
  /** 談話室（暖炉・絵本とマンガの本棚・お茶のセット） */
  lounge,
  /** ツインのお部屋 */
  twin,
  /** トリプルのお部屋 */
  triple,
  /** 食堂 */
  dining,
  /** 朝食（野菜のオムレツ・パン・ジャム） */
  breakfast,
  /** 高原野菜の畑 */
  vegetables,
  /** 自然文化園のような芝生の広場 */
  lawn,
  /** 紅葉の湖と八ヶ岳 */
  pond,
  /** 星空 */
  stars,
}
