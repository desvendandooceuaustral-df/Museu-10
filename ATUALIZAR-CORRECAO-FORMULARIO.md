# Atualização para corrigir o calendário e o Google Forms

## O que esta atualização resolve

- Corrige o iframe do Forms: o formulário não fica mais em carregamento lento enquanto permanece oculto. Ele é exibido antes de receber a URL de carregamento.
- Inclui uma configuração pública de fallback para o Google Forms já criado, com os campos de pré-preenchimento de data e turno.
- Se o serviço de consulta dos horários estiver temporariamente sem resposta, o visitante ainda pode escolher data/turno e abrir o formulário. A tela informa que a disponibilidade terá de ser confirmada pela equipe.
- Se a consulta central responder, os turnos que já estão ocupados continuam sendo identificados no calendário.

## O que deve ser publicado

1. Baixe e extraia o ZIP completo.
2. Abra a pasta `Museu-main` que está dentro do ZIP.
3. Atualize o conteúdo do diretório que o GitHub Pages usa para publicar o site, preservando a estrutura de pastas e os arquivos de configuração do repositório que não pertencem ao ZIP.
4. Confira que `index.html` e `agendamento-config.js` ficam no mesmo diretório publicado (ou ambos dentro da pasta de publicação escolhida no GitHub Pages).
5. Faça commit e push para a branch de publicação.
6. Aguarde o GitHub Pages concluir a publicação e abra o site em janela anônima com Ctrl+F5.

## Não é necessário fazer agora

- Não crie outra planilha.
- Não crie outro Google Forms.
- Não execute `criarFormularioMuseu()` novamente.
- Não altere o endereço `/exec`: a URL mais recente já está no pacote.
- Não substitua o Apps Script apenas para corrigir o carregamento do iframe.

## Como testar

1. Abra a seção de visitação.
2. Selecione uma data válida.
3. Escolha manhã ou tarde.
4. O Google Forms deverá aparecer dentro da página, com data e turno pré-preenchidos.
5. Se o site avisar que não conseguiu consultar a agenda, o formulário ainda poderá ser enviado; nesse caso, a equipe terá de validar a disponibilidade antes de confirmar a visita.
6. Faça uma resposta de teste e confira se ela aparece na aba de respostas vinculada à planilha. Confirme também que o gatilho `aoEnviarFormularioMuseu_` está ativo e encaminha pedidos válidos para `Pedidos` e conflitos para `Conflitos`.

## Segurança da confirmação

O Google Forms confirma apenas que recebeu uma resposta. A visita só deve ser considerada solicitada após o gatilho validar os dados e registrar o pedido em `Pedidos`; a confirmação da visita continua dependendo do retorno da equipe.
