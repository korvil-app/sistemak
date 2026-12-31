// sistemak — chamada leve, sem duplicar o motor. Nicho: documentos e serviços profissionais.
export function pedirPesquisa(assunto) {
  return { comando: 'pesquisa-combinada', iaPedido: 'sistemak', nicho: 'documentos e serviços profissionais', assunto };
}
