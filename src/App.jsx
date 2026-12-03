import React, { useMemo, useRef, useState } from 'react'
import { PDFDocument } from 'pdf-lib'
import { Search, Menu, X, Sparkles, Wrench, FileText, Image as ImageIcon, Calculator, ArrowUpRight, ChevronRight, Zap, ShieldCheck, Globe2, Upload, Download, Copy, Check, BookOpen, ExternalLink } from 'lucide-react'
import { aiTools, articles, categories } from './data'

const toolCards = [
  { title: 'Image Compressor', desc: 'Reduce image file size in your browser.', category: 'Image Tools', icon: ImageIcon, type: 'image' },
  { title: 'PDF Merger', desc: 'Combine multiple PDF files into one.', category: 'PDF Tools', icon: FileText, type: 'merge' },
  { title: 'PDF Splitter', desc: 'Split a PDF into individual page files.', category: 'PDF Tools', icon: FileText, type: 'split' },
  { title: 'Word Counter', desc: 'Count words, characters and sentences.', category: 'Text Tools', icon: Wrench, type: 'words' },
  { title: 'Age Calculator', desc: 'Calculate your age from your date of birth.', category: 'Calculators', icon: Calculator, type: 'age' },
  { title: 'Percentage Calculator', desc: 'Calculate percentages quickly and easily.', category: 'Calculators', icon: Calculator, type: 'percent' }
]

