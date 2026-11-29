import logo from '../../assets/fukinotou-logo.webp'
import { useSite } from '../../content/site'

/**
 * 宿名のロゴ。宿の看板の「ふきのとう」の文字を写真から切り取って、そのまま使っている
 * （Yuto からいただいた画像、Yuto の指示、2026年11月29日）。
 * ヘッダー・フッターでは木の板（`.sign-board`）の上に、ヒーローでは写真の上にそのまま置く。
 * 英語の表示では使わない。読み上げは宿名をそのまま読む。
 */
export function SignLogo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const site = useSite()
  const kind = site.name.startsWith('ペンション') ? 'ペンション' : null
  if (size === 'lg') {
    return (
      <span className="inline-flex items-end gap-3">
        {kind && (
          <span aria-hidden="true" className="sign-text mb-1 text-base sm:text-xl">
            {kind}
          </span>
        )}
        <img
          src={logo}
          alt={site.name}
          width={800}
          height={287}
          className="h-auto w-[15rem] drop-shadow-[0_3px_6px_rgb(0_0_0/0.5)] sm:w-[24rem]"
        />
      </span>
    )
  }
  return (
    <span className="sign-board inline-flex items-center gap-1.5 rounded-md px-2.5 py-1">
      {kind && (
        <span aria-hidden="true" className="sign-text text-[0.7rem]">
          {kind}
        </span>
      )}
      <img src={logo} alt={site.name} width={800} height={287} className="h-[1.9rem] w-auto" />
    </span>
  )
}
