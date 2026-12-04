import {useState} from 'react';import {Menu,X} from 'lucide-react';import {institute} from '../data/site';
const links=[['Home','#home'],['About','#about'],['Classes','#classes'],['Certifications','#certifications'],['Contact','#contact']];
export default function Header(){const [o,setO]=useState(false);
return(<header className="sticky top-0 z-40 border-b border-gold-500/60 bg-plum-950/95 backdrop-blur">
<div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
<a href="#home" className="flex items-center gap-3"><img src="/logo.png" alt="MD logo" className="h-14 w-14 rounded-full"/><span className="hidden max-w-[260px] font-display text-lg leading-tight text-gold-300 sm:block">{institute.name}</span></a>
<nav className="hidden items-center gap-7 text-sm font-medium text-gold-300 lg:flex">{links.map(([l,h])=><a key={l} href={h} className="hover:text-white">{l}</a>)}
<a href="#classes" className="btn-line !py-2">Register Now</a></nav>
<button className="lg:hidden" aria-label="Menu" onClick={()=>setO(!o)}>{o?<X/>:<Menu/>}</button></div>
{o&&<nav className="flex flex-col gap-3 border-t border-gold-500/40 px-4 py-4 text-gold-300 lg:hidden">{links.map(([l,h])=><a key={l} href={h} onClick={()=>setO(false)}>{l}</a>)}<a href="#classes" onClick={()=>setO(false)} className="btn-gold">Register Now</a></nav>}
</header>);}
