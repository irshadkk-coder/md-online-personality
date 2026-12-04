import {useState} from 'react';import {Phone,Mail,MapPin,MessageCircle} from 'lucide-react';import {institute as i} from '../data/site';
export default function ContactSection(){const [sent,setSent]=useState(false);
const isPlaceholderWa=!i.whatsapp||/^910+$/.test(i.whatsapp);
const submit=e=>{e.preventDefault();const data=new FormData(e.target);const name=data.get('name'),email=data.get('email'),msg=data.get('message');
const text=`Hi, I am ${name} (${email}). ${msg}`;
if(i.whatsapp){window.open(`https://wa.me/${i.whatsapp}?text=${encodeURIComponent(text)}`,'_blank','noopener,noreferrer');}
else{window.location.href=`mailto:${i.email}?subject=${encodeURIComponent(`Inquiry from ${name}`)}&body=${encodeURIComponent(text)}`;}
setSent(true);e.target.reset();};
return(<section id="contact" className="bg-plum-900/50 py-16"><div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2"><div className="min-w-0"><h2 className="font-display text-3xl text-gold-400">Contact</h2>
<ul className="mt-5 space-y-3"><li className="flex items-start gap-2"><Phone className="shrink-0 text-gold-400"/><span>{i.phone}</span></li><li className="flex items-start gap-2"><Mail className="shrink-0 text-gold-400"/><span className="break-all">{i.email}</span></li><li className="flex items-start gap-2"><MapPin className="shrink-0 text-gold-400"/><span>{i.location}</span></li></ul>
<a href={`https://wa.me/${i.whatsapp}`} target="_blank" rel="noreferrer" className="btn-gold mt-5"><MessageCircle size={18}/>Chat on WhatsApp</a></div>
<form onSubmit={submit} className="min-w-0 space-y-3"><input name="name" required placeholder="Your name" className="input"/><input name="email" required type="email" placeholder="Email" className="input"/><textarea name="message" required rows="4" placeholder="Message" className="input"/>
<button className="btn-gold w-full sm:w-auto">Send message</button>
{isPlaceholderWa&&<p className="text-xs text-amber-300/90">Note: Demo WhatsApp number is active — replace it in src/data/site.js before going live.</p>}
{sent&&<p className="text-sm text-emerald-400">Opening WhatsApp... If it didn't open, <a href={`mailto:${i.email}`} className="underline text-gold-300">email us directly</a>.</p>}</form></div></section>);}
