'use client';

import { useMemo, useState } from 'react';
import { Search, Download, Heart, Menu, X, Sparkles, Mail, ChevronRight } from 'lucide-react';

type Card = { id: number; title: string; category: string; phrase: string; tone: string; icon: string; imageData?: string };
const categories = ['Wszystkie', 'Urodziny', 'Imieniny', 'Miłosne', 'Ślub i rocznice', 'Podziękowania', 'Gratulacje', 'Święta', 'Sylwester', 'Na co dzień'];
const initialCards: Card[] = [
  { id: 1, title: 'Wszystkiego najlepszego!', category: 'Urodziny', phrase: 'Wszystkiego\nnajlepszego!', tone: 'rose', icon: '🎂' },
  { id: 2, title: 'Dużo uśmiechu', category: 'Imieniny', phrase: 'Dużo uśmiechu\ni spełnienia marzeń', tone: 'blue', icon: '🌷' },
  { id: 3, title: 'Kocham Cię', category: 'Miłosne', phrase: 'Po prostu\nkocham Cię', tone: 'pink', icon: '❤️' },
  { id: 4, title: 'W dniu ślubu', category: 'Ślub i rocznice', phrase: 'Pięknej wspólnej\ndrogi przez życie', tone: 'sage', icon: '💍' },
  { id: 5, title: 'Dziękuję', category: 'Podziękowania', phrase: 'Dziękuję, że\ jesteś!', tone: 'cream', icon: '💐' },
  { id: 6, title: 'Miłego dnia', category: 'Na co dzień', phrase: 'Niech to będzie\piękny dzień!', tone: 'yellow', icon: '☀️' },
  { id: 7, title: 'Wesołych Świąt', category: 'Święta', phrase: 'Wesołych\nŚwiąt!', tone: 'green', icon: '🎄' },
  { id: 8, title: 'Gratulacje!', category: 'Gratulacje', phrase: 'Wielkie\ngratulacje!', tone: 'lavender', icon: '✨' },
  { id: 9, title: 'Miłej kawusi', category: 'Na co dzień', phrase: 'Miłej\nkawusi ☕', tone: 'coffee', icon: '☕' },
  { id: 10, title: 'Dobranoc', category: 'Na co dzień', phrase: 'Dobranoc…\nwyśpij się', tone: 'night', icon: '🌙' },
  { id: 11, title: 'Szczęśliwego Nowego Roku', category: 'Sylwester', phrase: 'Szczęśliwego\nNowego Roku!', tone: 'navy', icon: '🎆' },
  { id: 12, title: 'Wesołej Wielkanocy', category: 'Święta', phrase: 'Wesołej\nWielkanocy!', tone: 'mint', icon: '🐣' },
];

