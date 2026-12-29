import {useState} from 'react';
import Enrollment from '../../components/Enrollment/Enrollment';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import Structure from '../../components/Structure/Structure';
import Plans from '../../components/Plans/Plans';
import Schedule from '../../components/Schedule/Schedule';
import FAQ from '../../components/FAQ/FAQ';
import Location from '../../components/Location/Location';
import Footer from '../../components/Footer/Footer';
import WhatsAppButton from '../../components/WhatsAppButton/WhatsAppButton';
import s from './Home.module.scss';
export default function Home(){const [enrollment,setEnrollment]=useState(null);const openEnrollment=plan=>setEnrollment({plan:typeof plan==='string'?plan:''});return <div className={s.page}><Header onEnroll={openEnrollment}/><main><Hero/><About/><Structure/><Plans onEnroll={openEnrollment}/><Schedule/><FAQ/><Location/></main><Footer onEnroll={openEnrollment}/><WhatsAppButton/>{enrollment&&<Enrollment selectedPlan={enrollment.plan} onClose={()=>setEnrollment(null)}/>}</div>}
