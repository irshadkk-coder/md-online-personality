import {motion} from 'framer-motion';import {BadgeCheck,Mic,Award,Video} from 'lucide-react';
export default function Hero(){
const chips=[[BadgeCheck,'Live Online Classes'],[Mic,'Public Speaking'],[Award,'Certificate on Completion']];
const cards=[[Video,'Live Online Classes','Interactive sessions via Zoom with expert trainers in real-time'],[Mic,'Public Speaking Mastery','Learn stage presence, communication tips, and confidence building exercises'],[Award,'Certificate on Completion','Get a certified certificate after completion to boost your profile & career']];
return(<section id="home" className="relative overflow-hidden bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800">
<img src="/logo.png" alt="" aria-hidden className="pointer-events-none absolute left-1/3 top-10 w-[420px] opacity-10"/>
<div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 lg:grid-cols-2">
<motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
<h1 className="text-5xl font-extrabold leading-tight sm:text-6xl"><span className="text-gold-400">Speak Confident</span><br/>Live Confident</h1>
<p className="mt-5 max-w-xl text-white/90">Transform your communication skills with India's most affordable 2-Day online personality development program. Build confidence, master public speaking, and unlock your true potential from the comfort of your home.</p>
<div className="mt-6 flex flex-wrap gap-5 text-sm text-gold-300">{chips.map(([I,t])=><span key={t} className="flex items-center gap-2"><I size={22}/>{t}</span>)}</div>
<div className="box mt-6 max-w-xl rounded p-4"><h3 className="text-center text-xl font-bold text-gold-400">Course Details</h3>
<ul className="mt-2 list-disc pl-6 font-medium"><li>Course Duration: 2 Days</li><li>Fees: <b className="text-gold-400">Rs 885 Only</b></li><li>Classes will start on Zoom after 130 admissions</li></ul></div>
<div className="mt-5 flex flex-wrap gap-3"><a href="#classes" className="btn-gold">Explore Classes</a><a href="#about" className="btn-line">Learn More</a><a href="#certifications" className="btn-line">View Certifications</a></div>
</motion.div>
<motion.img initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}} src="/hero.jpg" alt="Smiling participants" className="mx-auto w-full max-w-xl rounded-lg object-cover"/>
</div>
<div className="relative mx-auto grid max-w-7xl gap-5 px-4 pb-10 md:grid-cols-3">{cards.map(([I,t,d])=>
<div key={t} className="box rounded p-5"><div className="flex items-center gap-3 text-xl font-bold text-gold-400"><I/>{t}</div><p className="mt-2 text-sm text-white/90">{d}</p></div>)}</div>
</section>);}
