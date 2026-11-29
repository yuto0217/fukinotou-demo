import logo from '../../assets/fukinotou-logo.svg'
import logoDark from '../../assets/fukinotou-logo-dark.svg'
import { useSite } from '../../content/site'

/**
 * 宿名のロゴ。宿の看板の「ふきのとう」の文字（Yuto からいただいた画像）をなぞって、
 * きれいなベクター画像に作り直したもの（Yuto の指示、2026年11月29日）。
 * 「ふ・と・う」は「き」と同じ高さにそろえ、「の」は看板のまま小さめ。
 * 白い背景（ヘッダー）では茶色の文字、濃い背景（ヒーロー・フッター）では白い文字を使う。
 * 英語の表示では使わない。読み上げは宿名をそのまま読む。
 */
export function SignLogo({ size = 'sm', tone = 'dark' }: { size?: 'sm' | 'lg'; tone?: 'dark' | 'light' }) {
  const site = useSite()
  if (size === 'lg') {
    return (
      <img
        src={logo}
        alt={site.name}
        width={2600}
        height={852}
        className="h-auto w-[15rem] drop-shadow-[0_3px_6px_rgb(0_0_0/0.45)] sm:w-[24rem]"
      />
    )
  }
  return (
    <img
      src={tone === 'light' ? logo : logoDark}
      alt={site.name}
      width={2600}
      height={852}
      className="h-[2.1rem] w-auto"
    />
  )
}
