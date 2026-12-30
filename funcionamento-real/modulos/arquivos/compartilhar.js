import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="compartilhar",categoria="arquivos",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:arquivos:compartilhar",[]);h.push(registro);salvar("sistemak:arquivos:compartilhar",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"compartilhar: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:arquivos:compartilhar",[])}