function Header({ page, setPage }) {
  const [open, setOpen] = useState(false)
  const go = (p) => { setPage(p); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <header className="header"><div className="nav wrap">
    <button className="brand" onClick={() => go('home')}><span className="brand-mark">T</span><span>Tool<span className="gradient-text">Nova</span></span></button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      <button className={page === 'home' ? 'nav-active' : ''} onClick={() => go('home')}>Home</button>
      <button className={page === 'tools' ? 'nav-active' : ''} onClick={() => go('tools')}>Free Tools</button>
      <button className={page === 'ai' ? 'nav-active' : ''} onClick={() => go('ai')}>AI Directory</button>
      <button className={page === 'guides' ? 'nav-active' : ''} onClick={() => go('guides')}>Guides</button>
    </nav>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </div></header>
}

function Footer({ setPage }) {
  return <footer><div className="wrap footer-grid"><div><div className="brand footer-brand"><span className="brand-mark">T</span><span>Tool<span className="gradient-text">Nova</span></span></div><p className="muted">Your smarter digital toolbox. Discover useful AI services and get everyday tasks done with simple online tools.</p></div><div><b>Explore</b><button onClick={() => setPage('tools')}>Free online tools</button><button onClick={() => setPage('ai')}>AI tools directory</button><button onClick={() => setPage('guides')}>Guides & tutorials</button></div><div><b>Information</b><a href="mailto:hello@YOUR-DOMAIN.com">Contact</a><a href="#privacy">Privacy policy</a><a href="#terms">Terms of use</a><a href="#disclaimer">Disclaimer</a></div></div><div className="wrap copyright">© {new Date().getFullYear()} ToolNova. Tool information and pricing can change; always check the provider's official website.</div></footer>
}

function ToolCard({ item, onClick }) {
  const Icon = item.icon || Sparkles
  return <button className="tool-card" onClick={onClick}><span className="tool-icon"><Icon size={21}/></span><span className="tool-card-title">{item.title || item.name}</span><span className="tool-card-desc">{item.desc || item.description}</span><span className="card-bottom">{item.category || 'AI Tool'} <ChevronRight size={16}/></span></button>
}

function Home({ setPage, openTool }) {
  const [query, setQuery] = useState('')
  const all = [...toolCards, ...aiTools.map(t => ({ ...t, title: t.name, desc: t.description, icon: Sparkles, type: 'ai' }))]
  const filtered = all.filter(t => `${t.title} ${t.desc} ${t.category}`.toLowerCase().includes(query.toLowerCase())).slice(0, 6)
  return <>
    <section className="hero"><div className="wrap hero-inner"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR SMARTER DIGITAL TOOLBOX</div><h1>Discover. Create.<br/><span className="gradient-text">Convert.</span></h1><p>Useful AI tools and free online utilities to help you work smarter, save time and get more done.</p><div className="hero-search"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search free tools and AI tools..."/><button onClick={() => setPage(query ? 'search' : 'tools')}>Search</button></div>{query && <div className="search-suggestions">{filtered.length ? filtered.map(t => <button key={t.title} onClick={() => t.type === 'ai' ? setPage('ai') : openTool(t.type)}>{t.title}<ArrowUpRight size={14}/></button>) : <span>No matching tools found.</span>}</div>}<div className="hero-proof"><span><ShieldCheck size={16}/> Simple to use</span><span><Zap size={16}/> Fast in-browser tools</span><span><Globe2 size={16}/> Worldwide access</span></div></div><div className="hero-art"><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="floating-card card-a"><Sparkles/><span>AI discovery</span><b>Find your next tool</b></div><div className="floating-card card-b"><FileText/><span>PDF utility</span><b>Files made simple</b></div><div className="hero-core"><span className="core-glow"></span><b>T</b><small>TOOLNOVA</small></div><div className="floating-card card-c"><ImageIcon/><span>Image tools</span><b>Optimize in seconds</b></div></div></div></section>
    <section className="wrap stats-row"><div><b>Free</b><span>Useful browser tools</span></div><div><b>AI</b><span>Discover leading AI services</span></div><div><b>Private</b><span>Local processing where supported</span></div><div><b>Simple</b><span>Clean, easy-to-use experience</span></div></section>
    <section className="section wrap"><div className="section-head"><div><div className="eyebrow">GET THINGS DONE</div><h2>Explore free online tools</h2><p>Practical utilities for everyday digital tasks.</p></div><button className="text-link" onClick={() => setPage('tools')}>View all tools <ArrowUpRight size={16}/></button></div><div className="tool-grid">{toolCards.map(t => <ToolCard key={t.type} item={t} onClick={() => openTool(t.type)}/>)}</div></section>
    <section className="ai-band"><div className="wrap ai-band-inner"><div><div className="eyebrow"><Sparkles size={15}/> AI DISCOVERY</div><h2>Meet the tools shaping<br/>the way we work.</h2><p>Explore AI assistants, image generators, video tools, research helpers and more — with links to their official websites.</p><button className="primary-btn" onClick={() => setPage('ai')}>Explore AI directory <ArrowUpRight size={17}/></button></div><div className="ai-tiles"><div><span>✦</span><b>Writing</b><small>Draft & refine</small></div><div><span>◈</span><b>Image</b><small>Create visuals</small></div><div><span>▶</span><b>Video</b><small>Make videos</small></div><div><span>⌘</span><b>Productivity</b><small>Work smarter</small></div></div></div></section>
    <section className="section wrap"><div className="section-head"><div><div className="eyebrow">LEARN & IMPROVE</div><h2>Latest guides</h2><p>Helpful information to make better use of digital tools.</p></div><button className="text-link" onClick={() => setPage('guides')}>Browse guides <ArrowUpRight size={16}/></button></div><div className="article-grid">{articles.map(a => <article className="article-card" key={a.title}><div className="article-visual"><BookOpen size={28}/></div><div className="article-meta">{a.category} · {a.date}</div><h3>{a.title}</h3><p>{a.excerpt}</p><button className="text-link" onClick={() => setPage('guides')}>Read guide <ChevronRight size={15}/></button></article>)}</div></section>
  </>
}

function ToolsPage({ openTool }) {
  const [category, setCategory] = useState('All Tools')
  const [q, setQ] = useState('')
  const filtered = toolCards.filter(t => (category === 'All Tools' || t.category === category) && `${t.title} ${t.desc}`.toLowerCase().includes(q.toLowerCase()))
  return <main className="wrap page-main"><div className="page-heading"><div className="eyebrow">FREE ONLINE UTILITIES</div><h1>Tools that make life easier.</h1><p>Fast, simple utilities for your everyday tasks. Most processing happens directly in your browser.</p></div><div className="filter-bar"><div className="filter-search"><Search size={18}/><input value={q} onChange={e => setQ(e.target.value)} placeholder="Find a tool..."/></div><div className="chips">{categories.filter(c => c !== 'AI Tools').map(c => <button className={category === c ? 'chip active' : 'chip'} key={c} onClick={() => setCategory(c)}>{c}</button>)}</div></div><div className="tool-grid">{filtered.map(t => <ToolCard key={t.type} item={t} onClick={() => openTool(t.type)}/>)}</div>{!filtered.length && <div className="empty">No tools match your search yet.</div>}</main>
}

function AIDirectory() {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('All')
  const types = ['All', ...new Set(aiTools.map(t => t.category))]
  const list = aiTools.filter(t => (filter === 'All' || t.category === filter) && `${t.name} ${t.description} ${t.category}`.toLowerCase().includes(q.toLowerCase()))
  return <main className="wrap page-main"><div className="page-heading"><div className="eyebrow"><Sparkles size={14}/> AI TOOL DISCOVERY</div><h1>Find the right AI tool.</h1><p>Explore useful AI services across writing, research, design, video, audio and productivity.</p></div><div className="filter-bar"><div className="filter-search"><Search size={18}/><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search AI tools..."/></div><div className="chips">{types.map(t => <button className={filter === t ? 'chip active' : 'chip'} key={t} onClick={() => setFilter(t)}>{t}</button>)}</div></div><div className="ai-list">{list.map(t => <article className="ai-row" key={t.name}><div className="ai-logo"><Sparkles/></div><div className="ai-info"><div className="ai-name">{t.name} <span>{t.tag}</span></div><p>{t.description}</p><small>{t.category} · {t.pricing}</small></div><a className="outline-btn" href={t.url} target="_blank" rel="noopener noreferrer">Visit website <ExternalLink size={14}/></a></article>)}</div><p className="notice">ToolNova is an independent directory and is not affiliated with the listed providers. Pricing and features may change. Please verify details on each provider's official website.</p></main>
}

function Guides() {
  return <main className="wrap page-main"><div className="page-heading"><div className="eyebrow">TOOLNOVA LEARNING CENTRE</div><h1>Guides & practical tips.</h1><p>Helpful explainers for choosing AI services and using online tools safely and effectively.</p></div><div className="article-grid guide-grid">{articles.map((a, i) => <article className="article-card" key={a.title}><div className="article-visual"><BookOpen size={28}/></div><div className="article-meta">{a.category} · {a.date}</div><h3>{a.title}</h3><p>{a.excerpt}</p><div className="guide-body"><b>In this guide</b><p>{i === 0 ? 'Start with your use case. Test the free tier, compare the quality of results, review data-handling terms and check whether the tool fits your workflow.' : i === 1 ? 'Choose the right output format, resize large dimensions when appropriate, and adjust quality gradually. Preview the result before replacing your original.' : 'Remove unnecessary pages and images, use source files with sensible dimensions, and check whether the document contains scanned images that need image optimization.'}</p></div></article>)}</div><div className="notice">These are starter editorial pages. Before applying for advertising, expand them into complete, independently researched guides with examples, screenshots where useful and original insights.</div></main>
}

function ToolWorkspace({ type, close }) {
  const [status, setStatus] = useState('')
  const [text, setText] = useState('')
  const [dob, setDob] = useState('')
  const [num, setNum] = useState('100')
  const [pct, setPct] = useState('15')
  const [quality, setQuality] = useState(75)
  const [files, setFiles] = useState([])
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const current = toolCards.find(t => t.type === type)
  if (!current) return null
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0
  const charCount = text.length
  const sentenceCount = text.trim() ? (text.match(/[.!?]+/g) || []).length : 0
  const age = dob ? (() => { const d = new Date(dob + 'T00:00:00'); const n = new Date(); let y = n.getFullYear() - d.getFullYear(); if (n.getMonth() < d.getMonth() || (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())) y--; return y >= 0 ? y : null })() : null
  const result = (Number(num) * Number(pct)) / 100
  const downloadBlob = (blob, name) => { const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url) }
  const handleImage = async () => {
    const file = files[0]
    if (!file) return setStatus('Please select an image first.')
    setBusy(true); setStatus('')
    try {
      const img = new Image(); const url = URL.createObjectURL(file)
      img.onload = () => {
        const canvas = document.createElement('canvas'); canvas.width = img.naturalWidth; canvas.height = img.naturalHeight
        canvas.getContext('2d').drawImage(img, 0, 0)
        canvas.toBlob(blob => { if (blob) { downloadBlob(blob, `toolnova-compressed-${file.name.replace(/\.[^.]+$/, '')}.jpg`); setStatus(`Done! Original: ${(file.size/1024).toFixed(0)} KB · New: ${(blob.size/1024).toFixed(0)} KB`) } else setStatus('Could not process this image.') ; URL.revokeObjectURL(url); setBusy(false) }, 'image/jpeg', quality/100)
      }
      img.onerror = () => { setStatus('Could not read this image. Try JPG, PNG or WebP.'); URL.revokeObjectURL(url); setBusy(false) }
      img.src = url
    } catch { setStatus('Image processing failed.'); setBusy(false) }
  }
  const handlePDF = async () => {
    if (!files.length) return setStatus('Please select PDF file(s) first.')
    setBusy(true); setStatus('')
    try {
      if (type === 'merge') {
        const merged = await PDFDocument.create()
        for (const f of files) { const doc = await PDFDocument.load(await f.arrayBuffer()); const pages = await merged.copyPages(doc, doc.getPageIndices()); pages.forEach(p => merged.addPage(p)) }
        downloadBlob(new Blob([await merged.save()], {type:'application/pdf'}), 'toolnova-merged.pdf'); setStatus(`Merged ${files.length} PDF file(s).`)
      } else {
        const doc = await PDFDocument.load(await files[0].arrayBuffer())
        const count = doc.getPageCount()
        for (let i=0; i<count; i++) { const out = await PDFDocument.create(); const [page] = await out.copyPages(doc, [i]); out.addPage(page); downloadBlob(new Blob([await out.save()], {type:'application/pdf'}), `page-${i+1}.pdf`) }
        setStatus(`Created ${count} individual page PDF(s). Your browser may ask permission for multiple downloads.`)
      }
    } catch { setStatus('Unable to process this PDF. It may be password-protected or damaged.') }
    setBusy(false)
  }
  const copyText = async () => { try { await navigator.clipboard.writeText(text); setStatus('Text copied to clipboard.') } catch { setStatus('Clipboard access is unavailable in this browser.') } }
  return <div className="modal-backdrop" onMouseDown={e => { if(e.target === e.currentTarget) close() }}><section className="workspace"><div className="workspace-head"><div><div className="eyebrow">TOOLNOVA UTILITY</div><h2>{current.title}</h2><p>{current.desc}</p></div><button className="icon-btn" onClick={close} aria-label="Close"><X/></button></div>
    {type === 'words' && <div className="tool-panel"><label htmlFor="wordtext">Enter or paste your text</label><textarea id="wordtext" value={text} onChange={e => setText(e.target.value)} placeholder="Start typing or paste text here..." rows="9"/><div className="metrics"><div><b>{wordCount}</b><span>Words</span></div><div><b>{charCount}</b><span>Characters</span></div><div><b>{charCount - (text.match(/\s/g)||[]).length}</b><span>No spaces</span></div><div><b>{sentenceCount}</b><span>Sentences</span></div></div><button className="primary-btn" onClick={copyText}><Copy size={16}/> Copy text</button></div>}
    {type === 'age' && <div className="tool-panel"><label htmlFor="dob">Date of birth</label><input id="dob" type="date" max={new Date().toISOString().slice(0,10)} value={dob} onChange={e => setDob(e.target.value)}/>{age !== null && <div className="result-panel"><span>Your age</span><b>{age} years</b></div>}</div>}
    {type === 'percent' && <div className="tool-panel"><label>Calculate a percentage</label><div className="two-inputs"><div><label htmlFor="number">Number</label><input id="number" type="number" value={num} onChange={e => setNum(e.target.value)}/></div><div><label htmlFor="percentage">Percentage (%)</label><input id="percentage" type="number" value={pct} onChange={e => setPct(e.target.value)}/></div></div><div className="result-panel"><span>Result</span><b>{Number.isFinite(result) ? result.toLocaleString(undefined,{maximumFractionDigits:4}) : '—'}</b></div></div>}
    {['image','merge','split'].includes(type) && <div className="tool-panel"><label>{type === 'image' ? 'Choose an image' : type === 'merge' ? 'Choose two or more PDF files' : 'Choose one PDF file'}</label><div className="upload-box" onClick={() => fileRef.current?.click()}><Upload size={28}/><b>Click to select file{type === 'merge' ? 's' : ''}</b><span>{type === 'image' ? 'JPG, PNG or WebP' : 'PDF documents'}</span><input ref={fileRef} hidden type="file" accept={type === 'image' ? 'image/png,image/jpeg,image/webp' : 'application/pdf'} multiple={type === 'merge'} onChange={e => {setFiles(Array.from(e.target.files || []));setStatus('')}}/></div>{files.length > 0 && <div className="selected-files">{files.map(f => <div key={f.name}>{f.name} <small>{(f.size/1024).toFixed(0)} KB</small></div>)}</div>}{type === 'image' && <div className="quality-control"><label htmlFor="quality">JPEG quality: {quality}%</label><input id="quality" type="range" min="20" max="95" value={quality} onChange={e => setQuality(Number(e.target.value))}/><small>Output is converted to JPEG. Transparent backgrounds will become white.</small></div>}<button className="primary-btn" disabled={busy} onClick={type === 'image' ? handleImage : handlePDF}>{busy ? 'Processing…' : type === 'image' ? 'Compress & download' : type === 'merge' ? 'Merge PDFs & download' : 'Split PDF & download'} <Download size={16}/></button></div>}
    {status && <div className="status-message">{status}</div>}<div className="privacy-note"><ShieldCheck size={16}/> Files are processed locally in your browser for these tools. They are not uploaded to a ToolNova server.</div>
  </section></div>
}

export default function App() {
  const [page, setPage] = useState('home')
  const [activeTool, setActiveTool] = useState(null)
  const openTool = (type) => setActiveTool(type)
  return <><Header page={page} setPage={setPage}/>{page === 'home' && <Home setPage={setPage} openTool={openTool}/ >}{page === 'tools' && <ToolsPage openTool={openTool}/ >}{page === 'ai' && <AIDirectory/>}{page === 'guides' && <Guides/>}{page === 'search' && <ToolsPage openTool={openTool}/>}<Footer setPage={setPage}/>{activeTool && <ToolWorkspace type={activeTool} close={() => setActiveTool(null)}/>}</>
}