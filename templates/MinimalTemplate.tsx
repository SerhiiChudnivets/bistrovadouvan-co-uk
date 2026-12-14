import React, { useEffect, useState } from 'react'
import Head from 'next/head'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  formats?: any
}

interface MenuItem {
  id?: number
  label: string
  url?: string
  link?: string
  open_in_new_tab?: boolean
  openInNewTab?: boolean
  submenu?: MenuItem[]
}

interface FooterImage {
  id?: number
  link?: string
  image?: string | MediaFile | MediaFile[] | null
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  heroImage?: string | MediaFile | MediaFile[] | null
  hero_image?: string | MediaFile | MediaFile[] | null
  cta_text?: string
  cta_link?: string
  login_text?: string
  register_text?: string
  redirect_link?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  tagline?: string
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  get_bonus_btn_text?: string
  logo?: any
  [key: string]: any
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: any
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: MenuItem[]
  footer_menu?: MenuItem[]
  hero_title?: string
  heroTitle?: string
  hero_subtitle?: string
  heroSubtitle?: string
  hero_badge?: string
  cta_text?: string
  tagline?: string
  content?: string
  main_background?: string
  secondary_background?: string
  button_background?: string
  button_text?: string
  text_color?: string
  color_highlight_text?: string
  color_main_btn_text?: string
  cta_background?: string
  main_background_img?: any
  footer_images?: FooterImage[]
  footerImages?: FooterImage[]
  popup_logo?: any
  popup_text?: string
  get_bonus_btn_text?: string
  html_head?: string
  htmlHead?: string
  htmlhead?: string
  seo_title?: string
  seoTitle?: string
  seo_description?: string
  seoDescription?: string
  [key: string]: any
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; }

  body {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background: var(--background);
    color: var(--foreground);
    line-height: 1.6;
  }

  .fd2mna3s5v9u { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }

  header {
    position: sticky; top: 0; z-index: 50;
    background: var(--secondary); backdrop-filter: blur(12px);
  }

  .lsexs8sxwdbg {
    display: flex; align-items: center; justify-content: space-between; padding: 1rem 0;
  }

  .ldmxkocbjmze { display: flex; align-items: center; gap: 0.5rem; }
  .yh3ehgrlu2kj { width: 100%; height: 45px; object-fit: contain; }
  .hut5a37sszak { font-size: 1.5rem; font-weight: 700; color: var(--primary); text-decoration: none; }
  .vhci1y8ghut7 { display: flex; gap: 0.75rem; }

  .iyq77mn5tt0q,
  .ugljt5zaiwk7 {
    display: none; align-items: center; justify-content: center;
    width: 2.5rem; height: 2.5rem; border: 1px solid var(--border);
    border-radius: 0.5rem; background: transparent; color: var(--foreground); cursor: pointer;
  }

  .ah9bblpcvcd5 {
    padding: 0.5rem 1.5rem; font-weight: 600; border-radius: calc(var(--radius) * 1);
    cursor: pointer; transition: all 0.3s; border: none; font-size: 0.95rem;
  }
  .u9b9gokuim3b { background: transparent; border: 1px solid var(--primary); color: var(--primary); }
  .u9b9gokuim3b:hover { background: var(--primary); color: var(--primary-foreground); }
  .t8qg1gk225j4 { background: var(--button-bg); color: var(--primary-foreground); }
  .t8qg1gk225j4:hover { opacity: 0.9; }
  .mlphta81g9tn { padding: 1rem 2rem; font-size: 1.125rem; }
  .awseo206d1tq { background: var(--cta-bg); box-shadow: 0 0 30px hsla(var(--button-bg), 0.4); }
  .vikyojtz3xpe .r8002gnuwpdo { background: var(--cta-bg); }
  .r8002gnuwpdo { color: var(--color-main-btn); box-shadow: 0 0 10px var(--primary); }

  .fm9q7hfa58xm {
    display: flex; align-items: center; justify-content: center; gap: 2rem;
    overflow-x: auto; color: var(--primary);
  }
  .fm9q7hfa58xm li { list-style-type: none; }
  .vscsm8tdvlkl { position: relative; }
  .k2988hn7viu9 {
    color: var(--muted-foreground); text-decoration: none; font-weight: 500;
    white-space: nowrap; transition: color 0.3s; display: flex; align-items: center; gap: 0.25rem;
  }
  .k2988hn7viu9:hover { color: var(--primary); }
  .vcj183nvcj8m { font-size: 10px; transition: transform 0.3s; }
  .vscsm8tdvlkl:hover .vcj183nvcj8m { transform: rotate(180deg); }
  .fm4min9wmgeu {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border: 1px solid var(--border); border-radius: 8px; padding: 0.5rem 0;
    min-width: 200px; z-index: 1000; opacity: 0; visibility: hidden;
    transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .vscsm8tdvlkl:hover .fm4min9wmgeu { opacity: 1; visibility: visible; transform: translateY(0); }
  .fm4min9wmgeu a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .fm4min9wmgeu a:hover { background: var(--background); color: var(--primary); }

  .tc8403cuddh3 {
    position: relative; width: 100%; height: auto; overflow: hidden;
    padding: 5rem; background-size: cover; background-position: center center;
  }
  .k4ej99449k6w { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .kd3y9mnv514w { position: absolute; inset: 0; }
  .uj8rm693b1ft {
    position: absolute; background: linear-gradient(180deg, rgba(25, 25, 25, 0.00) 0%, #191919 100%);
    height: 30px; width: 100%; bottom: -1px; left: 0; z-index: 1;
  }
  .fh1skg2zyjo1 {
    position: relative; height: 100%; display: flex; flex-direction: column;
    justify-content: center; max-width: 40rem;
  }
  .v847mcoorzhq {
    display: inline-block; background: color-mix(in srgb, var(--primary) 40%, transparent);
    color: var(--muted-foreground); padding: 0.25rem 1rem; border-radius: 9999px;
    font-size: 0.875rem; font-weight: 600; margin-bottom: 1rem; width: fit-content;
  }
  .fbyp6569cn6h {
    background: #00000070; padding: 1.5rem; border-radius: 1rem; margin-bottom: 1rem;
  }
  .m4xy1cpjpgl7 {
    font-size: 3.5rem; font-weight: 700; color: var(--primary);
    margin-bottom: 1rem; line-height: 1.1;
  }
  .ha6fjmxpowzi { font-size: 1.25rem; color: var(--primary); margin-bottom: 0.5rem; }
  .i0ayh56r90hd { color: var(--muted-foreground); margin-bottom: 2rem; }

  .tippug184fbt { padding: 2rem 0; background: var(--background); }
  .yil9coesvu5u {
    max-width: 56rem; margin: 0 auto; color: var(--foreground);
    line-height: 1.8; font-size: 1.125rem;
  }
  .yil9coesvu5u h1, .yil9coesvu5u h2, .yil9coesvu5u h3, .yil9coesvu5u h4 {
    color: var(--primary); margin: 2rem 0 1rem; font-weight: 700; text-align: center;
  }
  .yil9coesvu5u h1 { font-size: 2.5rem; }
  .yil9coesvu5u h2 { font-size: 2rem; }
  .yil9coesvu5u h3 { font-size: 1.5rem; }
  .yil9coesvu5u p {
    margin-bottom: 1.5rem; color: var(--muted-foreground);
    line-height: 1.75rem; font-size: 1.125rem; font-weight: 200;
  }
  .yil9coesvu5u a { color: var(--button-bg); text-decoration: underline; }
  .yil9coesvu5u a:hover { opacity: 0.8; }
  .yil9coesvu5u img {
    display: block; max-width: 100%; height: auto; object-fit: contain; border-radius: 0.5rem;
  }
  .yil9coesvu5u ul, .yil9coesvu5u ol {
    margin: 1.5rem 0; padding-left: 2rem; color: var(--muted-foreground);
  }
  .yil9coesvu5u li { margin-bottom: 0.5rem; }
  .yil9coesvu5u table {
    width: 100%; border-collapse: separate; border-spacing: 0; margin: 1.5rem 0;
    background: var(--background); border-radius: 10px; overflow: hidden;
  }
  .yil9coesvu5u thead th {
    background: var(--secondary); color: var(--primary); text-align: left;
    font-weight: 700; font-size: 1rem; line-height: 1.4; padding: 1rem;
  }
  .yil9coesvu5u tbody td {
    color: var(--muted-foreground); font-size: 1.05rem; line-height: 1.45;
    padding: 0.95rem 1rem; vertical-align: top; transition: background-color 0.2s ease;
  }
  .yil9coesvu5u thead tr { border-bottom: 1px solid var(--border); }
  .yil9coesvu5u tbody tr:not(:last-child) td { border-bottom: 1px solid var(--border); }
  .yil9coesvu5u tbody tr:hover td {
    background: var(--secondary); box-shadow: inset 0 0 0 9999px rgba(255, 255, 255, 0.06);
    color: var(--foreground);
  }
  .yil9coesvu5u blockquote {
    border-left: 4px solid var(--primary); padding-left: 1.5rem;
    margin: 1.5rem 0; font-style: italic; color: var(--muted-foreground);
  }

  footer {
    background: var(--secondary); border-top: 1px solid var(--border); padding: 2rem 0 7rem 0;
  }
  .hdxbbqqkb5o8 { display: flex; flex-direction: column; gap: 1.5rem; }
  .nhqdt205swjh {
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.5rem;
  }
  .reqt0eai1hks { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .t75ocg3q1l6i { display: flex; align-items: center; line-height: 0; transition: opacity 0.2s ease; }
  .t75ocg3q1l6i:hover { opacity: 0.8; }
  .mfhw7xoijfhe { display: block; max-width: 160px; max-height: 42px; object-fit: contain; }
  .crpus6tkwn1c { display: flex; align-items: center; gap: 0.5rem; color: var(--muted-foreground); font-size: 0.875rem; }
  .o2i7gx41dfbm {
    display: flex; align-items: center; justify-content: center; width: 2.5rem; height: 2.5rem;
    border-radius: 50%; border: 2px solid hsl(0 84% 60%); color: hsl(0 84% 60%);
    font-weight: 700; font-size: 0.875rem;
  }
  .dbm7hncx7g09 { display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap; }
  .mnx2vaf0gg8p {
    color: var(--muted-foreground); text-decoration: none; font-size: 0.875rem; transition: color 0.3s;
  }
  .mnx2vaf0gg8p:hover { color: var(--primary); }
  .gy9wpritbc0v { position: relative; list-style-type: none; }
  .dd16w9uztikq {
    position: absolute; top: 100%; left: 0; background: var(--secondary);
    border-radius: 8px; padding: 0.5rem 0; min-width: 160px; z-index: 1000;
    opacity: 0; visibility: hidden; transform: translateY(-10px); transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
  .gy9wpritbc0v:hover .dd16w9uztikq { opacity: 1; visibility: visible; transform: translateY(0); }
  .dd16w9uztikq a {
    display: block; color: var(--muted-foreground); text-decoration: none;
    padding: 0.5rem 1rem; transition: all 0.3s; white-space: nowrap;
  }
  .dd16w9uztikq a:hover { background: var(--background); color: var(--primary); }
  .tha1cwqr0eal { padding-top: 1.5rem; border-top: 1px solid var(--border); text-align: center; }
  .q02ziuc4ay17 { color: var(--muted-foreground); font-size: 0.875rem; }

  .vikyojtz3xpe {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 50;
    background: var(--card); border-top: 1px solid hsla(var(--primary), 0.3);
    box-shadow: 0 -2px 15px var(--primary); animation: slideUp 0.3s ease-out;
  }
  .vikyojtz3xpe.i2vg8wapgzgj { display: none; }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  .ca2067w77aat {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1rem; gap: 1rem;
  }

  .w4rvywhlork9 {
    font-size: 1.125rem; font-weight: 700; color: var(--primary);
    flex: 1; text-align: center;
  }

  .lzvh5mnlyvez { display: flex; align-items: center; gap: 0.5rem; }

  .wn0p9i97sxzw {
    padding: 0.25rem; color: var(--muted-foreground); background: transparent;
    border: none; cursor: pointer; transition: color 0.3s;
  }
  .wn0p9i97sxzw:hover { color: var(--foreground); }

  @media (max-width: 768px) {
    html, body { overflow-x: hidden; }
    header {
      position: fixed; top: 0; left: 0; right: 0;
      backdrop-filter: none; z-index: 6000;
    }
    header + * { margin-top: 150px; }
    .lsexs8sxwdbg {
      position: relative; flex-direction: column; justify-content: center;
      gap: 0.75rem; padding: 1rem 3.25rem 1rem;
    }
    .lsexs8sxwdbg .ldmxkocbjmze { justify-content: center; }
    .vhci1y8ghut7 { justify-content: center; flex-wrap: wrap; order: 2; }
    .iyq77mn5tt0q {
      display: flex; position: absolute; top: 1rem; right: 0; z-index: 1001;
    }
    .xveb1lxormiy {
      position: fixed; top: 0; right: -100%; bottom: 0;
      width: min(82vw, 320px); height: 100vh; min-height: 100dvh; max-height: 100dvh;
      padding: 4.5rem 1.25rem 1.25rem;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
      border-left: 1px solid var(--border);
      box-shadow: -18px 0 40px rgba(0, 0, 0, 0.35);
      transition: right 0.25s ease; z-index: 5000; isolation: isolate; overflow-y: auto;
    }
    .xveb1lxormiy::before {
      content: ''; position: absolute; inset: 0;
      background: color-mix(in srgb, var(--secondary) 92%, #000); z-index: -1;
    }
    .xveb1lxormiy.v0lxwyxj1y6l { right: 0; }
    .ugljt5zaiwk7 { display: flex; position: absolute; top: 1rem; right: 1rem; }
    .fm9q7hfa58xm {
      flex-direction: column; align-items: flex-start; justify-content: flex-start;
      gap: 1rem; overflow: visible; position: relative; z-index: 1;
      background: color-mix(in srgb, var(--secondary) 92%, #000);
    }
    .vscsm8tdvlkl { width: 100%; }
    .k2988hn7viu9 { width: 100%; font-size: 1.05rem; }
    .fm4min9wmgeu {
      position: static; min-width: 0; margin-top: 0.5rem; padding: 0 0 0 1rem;
      background: transparent; border: 0; border-radius: 0; box-shadow: none;
      opacity: 1; visibility: visible; transform: none;
    }
    .tc8403cuddh3 { padding: 2rem; }
    .m4xy1cpjpgl7 { font-size: 2.5rem; }
    .ca2067w77aat { padding: 1rem 0; }
    .ca2067w77aat .yh3ehgrlu2kj { height: 30px; }
    .w4rvywhlork9 { font-size: 0.775rem; }
    .ca2067w77aat .ah9bblpcvcd5 { font-size: 0.75rem; }
    .yil9coesvu5u { font-size: 1rem; }
    .yil9coesvu5u table { overflow-x: auto; white-space: nowrap; display: block; text-align: left; }
    .yil9coesvu5u img {
      float: none !important; margin: 1.25rem auto !important;
      max-width: 100%; height: auto;
    }
    .vhci1y8ghut7 .ah9bblpcvcd5 { padding: 0.375rem 1rem; font-size: 0.875rem; }
  }
`

export default function MinimalTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const data: SiteData = require('../data.json')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [isPopupDismissed, setIsPopupDismissed] = useState(false)

  const getMediaUrl = (media?: MediaFile | MediaFile[] | string | null) => {
    if (!media) return ''
    if (typeof media === 'string') return media
    if (Array.isArray(media) && media.length > 0) return media[0].url || ''
    if (typeof media === 'object' && 'url' in media) return media.url || ''
    return ''
  }

  const normalizeUrl = (url?: string) => {
    if (!url) return '#'
    if (/^https?:\/\//i.test(url)) return url
    return `https://${url}`
  }

  const getHtmlHeadContent = () => {
    const pageSlug = page.slug?.replace(/^\/|\/$/g, '')
    const sourcePage = Array.isArray(data.pages)
      ? data.pages.find((item) => item.slug?.replace(/^\/|\/$/g, '') === pageSlug)
      : undefined
    const pageHtmlHead = [sourcePage?.htmlHead, sourcePage?.html_head, sourcePage?.htmlhead, page.htmlHead, page.html_head, page.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())
    const dataHtmlHead = [data.html_head, data.htmlHead, data.htmlhead]
      .find((value) => typeof value === 'string' && value.trim())

    return pageHtmlHead || dataHtmlHead || ''
  }

  const extractMetaDescription = (html: string): string => {
    if (!html) return ''
    const descriptionMatch =
      html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i) ||
      html.match(/<meta[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i)
    return descriptionMatch?.[1]?.trim() || ''
  }

  const renderHeadTags = (html: string) => {
    const normalizeAttributeName = (name: string) => {
      if (name === 'charset') return 'charSet'
      if (name === 'http-equiv') return 'httpEquiv'
      if (name === 'crossorigin') return 'crossOrigin'
      return name
    }

    const parseAttributes = (source: string) => {
      const attrs: Record<string, string | boolean> = {}
      const attrRegex = /([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match: RegExpExecArray | null

      while ((match = attrRegex.exec(source)) !== null) {
        const name = normalizeAttributeName(match[1].toLowerCase())
        attrs[name] = match[2] ?? match[3] ?? match[4] ?? true
      }

      return attrs
    }

    const tags: React.ReactNode[] = []
    const seenHeadTags = new Set<string>()
    const tagRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>|<(meta|link)\b([^>]*)\/?>/gi
    let match: RegExpExecArray | null

    while ((match = tagRegex.exec(html)) !== null) {
      const isScript = match[1] !== undefined
      const tagName = isScript ? 'script' : match[3]?.toLowerCase()
      const attrs = parseAttributes(isScript ? match[1] : match[4])
      const key = tags.length

      if (tagName === 'meta') {
        const metaName = typeof attrs.name === 'string' ? attrs.name.toLowerCase() : ''
        const metaProperty = typeof attrs.property === 'string' ? attrs.property.toLowerCase() : ''
        const metaHttpEquiv = typeof attrs.httpEquiv === 'string' ? attrs.httpEquiv.toLowerCase() : ''
        const metaContent = typeof attrs.content === 'string' ? attrs.content.toLowerCase() : ''
        const metaKey = metaName || metaProperty || metaHttpEquiv || (attrs.charSet ? 'charset' : '')
        const metaDedupKey = metaKey ? `meta:${metaKey}:${metaContent}` : `meta:${key}`
        if (metaName === 'description') continue
        if (seenHeadTags.has(metaDedupKey)) continue
        seenHeadTags.add(metaDedupKey)
        tags.push(<meta key={metaDedupKey} {...attrs} />)
      }

      if (tagName === 'link') {
        const linkRel = typeof attrs.rel === 'string' ? attrs.rel.toLowerCase() : ''
        const linkHreflang = typeof attrs.hreflang === 'string' ? attrs.hreflang.toLowerCase() : ''
        const linkKey = linkRel === 'canonical' ? 'link:canonical' : `link:${linkRel}:${attrs.href || key}:${linkHreflang}`
        if (seenHeadTags.has(linkKey)) continue
        seenHeadTags.add(linkKey)
        tags.push(<link key={linkKey} {...attrs} />)
      }

      if (tagName === 'script') {
        tags.push(
          <script
            key={key}
            {...attrs}
            dangerouslySetInnerHTML={{ __html: match[2] || '' }}
          />
        )
      }
    }

    return tags
  }

  const htmlHeadContent = getHtmlHeadContent()
  const mainBackground = page.main_background || site.main_background || '#1a202c'
  const secondaryBackground = page.secondary_background || site.secondary_background || '#2d3748'
  const buttonBackground = page.button_background || site.button_background || '#f59e0b'
  const ctaBackground = page.cta_background || site.cta_background || buttonBackground
  const buttonText = page.button_text || site.button_text || '#1a202c'
  const textColor = page.text_color || site.text_color || '#f7fafc'
  const colorHighlightText = page.color_highlight_text || site.color_highlight_text || '#f59e0b'
  const colorMainBtnText = page.color_main_btn_text || site.color_main_btn_text || '#fff'
  const siteName = site.site_name || site.name || 'LuckySpin'
  const pageSeoDescription = page.seoDescription || page.seo_description || site.seoDescription || site.seo_description || ''
  const pageSeoTitle = page.seoTitle || page.seo_title || site.seoTitle || site.seo_title || ''
  const metaDescription = pageSeoDescription || extractMetaDescription(htmlHeadContent)
  const heroTitle = page.heroTitle || page.hero_title || site.heroTitle || site.hero_title || page.title || siteName
  const heroSubtitle = page.heroSubtitle || page.hero_subtitle || site.heroSubtitle || site.hero_subtitle || ''
  const heroBadge = page.hero_badge || site.hero_badge || ''
  const ctaText = page.cta_text || site.cta_text || ''
  const redirectLink = page.cta_link || page.redirect_link || site.redirect_link || '/'
  const loginText = page.login_text || site.login_text
  const registerText = page.register_text || site.register_text
  const headerMenu = Array.isArray(page.header_menu) && page.header_menu.length > 0 ? page.header_menu : site.header_menu || []
  const footerMenu = Array.isArray(page.footer_menu) && page.footer_menu.length > 0 ? page.footer_menu : site.footer_menu || []
  const urlSite = site.url || '/'
  const year = new Date().getFullYear()

  useEffect(() => {
    const handleScroll = () => {
      if (!isPopupDismissed && window.scrollY > window.innerHeight * 0.5) {
        setShowPopup(true)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPopupDismissed])

  const replaceVariables = (content: string): string => {
    if (!content) return content
    return content.replace(/\{\{([^}]+)\}\}/g, (match, variableName) => {
      const trimmedName = variableName.trim()
      const pageValue = page[trimmedName]
      const siteValue = site[trimmedName]

      if (pageValue !== undefined && pageValue !== null) return String(pageValue)
      if (siteValue !== undefined && siteValue !== null) return String(siteValue)
      return match
    })
  }

  const processedContent = page.content ? replaceVariables(page.content) : site.content ? replaceVariables(site.content) : ''
  const backgroundImage = getMediaUrl(page.heroImage || page.hero_image || site.heroImage || site.hero_image || site.main_background_img)
  const popupLogo = getMediaUrl(page.popup_logo || site.popup_logo)
  const popupText = page.popup_text || site.popup_text || page.tagline || site.tagline || ''
  const popupButtonText = page.get_bonus_btn_text || site.get_bonus_btn_text || ctaText
  const footerImagesSource = Array.isArray(page.footer_images) && page.footer_images.length > 0
    ? page.footer_images
    : Array.isArray(page.footerImages) && page.footerImages.length > 0
      ? page.footerImages
      : Array.isArray(site.footer_images) && site.footer_images.length > 0
        ? site.footer_images
        : site.footerImages || []
  const footerImages = footerImagesSource
    .map((item) => ({ ...item, imageUrl: getMediaUrl(item.image || undefined) }))
    .filter((item) => item.imageUrl)

  const dynamicStyles = `
    :root {
      --background: ${mainBackground};
      --foreground: ${textColor};
      --card: ${secondaryBackground};
      --primary: ${colorHighlightText};
      --primary-foreground: ${buttonText};
      --secondary: ${secondaryBackground};
      --muted: ${mainBackground};
      --muted-foreground: ${textColor}cc;
      --border: ${colorHighlightText}33;
      --radius: 0.5rem;
      --button-bg: ${buttonBackground};
      --cta-bg: ${ctaBackground};
      --button-text: ${buttonText};
      --color-main-btn: ${colorMainBtnText};
    }
  `

  return (
    <>
      <Head>
        <title>{pageSeoTitle || page.title || site.site_name || site.name}</title>
        {metaDescription && <meta name="description" content={metaDescription} />}
        <meta name="robots" content={site.allow_indexing ? 'index,follow' : 'noindex,nofollow'} />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {htmlHeadContent && renderHeadTags(htmlHeadContent)}
      </Head>
      <style dangerouslySetInnerHTML={{ __html: dynamicStyles }} />
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div>
        <header>
          <div className="fd2mna3s5v9u">
            <div className="lsexs8sxwdbg">
              <div className="ldmxkocbjmze">
                <a href={normalizeUrl(urlSite)}>
                  {getMediaUrl(page.logo || site.logo) ? (
                    <img src={getMediaUrl(page.logo || site.logo)} alt={siteName} className="yh3ehgrlu2kj" />
                  ) : (
                    <span className="hut5a37sszak">{siteName}</span>
                  )}
                </a>
              </div>
              <nav className={`xveb1lxormiy ${isMobileMenuOpen ? 'v0lxwyxj1y6l' : ''}`}>
                <button
                  type="button"
                  className="ugljt5zaiwk7"
                  aria-label="Close menu"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <ul className="fm9q7hfa58xm">
                  {headerMenu.map((item, index) => (
                    <li key={item.id || index} className="vscsm8tdvlkl">
                      <a href={item.link && item.link.trim() ? item.link : redirectLink} className="k2988hn7viu9">
                        {item.label}
                        {item.submenu && item.submenu.length > 0 && <span className="vcj183nvcj8m">{'\u25BC'}</span>}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="fm4min9wmgeu">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="vhci1y8ghut7">
                {loginText && (
                  <button className="ah9bblpcvcd5 u9b9gokuim3b" onClick={() => { window.location.href = redirectLink }}>
                    {loginText}
                  </button>
                )}
                {registerText && (
                  <button className="ah9bblpcvcd5 t8qg1gk225j4" onClick={() => { window.location.href = redirectLink }}>
                    {registerText}
                  </button>
                )}
              </div>
              <button
                type="button"
                className="iyq77mn5tt0q"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <section
          className="tc8403cuddh3"
          style={{
            backgroundImage: backgroundImage
              ? `url(${backgroundImage})`
              : `linear-gradient(135deg, var(--secondary) 0%, var(--background) 100%)`,
          }}
        >
          <div className="uj8rm693b1ft"></div>
          <div className="k4ej99449k6w"></div>
          <div className="kd3y9mnv514w"></div>
          <div className="fd2mna3s5v9u">
            <div className="fh1skg2zyjo1">
              {heroBadge && <span className="v847mcoorzhq">{heroBadge}</span>}
              <div className="fbyp6569cn6h">
                <h1 className="m4xy1cpjpgl7">{heroTitle}</h1>
                {heroSubtitle && <p className="ha6fjmxpowzi">{heroSubtitle}</p>}
                {(page.tagline || site.tagline) && (
                  <p className="i0ayh56r90hd">{page.tagline || site.tagline}</p>
                )}
              </div>
              {ctaText && (
                <button
                  className="ah9bblpcvcd5 t8qg1gk225j4 mlphta81g9tn awseo206d1tq r8002gnuwpdo"
                  onClick={() => { window.location.href = redirectLink }}
                >
                  {ctaText}
                </button>
              )}
            </div>
          </div>
        </section>

        {processedContent && (
          <section className="tippug184fbt">
            <div className="fd2mna3s5v9u">
              <div className="yil9coesvu5u" dangerouslySetInnerHTML={{ __html: processedContent }} />
            </div>
          </section>
        )}

        <footer>
          <div className="fd2mna3s5v9u">
            <div className="hdxbbqqkb5o8">
              <div className="nhqdt205swjh">
                <div className="ldmxkocbjmze">
                  <a href={normalizeUrl(urlSite)}>
                    {getMediaUrl(page.logo || site.logo) ? (
                      <img src={getMediaUrl(page.logo || site.logo)} alt={siteName} className="yh3ehgrlu2kj" />
                    ) : (
                      <span className="hut5a37sszak">{siteName}</span>
                    )}
                  </a>
                </div>
                <div className="reqt0eai1hks">
                  {footerImages.length > 0 ? (
                    footerImages.map((item, index) => (
                      <a key={item.id || index} href={item.link || '#'} className="t75ocg3q1l6i" target="_blank" rel="nofollow">
                        <img src={item.imageUrl} alt={`Footer certification ${index + 1}`} className="mfhw7xoijfhe" />
                      </a>
                    ))
                  ) : (
                    <>
                      <div className="crpus6tkwn1c">FairPlay</div>
                      <div className="o2i7gx41dfbm">18+</div>
                    </>
                  )}
                </div>
                <div className="dbm7hncx7g09">
                  {footerMenu.map((item, index) => (
                    <div key={item.id || index} className="gy9wpritbc0v">
                      <a
                        href={item.link && item.link.trim() ? item.link : redirectLink}
                        className="mnx2vaf0gg8p"
                      >
                        {item.label}
                      </a>
                      {item.submenu && item.submenu.length > 0 && (
                        <div className="dd16w9uztikq">
                          {item.submenu.map((subitem, subindex) => (
                            <a
                              key={subitem.id || subindex}
                              href={subitem.link && subitem.link.trim() ? subitem.link : redirectLink}
                            >
                              {subitem.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="tha1cwqr0eal">
                <p className="q02ziuc4ay17">
                  {site.footer_text || `© ${year}. All rights reserved. ${siteName}.`}
                </p>
              </div>
            </div>
          </div>
        </footer>

        {(popupText || popupButtonText || popupLogo) && (
          <div className={`vikyojtz3xpe ${showPopup ? '' : 'i2vg8wapgzgj'}`}>
            <div className="fd2mna3s5v9u">
              <div className="ca2067w77aat">
                {popupLogo && (
                  <div className="ldmxkocbjmze">
                    <img src={popupLogo} alt="Logo" className="yh3ehgrlu2kj" />
                  </div>
                )}
                {popupText && <div className="w4rvywhlork9">{popupText}</div>}

                <div className="lzvh5mnlyvez">
                  {popupButtonText && (
                    <button
                      className="ah9bblpcvcd5 t8qg1gk225j4 r8002gnuwpdo"
                      onClick={() => { window.location.href = redirectLink }}
                    >
                      {popupButtonText}
                    </button>
                  )}
                  <button
                    className="wn0p9i97sxzw"
                    onClick={() => {
                      setShowPopup(false)
                      setIsPopupDismissed(true)
                    }}
                  >
                    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
