import {salvar,ler,corrigirTexto,identificarArquivo} from "../../nucleo.js";
export const funcao="listar-agenda",categoria="agenda",dona="SISTEMA K";
export function executar(entrada=""){const texto=corrigirTexto(entrada);const registro={funcao,categoria,dona,entrada:texto,quando:new Date().toISOString(),arquivo:identificarArquivo(funcao+".txt",texto)};const h=ler("sistemak:agenda:listar-agenda",[]);h.push(registro);salvar("sistemak:agenda:listar-agenda",h.slice(-200));return{ok:true,dona,categoria,funcao,resultado:"listar agenda: "+(texto||"pronto"),registro}}
export function historico(){return ler("sistemak:agenda:listar-agenda",[])}
