// Instalar softwares e programas — sistemak. instalar softwares e outros programas como serviço e tecnologia.
// Compactado por fora, extenso por dentro, tudo ligado pelo konector.
(function (global) {
  "use strict";
  var modo = { ia: "sistemak", nome: "Instalar softwares e programas", descricao: "instalar softwares e outros programas como serviço e tecnologia",
    passos: ["achar programa", "instalar", "configurar", "testar"], ligaCom: ["sok", "armageddon"] };
  function executar(entrada) {
    return { modo: modo, entrada: entrada || {}, feito: true };
  }
  var api = { modo: modo, executar: executar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.KorvilParte = global.KorvilParte || {};
  global.KorvilParte["sistemak/instalar-programas"] = api;
})(typeof window !== "undefined" ? window : globalThis);
