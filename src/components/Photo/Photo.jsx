import s from './Photo.module.scss';
const photos={facade:{file:'facade',ratio:'377/475',label:'Fachada da RexFit em publicação do Instagram'},gym:{file:'gym',ratio:'374/275',label:'Equipamentos e treino na RexFit'},team:{file:'team',ratio:'377/475',label:'Publicação da RexFit Academia'},street:{file:'street',ratio:'299/175',label:'Fachada da RexFit vista da rua'}};
export default function Photo({type,className=''}){const p=photos[type];return <div className={s.photo+' '+className} style={{aspectRatio:p.ratio}}><img alt={p.label} loading="lazy" src={'/images/'+p.file+'.webp'}/></div>}
