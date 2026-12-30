import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="criar-documento",categoria="documentos",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:documentos:criar-documento",[]);h.push(registro);salvar("sistemak:documentos:criar-documento",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"criar documento: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:documentos:criar-documento",[])}
