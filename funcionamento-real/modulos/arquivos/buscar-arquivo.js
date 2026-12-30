import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="buscar-arquivo",categoria="arquivos",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:arquivos:buscar-arquivo",[]);h.push(registro);salvar("sistemak:arquivos:buscar-arquivo",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"buscar arquivo: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:arquivos:buscar-arquivo",[])}
