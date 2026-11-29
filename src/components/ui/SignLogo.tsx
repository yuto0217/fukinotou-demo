import logo from '../../assets/fukinotou-logo.svg'
import { useSite } from '../../content/site'

/**
 * 宿名のロゴ。宿の看板の「ふきのとう」の文字（Yuto からいただいた画像）をなぞって、
 * きれいなベクター画像に作り直したもの（Yuto の指示、2026年11月29日）。
 * ヘッダー・フッターでは木の板（`.sign-board`）の上に、ヒーローでは写真の上にそのまま置く。
 * 英語の表示では使わない。読み上げは宿名をそのまま読む。
 */
export function SignLogo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const site = useSite()
  if (size === 'lg') {
    return (
      <img
        src={logo}
        alt={site.name}
        width={2573}
        height={943}
        className="h-auto w-[15rem] drop-shadow-[0_3px_6px_rgb(0_0_0/0.45)] sm:w-[24rem]"
      />
    )
  }
  return (
    <span className="sign-board inline-flex items-center rounded-md px-3 py-1.5">
      <img src={logo} alt={site.name} width={2573} height={943} className="h-[1.9rem] w-auto" />
    </span>
  )
}
