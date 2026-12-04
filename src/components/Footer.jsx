import {institute as i} from '../data/site';
export default function Footer(){return(<footer className="border-t border-gold-500/60 bg-plum-950 py-8"><div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3">
<div className="flex items-center gap-3"><img src="/logo.png" alt="" className="h-14 w-14 rounded-full"/><span className="font-display text-gold-300">{i.name}</span></div>
<nav className="flex flex-wrap gap-4 text-sm text-gold-300">{['home','about','classes','certifications','contact'].map(x=><a key={x} href={'#'+x} className="capitalize">{x}</a>)}</nav>
<div className="text-sm"><p>{i.phone}</p><p>{i.email}</p><p className="mt-2 flex gap-3">{i.social.map(s=><a key={s.label} href={s.href} className="text-gold-300">{s.label}</a>)}</p></div></div>
<p className="mt-6 text-center text-xs text-white/70">© 2024 {i.name}. All rights reserved.</p></footer>);}
