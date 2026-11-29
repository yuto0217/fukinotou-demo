import { useSite } from '../../content/site'

/**
 * 看板風の宿名（木の板に白い丸文字の「ふきのとう」と、小さな「ペンション」）。
 * 宿の看板の雰囲気に合わせた（Yuto の指示、2026年11月29日）。英語の表示では使わない。
 * 読み上げは宿名をそのまま読む。
 */
export function SignLogo({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const site = useSite()
  const main = site.name.replace(/^ペンション\s*/, '')
  const kind = site.name === main ? null : 'ペンション'
  const lg = size === 'lg'
  return (
    <span
      role="img"
      aria-label={site.name}
      className={`sign-board inline-flex items-baseline rounded-md ${lg ? 'gap-2 px-4 py-2 sm:gap-3 sm:px-6 sm:py-3' : 'gap-1.5 px-2.5 py-1'}`}
    >
      {kind && (
        <span aria-hidden="true" className={`sign-text ${lg ? 'text-base sm:text-xl' : 'text-[0.7rem]'}`}>
          {kind}
        </span>
      )}
      <span aria-hidden="true" className={`sign-text whitespace-nowrap ${lg ? 'text-[2.5rem] sm:text-6xl' : 'text-[1.4rem]'}`}>
        {main}
      </span>
    </span>
  )
}
