import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const styles = `
  .dghudlzla1ok {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #0a0a0a;
    color: #fff;
    min-height: 100vh;
  }

  .n7j8umj8b061 {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    padding: 1.5rem 3rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 100;
    background: rgba(10, 10, 10, 0.9);
    backdrop-filter: blur(20px);
  }

  .x4u0kwb380y0 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    text-decoration: none;
  }

  .bmuwgxg8u6cd {
    display: flex;
    gap: 2.5rem;
    align-items: center;
  }

  .bmuwgxg8u6cd a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: color 0.3s;
  }

  .bmuwgxg8u6cd a:hover {
    color: #fff;
  }

  .rqdg2kyl6j1v {
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }

  .re43t7yuw1le {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
  }

  .umbfzmqgwxh2 {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.7) 50%, rgba(10,10,10,0.3) 100%);
  }

  .vkj2w5526s6s {
    position: relative;
    padding: 0 3rem;
    max-width: 50%;
  }

  .k0tskl3xdb13 {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ff8e53);
    color: #fff;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 1.5rem;
  }

  .rqdg2kyl6j1v h1 {
    font-size: 4.5rem;
    font-weight: 700;
    line-height: 1.05;
    margin-bottom: 1.5rem;
    letter-spacing: -0.03em;
  }

  .rqdg2kyl6j1v p {
    font-size: 1.25rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.7;
    margin-bottom: 2.5rem;
    max-width: 500px;
  }

  .hc34xbc3mxmb {
    display: inline-block;
    background: #fff;
    color: #0a0a0a;
    padding: 1rem 2.5rem;
    font-size: 1rem;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s;
  }

  .hc34xbc3mxmb:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(255,255,255,0.2);
  }

  .kc2i7j8o979b {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    margin-left: 1rem;
  }

  .kc2i7j8o979b:hover {
    background: rgba(255,255,255,0.1);
    box-shadow: none;
  }

  .ftc1oiwiu1p2 {
    min-height: 100vh;
    display: flex;
    position: relative;
  }

  .ftc1oiwiu1p2:nth-child(even) {
    flex-direction: row-reverse;
  }

  .hi7x0dd992p2 {
    width: 50%;
    background-size: cover;
    background-position: center;
  }

  .xg566rq159hl {
    width: 50%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem 5rem;
    background: #0a0a0a;
  }

  .ftc1oiwiu1p2:nth-child(even) .xg566rq159hl {
    background: #111;
  }

  .ftc1oiwiu1p2 h2 {
    font-size: 3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .io4192mqai79 {
    font-size: 1.125rem;
    color: rgba(255,255,255,0.7);
    line-height: 1.8;
  }

  .ftc1oiwiu1p2 .hc34xbc3mxmb {
    margin-top: 2.5rem;
    align-self: flex-start;
  }

  .ed7cb9kuhjvv {
    padding: 6rem 3rem;
    max-width: 900px;
    margin: 0 auto;
  }

  .ed7cb9kuhjvv h2 {
    font-size: 2rem;
    margin-bottom: 1.5rem;
  }

  .jq7lnjuq3hee {
    font-size: 1.125rem;
    line-height: 1.9;
    color: rgba(255,255,255,0.8);
  }

  .jq7lnjuq3hee h2, .jq7lnjuq3hee h3 {
    color: #fff;
    margin: 2.5rem 0 1rem;
  }

  .jq7lnjuq3hee p {
    margin-bottom: 1.5rem;
  }

  .jq7lnjuq3hee a {
    color: #ff8e53;
  }

  .ewlbh4i3ovk9 {
    background: #050505;
    padding: 4rem 3rem;
    text-align: center;
  }

  .qiay49xc1ceg {
    color: rgba(255,255,255,0.4);
    font-size: 0.875rem;
  }

  .d84uat8bmh8r {
    padding: 6rem 3rem;
    background: #111;
  }

  .t494ez6f75t7 {
    max-width: 900px;
    margin: 0 auto;
  }

  .d84uat8bmh8r h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    text-align: center;
  }

  .qvfogfojftld {
    background: #1a1a1a;
    border: 1px solid #222;
    padding: 1.5rem 2rem;
    margin-bottom: 1rem;
  }

  .ibpc0rexmr00 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #fff;
    margin-bottom: 0.75rem;
  }

  .s0xyjwb2f2o4 {
    color: rgba(255,255,255,0.6);
    line-height: 1.7;
  }

  @media (max-width: 1024px) {
    .rqdg2kyl6j1v h1 { font-size: 3rem; }
    .vkj2w5526s6s { max-width: 70%; }
    .ftc1oiwiu1p2 { flex-direction: column !important; min-height: auto; }
    .hi7x0dd992p2 { width: 100%; height: 50vh; }
    .xg566rq159hl { width: 100%; padding: 3rem 2rem; }
    .ftc1oiwiu1p2 h2 { font-size: 2rem; }
  }

  @media (max-width: 768px) {
    .rqdg2kyl6j1v h1 { font-size: 2.25rem; }
    .vkj2w5526s6s { max-width: 100%; padding: 0 1.5rem; }
    .bmuwgxg8u6cd { display: none; }
    .n7j8umj8b061 { padding: 1rem 1.5rem; }
    .kc2i7j8o979b { margin-left: 0; margin-top: 1rem; display: block; }
  }
`

export default function FullWidthTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="dghudlzla1ok">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="n7j8umj8b061">
        <a href="/" className="x4u0kwb380y0">
          {site.logo?.url ? <img src={site.logo.url} alt={siteName} style={{height: '36px'}} /> : siteName}
        </a>
        <nav className="bmuwgxg8u6cd">
          <a href="/">Home</a>
          {site.pages?.map((p, i) => (
            <a key={i} href={`/${p.slug}`}>{p.title}</a>
          ))}
          {site.redirect_link && (
            <a href={site.redirect_link} className="hc34xbc3mxmb" style={{padding: '0.6rem 1.5rem', fontSize: '0.85rem'}}>
              {site.register_text || 'Sign Up'}
            </a>
          )}
        </nav>
      </header>

      <section className="rqdg2kyl6j1v">
        {page.hero_image?.url && (
          <div className="re43t7yuw1le" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="umbfzmqgwxh2" />
        <div className="vkj2w5526s6s">
          {page.hero_badge && <span className="k0tskl3xdb13">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          <div>
            {page.cta_text && page.cta_link && (
              <a href={page.cta_link} className="hc34xbc3mxmb">{page.cta_text}</a>
            )}
            {site.login_text && site.redirect_link && (
              <a href={site.redirect_link} className="hc34xbc3mxmb kc2i7j8o979b">{site.login_text}</a>
            )}
          </div>
        </div>
      </section>

      {page.content && (
        <div className="ed7cb9kuhjvv">
          <div className="jq7lnjuq3hee" dangerouslySetInnerHTML={{ __html: page.content }} />
        </div>
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="ftc1oiwiu1p2">
          {section.image?.url ? (
            <div className="hi7x0dd992p2" style={{ backgroundImage: `url(${section.image.url})` }} />
          ) : (
            <div className="hi7x0dd992p2" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }} />
          )}
          <div className="xg566rq159hl">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="io4192mqai79" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="hc34xbc3mxmb">{section.cta_text}</a>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <section className="d84uat8bmh8r">
          <div className="t494ez6f75t7">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="qvfogfojftld">
                <div className="ibpc0rexmr00">{item.question}</div>
                <div className="s0xyjwb2f2o4">{item.answer}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="ewlbh4i3ovk9">
        <p className="qiay49xc1ceg">
          {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
        </p>
      </footer>
    </div>
  )
}
