import {motion} from 'framer-motion';import {Calendar,Clock,Hourglass,Users} from 'lucide-react';
export function ClassCard({c}){const left=c.capacity-c.booked,full=left<=0;
return(<motion.div whileHover={{y:-6}} className="box overflow-hidden rounded">
<img src="/hero.jpg" alt={c.title} className="h-44 w-full object-cover" style={{objectPosition:c.pos}}/>
<div className="space-y-3 p-5"><div className="flex items-start justify-between gap-2"><h3 className="text-lg font-bold text-gold-300">{c.title}</h3>
<span className={`rounded px-2 py-1 text-xs font-bold ${full?'bg-red-600':'bg-emerald-600'}`}>{full?'FULL':'OPEN'}</span></div>
<p className="text-sm text-white/85">{c.description}</p>
<div className="grid grid-cols-2 gap-2 text-sm text-white/90"><span className="flex items-start gap-1.5 min-w-0"><Calendar size={16} className="mt-0.5 shrink-0"/>{c.date}</span><span className="flex items-start gap-1.5 min-w-0"><Clock size={16} className="mt-0.5 shrink-0"/>{c.time}</span><span className="flex items-start gap-1.5 min-w-0"><Hourglass size={16} className="mt-0.5 shrink-0"/>{c.duration}</span><span className="flex items-start gap-1.5 min-w-0"><Users size={16} className="mt-0.5 shrink-0"/>{c.booked}/{c.capacity} booked</span></div>
<div className="flex items-center justify-between"><b className="text-2xl text-gold-400">Rs {c.fee}</b><span className="text-sm">{full?'Seats Full':`${left} seats available`}</span></div>
{full&&<p className="rounded bg-red-900/50 p-2 text-sm">Seats Full. Registration is closed for this class.</p>}
{full?<button disabled className="btn-gold w-full">Seats Full</button>:<a href={c.paymentUrl} target="_blank" rel="noopener noreferrer" className="btn-gold w-full">Register Now</a>}</div></motion.div>);}
export default function ClassesSection({classes}){
return(<section id="classes" className="bg-plum-900/50 py-16"><div className="mx-auto max-w-7xl px-4"><h2 className="font-display text-3xl text-gold-400">Classes</h2>
<div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{classes.map(c=><ClassCard key={c.id} c={c}/>)}</div></div></section>);}
