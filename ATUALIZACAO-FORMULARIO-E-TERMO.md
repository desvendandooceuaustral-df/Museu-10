# Atualização do formulário e do termo

## Alterações
- Adicionado o link curto público do Google Forms: https://forms.gle/67r5DQmxY6PXH6bs6.
- Mantido o endereço canônico conhecido do mesmo formulário no iframe para pré-preencher data e turno; o link curto é usado como alternativa.
- Mantidos os identificadores de pré-preenchimento `entry.1186414607` (data) e `entry.56791623` (turno), provenientes do registro de criação informado.
- Incluído na seção de visitação um cartão com links para abrir e baixar `docs/termo-seguranca.pdf`.
- Melhorado o comportamento de carregamento: o iframe não é ocultado automaticamente por timeout; o visitante recebe aviso e link alternativo.
- Os botões de turno continuam disponíveis quando a consulta de disponibilidade falhar, com a indicação de que a equipe precisa validar a disponibilidade.
- O PDF identifica-se como documento informativo em minuta para validação institucional; essa condição foi mantida visível para não apresentá-lo como termo institucional já aprovado.

## Publicação
1. Substitua no repositório a versão publicada pelos arquivos deste pacote, preservando a estrutura `Museu-main/`.
2. Confira que `index.html`, `agendamento-config.js`, `docs/termo-seguranca.pdf` e `assets/` estejam na pasta/branch configurada no GitHub Pages.
3. Faça commit/push e aguarde o deploy.
4. Teste calendário, escolha de turno, carregamento do Forms, link externo e download/abertura do PDF em desktop e celular.

## Observação sobre o formulário
O link curto informado foi armazenado como link público alternativo. O iframe usa o URL canônico retornado anteriormente pelo Apps Script para preservar os parâmetros de pré-preenchimento. Isso pressupõe que o link curto informado aponta para o mesmo formulário identificado no log de criação. Caso o Forms incorporado abra um formulário diferente, será necessário conferir o URL canônico e os IDs `entry.*` na opção de pré-preenchimento do Google Forms.