export default function Home() {
  const [active, setActive] = useState('Wszystkie');
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState<Card | null>(null);
  const [cards, setCards] = useState<Card[]>(initialCards);
  const [adminOpen, setAdminOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Urodziny');
  const [fileName, setFileName] = useState('');
  const [fileData, setFileData] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filtered = useMemo(() => cards.filter(c => (active === 'Wszystkie' || c.category === active) && (c.title.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase()))), [cards, active, query]);
  const download = (card: Card) => {
    if (card.imageData) { const a = document.createElement('a'); a.href = card.imageData; a.download = `kartki-alasia-${card.title.toLowerCase().replace(/[^a-z0-9ąćęłńóśźż]+/gi,'-')}`; a.click(); return; }
    const node = document.getElementById(`art-${card.id}`);
    if (!node) return;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1125" viewBox="0 0 900 1125"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:900px;height:1125px;display:flex;align-items:center;justify-content:center;background:${card.tone==='night'||card.tone==='navy'?'#17233b':'#f8f4ed'};font-family:Georgia,serif;text-align:center;color:${card.tone==='night'||card.tone==='navy'?'#fff':'#29364d'}"><div><div style="font-size:100px">${card.icon}</div><div style="font-size:68px;white-space:pre-line;padding:70px">${card.phrase}</div><div style="font:24px Arial;letter-spacing:5px">KARTKI ALASIA</div></div></div></foreignObject></svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `kartki-alasia-${card.id}.svg`; a.click(); URL.revokeObjectURL(url);
  };
  const addCard = () => { if (!title.trim() || !fileData) return; setCards(prev => [{ id: Date.now(), title, category, phrase: title, tone: 'cream', icon: '🌸', imageData: fileData }, ...prev]); setTitle(''); setFileName(''); setFileData(null); setAdminOpen(false); alert('Kartka została dodana do podglądu tej przeglądarki. Po podłączeniu bazy danych będzie publikowana online dla wszystkich.'); };

  return <main>
    <div className="topline">Darmowe kartki na każdą okazję <span>♥</span> zawsze pod ręką</div>
    <header className="header wrap">
      <a className="brand" href="#home"><span className="brand-mark">K<span>♥</span></span><span><b>Kartki Alasia</b><small>MAŁE GESTY, WIELKIE EMOCJE</small></span></a>
      <nav className={mobileOpen ? 'nav open' : 'nav'}>{categories.slice(1).map(c => <button key={c} className={active===c?'nav-active':''} onClick={()=>{setActive(c);setMobileOpen(false)}}>{c}</button>)}<button onClick={()=>{setAdminOpen(true);setMobileOpen(false)}} className="admin-link">Panel admina</button></nav>
      <button className="mobile-toggle" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen?<X/>:<Menu/>}</button>
    </header>
    <section className="hero wrap" id="home"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> DOBRE SŁOWA ZAWSZE NA CZASIE</div><h1>Podaruj komuś<br/><em>miłe słowo.</em></h1><p>Znajdź wyjątkową kartkę na ważne chwile i te zupełnie zwyczajne. Pobierz ją za darmo i podziel się uśmiechem.</p><button className="primary" onClick={()=>document.getElementById('galeria')?.scrollIntoView({behavior:'smooth'})}>Odkryj kartki <ChevronRight size={18}/></button><div className="hero-note"><span>♡</span> Wszystkie kartki są bezpłatne</div></div><div className="hero-art"><div className="hero-orbit"></div><div className="hero-card back">✿<small>MIŁEGO DNIA</small></div><div className="hero-card front"><span>✿</span><strong>Każdy dzień<br/>jest dobry,<br/><i>by się uśmiechnąć.</i></strong><small>— Kartki Alasia —</small></div><div className="floating flower">✿</div><div className="floating heart">♡</div></div></section>
    <section className="category-strip wrap"><div><span className="strip-icon">🎁</span><b>Na każdą okazję</b><small>Wybierz kategorię</small></div><div><span className="strip-icon">📥</span><b>Łatwe pobieranie</b><small>Jednym kliknięciem</small></div><div><span className="strip-icon">♡</span><b>Zawsze za darmo</b><small>Bez opłat i rejestracji</small></div></section>
    <section className="gallery-section" id="galeria"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">NASZA GALERIA</div><h2>Kartka na <em>każdą chwilę</em></h2><p>Wybierz coś pięknego i spraw komuś radość.</p></div><div className="search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Szukaj kartek…"/></div></div>
    <div className="filters"><button className={active==='Wszystkie'?'filter active':''} onClick={()=>setActive('Wszystkie')}>Wszystkie</button>{categories.slice(1).map(c=><button key={c} className={active===c?'filter active':''} onClick={()=>setActive(c)}>{c}</button>)}</div>
    <div className="cards-grid">{filtered.map((card)=><article className="card-item" key={card.id}><div className={`card-art ${card.tone}`} id={`art-${card.id}`} onClick={()=>setSelected(card)}>{card.imageData ? <img className="uploaded-art" src={card.imageData} alt={card.title}/> : <><span className="art-icon">{card.icon}</span><strong>{card.phrase.split('\n').map((line,i)=><span key={i}>{line}</span>)}</strong><small>— Kartki Alasia —</small></>}<button className="heart-btn" aria-label="Dodaj do ulubionych" onClick={e=>{e.stopPropagation();setFavorites(v=>v.includes(card.id)?v.filter(x=>x!==card.id):[...v,card.id])}}><Heart size={17} fill={favorites.includes(card.id)?'currentColor':'none'}/></button></div><div className="card-meta"><div><b>{card.title}</b><small>{card.category}</small></div><button className="download-btn" onClick={()=>download(card)} title="Pobierz kartkę"><Download size={17}/></button></div></article>)}</div>
    {filtered.length===0&&<div className="empty">Nie znaleziono kartek. Spróbuj innego hasła. 🌷</div>}
    </div></section>
    <section className="quote wrap"><span>❝</span><p>Czasem wystarczy jedno miłe słowo,<br/>żeby komuś rozjaśnić cały dzień.</p><small>KARTKI ALASIA</small></section>
    <footer><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">K<span>♥</span></span><span><b>Kartki Alasia</b><small>MAŁE GESTY, WIELKIE EMOCJE</small></span></a><p>Piękne słowa na każdą okazję. Bezpłatnie, prosto, od serca.</p><a href="mailto:kontakt@kartki-alasia.pl"><Mail size={16}/> Kontakt</a></div><div className="copyright">© 2026 Kartki Alasia. Wszelkie prawa zastrzeżone.</div></footer>
    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="preview-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><div className={`card-art large ${selected.tone}`}>{selected.imageData ? <img className="uploaded-art" src={selected.imageData} alt={selected.title}/> : <><span className="art-icon">{selected.icon}</span><strong>{selected.phrase.split('\n').map((line,i)=><span key={i}>{line}</span>)}</strong><small>— Kartki Alasia —</small></>}</div><h3>{selected.title}</h3><button className="primary" onClick={()=>download(selected)}><Download size={18}/> Pobierz kartkę</button></div></div>}
    {adminOpen&&<div className="modal-backdrop" onClick={()=>setAdminOpen(false)}><div className="admin-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setAdminOpen(false)}><X/></button><div className="eyebrow">STREFA ADMINISTRATORA</div><h2>Dodaj nową kartkę</h2><p>Ten panel jest wersją demonstracyjną. Po podłączeniu bezpiecznego logowania i magazynu zdjęć publikacja będzie działać online.</p><label>Tytuł kartki<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Np. Miłego weekendu"/></label><label>Kategoria<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></label><label>Zdjęcie kartki<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const f=e.target.files?.[0];if(f){setFileName(f.name);const r=new FileReader();r.onload=()=>setFileData(String(r.result));r.readAsDataURL(f)}}}/></label>{fileName&&<small className="file-name">Wybrano: {fileName}</small>}<button className="primary full" disabled={!title.trim()||!fileData} onClick={addCard}>Dodaj do galerii (podgląd)</button></div></div>}
  </main>;
}
