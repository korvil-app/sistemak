# Teclado Holográfico KORVIL v4 — Sistema K

Versão: v4 (2026-12-31) · Marcador: `teclado-holografico v4 botoes-cantos-olhinho postagem 2026-12-31`
v1, v2 e v3 continuam guardadas ao lado, sem apagar nem substituir. Correção da v4: posição dos botões nos cantos e olhinho do acompanhamento. Não é teclado padrão: normal continua nos chats/celular; este é opcional, em Tecnologia/Acessibilidade do Sistema K, para conectar outro aparelho.

## O que tem
- Teclado azul, celular na horizontal, bem aberto até as bordas, um pouco curvado/ergonômico, com TODAS as teclas de computador (F1–F12, Esc, Backspace, Delete, Insert, Home/End, PgUp/PgDn, setas, Ctrl/Win/Alt/AltGr/Menu, Caps, Shift dos dois lados, numérico completo), digitando de verdade no visor.
- Dois formatos: primeiro Stark em arco; setinha pequenininha embaixo do espaço troca o teclado inteiro para o segundo (círculo esquerdo gira, círculo direito sobe/desce). Nunca um em cima do outro.
- Engrenagem/configurações no **canto inferior esquerdo** abre as configurações dentro da própria pasta (rede, teclado ativo, tamanho, brilho, vibração, som, copiar texto, baixar completo, copiar código completo).
- **Dois mouses simultâneos E/D** (esquerda/direita), um por mão, cada um com todas as funções: toque rápido e soltar = clique na tecla; contato contínuo sobre o teclado = mouse, com sobreposição transparente e teclado translúcido; soltar = clique esquerdo; segurar parado = clique direito. Dá para clicar com um ou com os dois ao mesmo tempo, em qualquer lugar.
- Mouse e teclado **separados dentro do Sistema K**, comunicando só pelo comando de contato, para um não bugar o outro.
- Trio microfone / alto-falante / telefone ao vivo no **canto inferior direito, abaixo dos números, na direção da setinha central e afastados dela**, reutilizando a base da K-ONVERSA (não recriado): microfonezinho com reconhecimento real, ativar/desativar quando quiser.
- Acompanhamento de tela do K-O.R automático ao ativar o teclado, em tempo real, **sem mostrar a câmera** por baixo; **olhinho na ponta da barrinha de digitar, acima do Pause, piscando ao vivo** só para o dono.
- Sincronização fácil: conectar com senha (qualquer senha, uma vez) → gera link → envia → quem recebe só aceita/confirma, sem senha de novo.

## Interligação (um dono por função)
- Ativação/sincronização das mãos + acompanhamento de tela: K-O.R (`korvil-app/kor`, `gesto/teclado-holografico-ativacao/v2/`).
- Trio de voz: K-ONVERSA (`korvil-app/konversa`, `K-ONVERSA/voz/teclado-holografico-trio/v1/`).
- Trava de bloqueio/pareamento: ARMAGEDOM (`korvil-app/armageddon`, `vigilancia/bloqueio-teclado-holografico/v2/`).

Honesto: neste arquivo estático o pareamento fica ativo só na sessão; sincronização permanente para sempre entre aparelhos, com reconexão automática, precisa do servidor/sistema KORVIL — ainda NÃO está permanente. Teste no moto g15 + aparelho conectado pendente. Sem segredos nem dados pessoais.
Código próprio; referências abertas apenas estudadas (MediaPipe Apache-2.0, VYRA/Dynago MIT).
