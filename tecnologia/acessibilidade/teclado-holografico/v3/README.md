# Teclado Holográfico KORVIL v3 — Sistema K

Versão: v3 (2026-12-31) · Marcador: `teclado-holografico v3 dois-mouses-trio postagem 2026-12-31`
v1 e v2 continuam guardadas ao lado, sem apagar nem substituir. Não é teclado padrão: normal continua nos chats/celular; este é opcional, em Tecnologia/Acessibilidade do Sistema K, para conectar outro aparelho.

## O que tem
- Teclado azul, celular na horizontal, bem aberto até as bordas, um pouco curvado/ergonômico, com TODAS as teclas de computador (F1–F12, Esc, Backspace, Delete, Insert, Home/End, PgUp/PgDn, setas, Ctrl/Win/Alt/AltGr/Menu, Caps, Shift dos dois lados, numérico completo), digitando de verdade no visor.
- Dois formatos: primeiro Stark em arco; setinha pequenininha embaixo do espaço troca o teclado inteiro para o segundo (círculo esquerdo gira, círculo direito sobe/desce). Nunca um em cima do outro.
- Engrenagem no cantinho superior esquerdo abre as configurações dentro da própria pasta (rede, teclado ativo, tamanho, brilho, vibração, som, copiar texto, baixar completo, copiar código completo).
- **Dois mouses simultâneos E/D** (esquerda/direita), um por mão, cada um com todas as funções: toque rápido e soltar = clique na tecla; contato contínuo sobre o teclado = mouse, com sobreposição transparente e teclado translúcido; soltar = clique esquerdo; segurar parado = clique direito. Dá para clicar com um ou com os dois ao mesmo tempo, em qualquer lugar.
- Mouse e teclado **separados dentro do Sistema K**, comunicando só pelo comando de contato, para um não bugar o outro.
- Trio microfone / alto-falante / telefone ao vivo, reutilizando a base da K-ONVERSA (não recriado): microfonezinho com reconhecimento real, ativar/desativar quando quiser.
- Acompanhamento de tela do K-O.R automático ao ativar o teclado, em tempo real, **sem mostrar a câmera** por baixo.
- Sincronização fácil: conectar com senha (qualquer senha, uma vez) → gera link → envia → quem recebe só aceita/confirma, sem senha de novo.

## Interligação (um dono por função)
- Ativação/sincronização das mãos + acompanhamento de tela: K-O.R (`korvil-app/kor`, `gesto/teclado-holografico-ativacao/v2/`).
- Trio de voz: K-ONVERSA (`korvil-app/konversa`, `K-ONVERSA/voz/teclado-holografico-trio/v1/`).
- Trava de bloqueio/pareamento: ARMAGEDOM (`korvil-app/armageddon`, `vigilancia/bloqueio-teclado-holografico/v2/`).

Honesto: neste arquivo estático o pareamento fica ativo só na sessão; sincronização permanente para sempre entre aparelhos, com reconexão automática, precisa do servidor/sistema KORVIL — ainda NÃO está permanente. Teste no moto g15 + aparelho conectado pendente. Sem segredos nem dados pessoais.
Código próprio; referências abertas apenas estudadas (MediaPipe Apache-2.0, VYRA/Dynago MIT).
