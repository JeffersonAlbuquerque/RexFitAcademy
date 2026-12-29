import {useEffect,useRef,useState} from 'react';
import {X,MessageCircle,ShieldCheck} from 'lucide-react';
import {plans,whatsapp} from '../../data/gym';
import s from './Enrollment.module.scss';

const digits = value => value.replace(/\D/g,'');
const maskCpf = value => digits(value).slice(0,11).replace(/^(\d{3})(\d)/,'$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/,'$1.$2.$3').replace(/(\d{3})(\d{1,2})$/,'$1-$2');
const maskPhone = value => {const n=digits(value).slice(0,11);if(n.length<=2)return n;if(n.length<=7)return '('+n.slice(0,2)+') '+n.slice(2);return '('+n.slice(0,2)+') '+n.slice(2,n.length-4)+'-'+n.slice(-4)};
function validCpf(value){const n=digits(value);if(n.length!==11||/^([0-9])\1{10}$/.test(n))return false;for(const end of [9,10]){let total=0;for(let i=0;i<end;i++)total+=Number(n[i])*(end+1-i);const check=(total*10)%11;if(Number(n[end])!==(check===10?0:check))return false;}return true;}
const localToday=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const initial = plan => ({plan:plan||'',name:'',email:'',cpf:'',birth:'',phone:''});
export default function Enrollment({selectedPlan,onClose}){
 const dialog=useRef(null);
 const [form,setForm]=useState(()=>initial(selectedPlan));
 const [error,setError]=useState('');
 useEffect(()=>{const el=dialog.current;const old=document.activeElement;el.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous;if(el.open)el.close();old?.focus?.()}},[]);
 const update=(key,value)=>{setForm(previous=>({...previous,[key]:value}));setError('')};
 const submit=e=>{e.preventDefault();if(!validCpf(form.cpf)){setError('Confira o CPF: os dígitos informados não são válidos.');return;}if(digits(form.phone).length<10){setError('Informe um telefone com DDD.');return;}if(!form.name.trim().includes(' ')){setError('Informe seu nome completo.');return;}if(form.birth>localToday()){setError('A data de nascimento não pode ser futura.');return;}const birth=form.birth.split('-').reverse().join('/');const message=['Olá, RexFit! Gostaria de fazer minha pré-matrícula.','','Plano: '+form.plan,'Nome completo: '+form.name.trim(),'E-mail: '+form.email.trim(),'CPF: '+form.cpf,'Data de nascimento: '+birth,'Número de telefone: '+form.phone].join('\n');window.location.assign(whatsapp(message));};
 return <dialog ref={dialog} className={s.dialog} aria-labelledby="enrollment-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===dialog.current)onClose()}}>
 <div className={s.panel}>
 <button className={s.close} onClick={onClose} aria-label="Fechar pré-matrícula"><X size={23}/></button>
 <div className={s.eyebrow}>PRÉ-MATRÍCULA REXFIT</div>
 <h2 id="enrollment-title">Parabéns pela escolha!</h2>
 <p className={s.intro}>Preencha as informações para solicitar sua pré-matrícula com a academia.</p>
 <form onSubmit={submit} className={s.form}>
 <label className={s.field}><span>Plano escolhido</span><select required value={form.plan} onChange={e=>update('plan',e.target.value)}><option value="" disabled>Selecione seu plano</option>{plans.map(p=><option key={p.name} value={p.name}>{p.name} — R$ {p.price},00{p.name==='START'?' / 1 mês':' / mês'}</option>)}</select></label>
 <label className={s.field}><span>Nome completo</span><input autoComplete="name" required maxLength={120} value={form.name} onChange={e=>update('name',e.target.value)} placeholder="Seu nome completo"/></label>
 <label className={s.field}><span>E-mail</span><input type="email" autoComplete="email" required maxLength={160} value={form.email} onChange={e=>update('email',e.target.value)} placeholder="nome@email.com"/></label>
 <div className={s.row}><label className={s.field}><span>CPF</span><input inputMode="numeric" autoComplete="off" required value={form.cpf} onChange={e=>update('cpf',maskCpf(e.target.value))} placeholder="000.000.000-00" maxLength={14}/></label><label className={s.field}><span>Data de nascimento</span><input required type="date" autoComplete="bday" max={localToday()} value={form.birth} onChange={e=>update('birth',e.target.value)}/></label></div>
 <label className={s.field}><span>Número de telefone</span><input inputMode="tel" autoComplete="tel-national" type="tel" required value={form.phone} onChange={e=>update('phone',maskPhone(e.target.value))} placeholder="(83) 99999-9999" maxLength={15}/></label>
 <div className={s.privacy}><ShieldCheck size={20}/><span>O site não armazena seus dados. Ao continuar, eles serão incluídos no link do WhatsApp e na mensagem para a RexFit. Confira e confirme o envio na conversa.</span></div>
 {error&&<p className={s.error} role="alert">{error}</p>}
 <button className={'button '+s.submit} type="submit"><MessageCircle size={19}/> Enviar pré-matrícula pelo WhatsApp</button>
 </form>
 </div></dialog>
}
