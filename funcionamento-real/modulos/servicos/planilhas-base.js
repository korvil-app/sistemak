import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="planilhas-base",categoria="servicos",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:servicos:planilhas-base",[]);h.push(registro);salvar("sistemak:servicos:planilhas-base",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"planilhas base: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:servicos:planilhas-base",[])}
