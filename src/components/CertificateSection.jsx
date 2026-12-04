import {useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {Eye,Info,X} from 'lucide-react';import {certificates} from '../data/site';
export function CertificatePreview({c,onClose}){return(<AnimatePresence><motion.div initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={onClose}>
<button className="absolute right-4 top-4" aria-label="Close"><X size={28}/></button><motion.img initial={{scale:.94}} animate={{scale:1}} src={c.image} alt={c.title} className="max-h-[90vh] max-w-full rounded"/></motion.div></AnimatePresence>);}
export default function CertificateSection(){const [view,setView]=useState(null),[info,setInfo]=useState(null);
return(<section id="certifications" className="mx-auto max-w-7xl px-4 py-16"><h2 className="font-display text-3xl text-gold-400">Certifications</h2>
{certificates.map(c=><div key={c.id} className="box mt-6 grid items-center gap-6 rounded p-5 lg:grid-cols-2">
<img src={c.image} alt={c.title} onClick={()=>setView(c)} className="w-full cursor-zoom-in rounded"/>
<div><h3 className="text-2xl font-bold text-gold-300">{c.title}</h3><p className="mt-1 text-sm text-white/70">{c.issuer}</p><p className="mt-3">{c.description}</p>
{c.isDemo&&<p className="mt-3 rounded bg-amber-900/40 p-2 text-sm">Demo certificate. Replace public/certificate-demo.jpg with the original.</p>}
<div className="mt-5 flex flex-wrap gap-3"><button onClick={()=>setView(c)} className="btn-gold"><Eye size={18}/>View Certificate</button><button onClick={()=>setInfo(info===c.id?null:c.id)} className="btn-line"><Info size={18}/>Grade / More Details</button></div>
{info===c.id&&<p className="mt-3 text-sm">{c.grade}</p>}</div></div>)}
{view&&<CertificatePreview c={view} onClose={()=>setView(null)}/>}</section>);}
