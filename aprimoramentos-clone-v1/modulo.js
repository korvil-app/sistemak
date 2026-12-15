// SISTEMA K - documentos e servicos. Modelo nao substitui profissional juridico.
(function(root){
"use strict";
var MODELOS={
 proposta:{nome:"Proposta de servico",campos:["cliente","servico","valor","prazo","data"]},
 recibo:{nome:"Recibo",campos:["recebiDe","valor","referenteA","data","assinatura"]},
 contrato:{nome:"Contrato simples",campos:["parteA","parteB","objeto","valor","prazo","data"]},
 curriculo:{nome:"Curriculo",campos:["nome","cargo","resumo","experiencia","contato"]}};
function gerarDocumento(tipo,dados){
  var modelo=MODELOS[tipo];if(!modelo)throw new Error("modelo desconhecido: "+tipo);
  dados=dados||{};
  var faltando=modelo.campos.filter(function(c){return !String(dados[c]||"").trim();});
  var v=function(c){return String(dados[c]||"["+c+"]");};
  var linhas=[];
  if(tipo==="proposta")linhas=["PROPOSTA DE SERVICO","","Cliente: "+v("cliente"),"Servico: "+v("servico"),
    "Valor: "+v("valor"),"Prazo: "+v("prazo"),"Data: "+v("data"),"","Aguardamos sua aprovacao."];
  if(tipo==="recibo")linhas=["RECIBO","","Recebi de "+v("recebiDe")+" a importancia de "+v("valor")+
    ", referente a "+v("referenteA")+".","","Data: "+v("data"),"Assinatura: "+v("assinatura")];
  if(tipo==="contrato")linhas=["CONTRATO SIMPLES DE PRESTACAO DE SERVICOS","",
    "Parte A: "+v("parteA"),"Parte B: "+v("parteB"),"Objeto: "+v("objeto"),"Valor: "+v("valor"),
    "Prazo: "+v("prazo"),"Data: "+v("data"),"",
    "As partes concordam com o objeto, o valor e o prazo acima. Modelo simples: nao substitui profissional juridico."];
  if(tipo==="curriculo")linhas=[v("nome").toUpperCase(),v("cargo"),"","RESUMO",v("resumo"),"",
    "EXPERIENCIA",v("experiencia"),"","CONTATO",v("contato")];
  var limpos={};modelo.campos.forEach(function(c){limpos[c]=String(dados[c]||"");});
  return{tipo:tipo,nome:modelo.nome,texto:linhas.join("\n"),faltando:faltando,
    json:{tipo:tipo,geradoEm:new Date().toISOString(),dados:limpos},
    aviso:"Modelo nao substitui profissional juridico. Confira antes de assinar ou enviar."};
}
var api={MODELOS:MODELOS,gerarDocumento:gerarDocumento};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.SistemaKDocs=api;
})(typeof window!=="undefined"?window:globalThis);
