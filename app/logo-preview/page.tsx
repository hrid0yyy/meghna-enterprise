import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Logo preview: Meghna Enterprise',
  robots: { index: false, follow: false },
}

const styles = `
  .lp { max-width: 1180px; margin: 0 auto; padding: 56px 32px 80px; }
  .lp h1 { font-family: var(--font-display); font-weight: 400; font-size: 26px; letter-spacing: -0.02em; margin: 0 0 6px; }
  .lp p.lede { color: var(--muted); margin: 0 0 36px; font-size: 15px; }
  .lp .big { display: flex; gap: 40px; align-items: center; flex-wrap: wrap; margin-bottom: 28px; }
  .lp .shot { display: grid; gap: 10px; justify-items: center; color: var(--muted); font-size: 12px; }
  .lp .row { display: flex; gap: 36px; align-items: flex-end; flex-wrap: wrap; padding: 24px; border: 1px solid var(--line); margin-bottom: 24px; }
  .lp .dark { background: var(--dark); border-color: var(--dark); }
  .lp .dark .shot { color: var(--muted-inv); }
  .lp .lockup { display: flex; align-items: center; gap: 12px; }
  .lp .bn { font-family: var(--font-bn); font-weight: 500; font-size: 19px; line-height: 1.15; display: block; }
  .lp .en { font-size: 11px; font-weight: 500; letter-spacing: 0.02em; color: var(--muted); margin-top: 2px; display: block; }
`

const sizes = [128, 64, 48, 34, 24, 16]

export default function LogoPreview() {
  return (
    <div className="lp">
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <h1>Meghna Enterprise logo</h1>
      <p className="lede">
        The vector file in use, against the crop from the shop card, at every size it appears on the site.
      </p>

      <div className="big">
        <div className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.png" width="320" height="320" alt="The original logo from the shop card" />
          from the card
        </div>
        <div className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" width="320" height="320" alt="The redrawn logo" />
          vector file
        </div>
        <div style={{ display: 'grid', gap: 28 }}>
          <div className="lockup">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" width="34" height="34" alt="" />
            <span>
              <span className="bn" lang="bn">মেঘনা এন্টারপ্রাইজ</span>
              <span className="en">Glass &amp; Aluminium Works</span>
            </span>
          </div>
          <div className="lockup">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" width="24" height="24" alt="" />
            <span>
              <span className="bn" lang="bn">মেঘনা এন্টারপ্রাইজ</span>
            </span>
          </div>
        </div>
      </div>

      <div className="row">
        {sizes.map((size) => (
          <div className="shot" key={size}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" width={size} height={size} alt="" />
            {size}
          </div>
        ))}
      </div>

      <div className="row dark">
        {[128, 64, 34].map((size) => (
          <div className="shot" key={size}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" width={size} height={size} alt="" />
            {size}
          </div>
        ))}
      </div>
    </div>
  )
}
