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
  .c6fkvppj06cd {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .jmh7n7xag79q {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .b2ds23dvy830 {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .fiy0yxliqggv {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .qtvi5e5j2w3q {
    display: flex;
    gap: 1.5rem;
  }

  .qtvi5e5j2w3q a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .qtvi5e5j2w3q a:hover {
    color: #1a1a1a;
  }

  .zockkqmksstj {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .mmn9xpxg952j {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .dtgkfd7y1gdi {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .zockkqmksstj h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .rnm7lffxoszw {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .iimc87oz7uvg {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .bej2a6blnir2 {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .bej2a6blnir2 h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .bej2a6blnir2 h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .bej2a6blnir2 p {
    margin-bottom: 1.75rem;
  }

  .bej2a6blnir2 a {
    color: #0066cc;
    text-decoration: underline;
  }

  .bej2a6blnir2 blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .bej2a6blnir2 ul, .bej2a6blnir2 ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .bej2a6blnir2 li {
    margin-bottom: 0.75rem;
  }

  .bej2a6blnir2 img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .liu2i2blnnhg {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .liu2i2blnnhg h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .zgn4zv7220zj {
    color: #555;
    line-height: 1.8;
  }

  .liu2i2blnnhg img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .e7pfzmb7ly34 {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .e7pfzmb7ly34:hover {
    background: #333;
  }

  .x4vd4qqt7z7y {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .lg7kq151bhy3 {
    margin: 3rem 0;
  }

  .lg7kq151bhy3 h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .uryud4kv7r89 {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .n1zw6nupghvx {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .fv9ym1fnadh8 {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .zockkqmksstj h1 { font-size: 1.75rem; }
    .bej2a6blnir2 { font-size: 1rem; }
    .qtvi5e5j2w3q { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="c6fkvppj06cd">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="jmh7n7xag79q">
        <div className="b2ds23dvy830">
          <a href="/" className="fiy0yxliqggv">
            {site.logo?.url ? <img src={site.logo.url} alt={siteName} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="qtvi5e5j2w3q">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="zockkqmksstj">
        <header className="mmn9xpxg952j">
          {page.hero_badge && <span className="dtgkfd7y1gdi">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="rnm7lffxoszw">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={page.title} className="iimc87oz7uvg" />
        )}

        {page.content && (
          <div className="bej2a6blnir2" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="liu2i2blnnhg">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="zgn4zv7220zj" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={section.heading || ''} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="e7pfzmb7ly34">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="e7pfzmb7ly34">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="lg7kq151bhy3">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="uryud4kv7r89">
                <div className="n1zw6nupghvx">{item.question}</div>
                <div className="fv9ym1fnadh8">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="x4vd4qqt7z7y">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
