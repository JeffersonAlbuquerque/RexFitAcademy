export const gym = {
 name:'RexFit Academia', phone:'(83) 98737-6159', whatsapp:'5583987376159',
 instagram:'https://www.instagram.com/rexfitacademia/',
 address:'Rua Pedro Lopes, Rua Salustiano S Brasileiro – Centro, Igaracy – PB, CEP 58775-000',
 maps:'https://www.google.com/maps/search/?api=1&query=RexFit+Academia+Igaracy+PB'
};
export const whatsapp = (msg='Olá! Gostaria de saber mais sobre a RexFit Academia.') => 'https://wa.me/'+gym.whatsapp+'?text='+encodeURIComponent(msg);
const extras=['Avaliação física','Aplicativo de treino','Leve até 6 amigos gratuitamente durante o plano (1 por vez)'];
export const plans = [
 {name:'ELITE',price:75,term:'12 meses',color:'#efc04e',payment:'Plano anual à vista no Pix, débito ou crédito em 6x sem juros',features:extras},
 {name:'FOCUS',price:89,term:'Recorrente',color:'#38ce72',payment:'Cobrança automática mensal no cartão, sem comprometer o limite total',features:['Cadastro mínimo de 6 meses',...extras]},
 {name:'EVOLUTION',price:85,term:'6 meses',color:'#ff4048',payment:'Plano semestral à vista no Pix, débito ou crédito em 6x sem juros',features:extras},
 {name:'DAY',price:69,term:'6 meses',color:'#ff4048',payment:'Plano semestral à vista no Pix, débito ou crédito em 6x sem juros',features:['Acesso das 7h às 13h',...extras]},
 {name:'START',price:99,term:'1 mês',color:'#54a9ff',payment:'Pagamento à vista no Pix ou cartão',features:['Acesso livre por 1 mês','Sem fidelidade','Aplicativo de treino']}
];
export const schedule=[{day:'Segunda a sexta',time:'05h – 21h',note:'Sem fechar para o almoço'},{day:'Sábado',time:'07h – 13h',note:'Horário reduzido'}];
export const faqs=[
 ['Como faço minha matrícula?','Escolha um plano, preencha o formulário de pré-matrícula e confirme o envio da mensagem já preenchida à RexFit no WhatsApp para confirmar valores, condições e concluir sua matrícula.'],
 ['Existe plano sem fidelidade?','Sim. O Start oferece acesso livre por um mês, sem fidelidade, por R$ 99,00.'],
 ['A academia fecha para o almoço?','Não. De segunda a sexta, o funcionamento é das 05h às 21h, sem intervalo para o almoço.'],
 ['Posso levar amigos?','Os planos Elite, Focus, Evolution e Day permitem levar até 6 amigos gratuitamente durante o plano, um por vez. Confirme as condições com a academia.'],
 ['Quais são as formas de pagamento?','Os materiais informam Pix, cartão de débito e crédito, conforme o plano. O Focus tem cobrança recorrente no cartão.'],
 ['Posso treinar apenas um dia?','A diária divulgada é de R$ 20,00. Confirme a disponibilidade pelo WhatsApp.'],
 ['Qual é o horário em domingos e feriados?','Consulte a academia pelo WhatsApp para confirmar o funcionamento nesses dias.']
];
