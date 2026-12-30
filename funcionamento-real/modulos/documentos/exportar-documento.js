import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="exportar-documento",categoria="documentos",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:documentos:exportar-documento",[]);h.push(registro);salvar("sistemak:documentos:exportar-documento",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"exportar documento: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:documentos:exportar-documento",[])}
