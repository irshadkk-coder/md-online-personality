import {CheckCircle2} from 'lucide-react';import {institute} from '../data/site';
export default function About(){const a=institute.about;
return(<section id="about" className="mx-auto max-w-7xl px-4 py-16">
<h2 className="font-display text-3xl text-gold-400">About the Institute</h2>
<div className="mt-6 grid gap-8 lg:grid-cols-2"><div><p className="text-lg text-white/90">{a.intro}</p>
<div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="box rounded p-4"><h3 className="font-bold text-gold-300">Mission</h3><p className="mt-1 text-sm">{a.mission}</p></div><div className="box rounded p-4"><h3 className="font-bold text-gold-300">Vision</h3><p className="mt-1 text-sm">{a.vision}</p></div></div>
<div className="mt-6 flex flex-wrap gap-6 sm:gap-8">{a.stats.map(([n,l])=><div key={l}><div className="text-2xl font-bold text-gold-400">{n}</div><div className="text-xs text-white/70">{l}</div></div>)}</div></div>
<div><h3 className="text-xl font-bold text-gold-300">Why choose us</h3><ul className="mt-3 space-y-3">{a.why.map(w=><li key={w} className="flex gap-2"><CheckCircle2 className="shrink-0 text-gold-400"/>{w}</li>)}</ul>
<img src="/hero.jpg" alt="Participants" className="mt-6 h-48 w-full rounded object-cover" style={{objectPosition:'50% 20%'}}/></div></div></section>);}
