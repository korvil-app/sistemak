import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="lembrete",categoria="agenda",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:agenda:lembrete",[]);h.push(registro);salvar("sistemak:agenda:lembrete",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"lembrete: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:agenda:lembrete",[])}
