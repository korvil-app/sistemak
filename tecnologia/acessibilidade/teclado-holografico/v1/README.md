# Teclado Holográfico KORVIL — Sistema K

Versão: v1 (2026-12-31) · Marcador: `teclado-holografico v1 postagem 2026-12-31`

## Onde fica cada parte (sem duplicar função)
- **Sistema K (este repo)** — o teclado em si, em Tecnologia/Acessibilidade: `tecnologia/acessibilidade/teclado-holografico/v1/index.html`
- **K-O.R (`korvil-app/kor`)** — só ativação e sincronização das mãos/câmera/gesto: `gesto/teclado-holografico-ativacao/v1/`
- **ARMAGEDOM (`korvil-app/armageddon`)** — só a trava de bloqueio/segurança: `vigilancia/bloqueio-teclado-holografico/v1/`

As três partes funcionam juntas e interligadas; os arquivos de cada uma ficam separados no repo certo.

## Regras do teclado
- **Não é o teclado padrão.** Nos chats e no uso do celular continua o teclado normal por enquanto.
- É opcional, desligado nas configurações nativas de acessibilidade; só liga quando KORVIL quiser usar dessa forma.
- Serve para mexer em outro dispositivo pelo celular: Bluetooth, Wi-Fi ou link, com lista de aparelhos pareados; aparelho conhecido e por perto conecta sozinho ao ativar (no programa do aparelho).
- Primeiro formato: Stark em arco, azul, horizontal, todas as teclas de computador tradicional (inclui apagar/Delete e numérico).
- Setinha embaixo do espaço muda o formato do teclado inteiro (nunca um em cima do outro): segundo formato com círculo esquerdo que gira e círculo direito que sobe/desce.
- Baixar arquivo completo e copiar código completo dentro da página.

## Honesto: o que esta página faz e o que é do programa do aparelho
- Nesta página (testável aqui): teclado completo digitando no visor, troca de formato pela setinha, baixar/copiar, reconhecimento de conexão do navegador (online/offline) com reverificação automática.
- Só no programa do aparelho (moto g15 + aparelho pareado, teste pendente): câmera reconhecendo a mão, ativação mesmo bloqueado, pareamento Bluetooth/Wi-Fi/link real e digitação no outro dispositivo. Navegador não lista redes/aparelhos Wi-Fi nem Bluetooth livremente.

## Código aberto
Código próprio desta página, sem copiar código de terceiros. Referências abertas estudadas (não copiadas): MediaPipe Hand Landmarker (Apache-2.0), projetos MIT de gesto dinâmico (VYRA, Dynago) e de palma (PalmPrintAuthentication). Nenhum segredo, chave ou dado pessoal neste pacote.
