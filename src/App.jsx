import {classes} from './data/site';
import Header from './components/Header';import Hero from './components/Hero';import About from './components/About';
import ClassesSection from './components/ClassesSection';import CertificateSection from './components/CertificateSection';
import ContactSection from './components/ContactSection';import Footer from './components/Footer';import WhatsAppButton from './components/WhatsAppButton';
export default function App(){
return(<><Header/><main><Hero/><About/><ClassesSection classes={classes}/><CertificateSection/><ContactSection/></main>
<Footer/><WhatsAppButton/></>);}
