import {MessageCircle} from 'lucide-react';import {institute} from '../data/site';
export default function WhatsAppButton(){return <a href={`https://wa.me/${institute.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-30 rounded-full bg-emerald-500 p-3 shadow-lg"><MessageCircle/></a>;}
