// Cérebro do SISTEMA K — foco: documentos, agenda e serviços
const FOCO = "documentos, agenda e serviços";
const COMANDOS = ["criar documento", "agendar", "organizar arquivos"];
function pensar(pedido){
  const p = pedido.toLowerCase();
  const cmd = COMANDOS.find(c => p.includes(c.split(' ')[0]));
  return cmd ? {acao: cmd, foco: FOCO} : {acao:'perguntar', pergunta:'Quer que eu faça isso no foco de '+FOCO+'?'};
}
if (typeof module !== 'undefined') module.exports = {pensar, FOCO, COMANDOS};
