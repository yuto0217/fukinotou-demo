import { SignLogo } from '../ui/SignLogo'
import { useUi } from '../../content/i18n'
import { useSite } from '../../content/site'
import { BookingLink } from '../ui/BookingLink'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'
import { useAutoSlide } from '../ui/useAutoSlide'

/** トップページ冒頭の写真のスライド（動きを減らす設定のときは自動で切り替えない） */
export function HeroSlider() {
  const site = useSite()
  // 日本語の2行の言葉は、決めた位置で改行し、行の途中では折り返さない
  const fitLines = site.lang !== 'en'
  const ui = useUi()
  const slides = site.heroImages
  const current = useAutoSlide(slides.length)

  return (
    <section aria-labelledby="hero-title" className="surface-dark relative bg-mori-dark text-paper">
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-[min(80svh,720px)]">
        <div role="region" aria-roledescription={ui.carousel} aria-label={site.name} aria-live="off">
          {slides.map((image, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription={ui.slide}
              aria-label={ui.slideOf(i + 1, slides.length)}
              aria-hidden={i !== current}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                i === current ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Photo image={image} labelPosition="top" loading={i === 0 ? 'eager' : 'lazy'} className={image.src ? '' : 'pt-5'} />
            </div>
          ))}
        </div>

        {/* 写真の上の文字が読めるよう下側を暗くする */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-8 lg:mx-auto lg:max-w-7xl lg:px-8 lg:pb-20">
          <h1 id="hero-title" className="text-[2.25rem] leading-[1.4] font-medium sm:text-6xl">
            <span className={`mb-2 block font-sans text-base ${site.lang === 'en' ? 'tracking-wider' : 'tracking-[0.3em]'} text-kaki-light sm:text-lg`}>{site.area}</span>
            {site.lang === 'en' ? site.name : <SignLogo size="lg" />}
          </h1>
          {site.catchcopy && site.catchcopy.length > 0 ? (
            <p
              className={`mt-4 max-w-xl font-serif leading-[1.9] font-medium text-white sm:text-2xl ${fitLines ? 'text-[length:min(1.25rem,var(--cc-fit))]' : 'text-xl'}`}
              style={fitLines ? ({ '--cc-fit': `calc((100vw - 48px) / ${lineEm(site.catchcopy)})` } as React.CSSProperties) : undefined}
            >
              {site.catchcopy.map((line, i) => (
                // 1行ずつ折り返さずに出す（スマホでは文字の大きさを画面の幅に合わせる。Yuto の指示、2026年11月29日）
                <span key={i} className={fitLines ? "block whitespace-nowrap" : "block"}>
                  {line}
                </span>
              ))}
            </p>
          ) : (
            site.intro && <p className="mt-3 max-w-2xl text-base leading-relaxed text-white sm:text-lg">{site.intro}</p>
          )}
          {site.showHeroBooking && (
            <div className="mt-6">
              <BookingLink className="inline-flex min-h-[56px] items-center justify-center gap-2 rounded-sm bg-kaki px-6 font-medium tracking-wider whitespace-nowrap text-paper no-underline hover:bg-kaki-dark">
                <Icon name="calendar" className="size-5" />
                {site.bookingLabel}
              </BookingLink>
            </div>
          )}
        </div>
      </div>

    </section>
  )
}

/** いちばん長い行の幅（全角1・半角0.5で数え、字間の分を少し足す） */
function lineEm(lines: string[]) {
  const em = (t: string) => [...t].reduce((n, c) => n + (c.charCodeAt(0) < 0x100 ? 0.55 : 1.02), 0)
  return Math.max(...lines.map(em)).toFixed(2)
}
