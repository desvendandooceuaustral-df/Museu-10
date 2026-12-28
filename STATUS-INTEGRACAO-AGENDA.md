# Migração para Google Forms incorporado — status e ativação

A versão estática e a versão React mantêm o mesmo calendário do Museu. O formulário de dados passa a ser um Google Forms incorporado (iframe), exibido na mesma página depois da escolha da data e do turno.

## URL de agenda configurada

`https://script.google.com/macros/s/AKfycbzUSPfxZcKZPkC5NcH1Z7RYUW0he3ti4MqBaJ1kWYYHAtU74eKBts0CxNyRwF1aK59oSQ/exec`

A URL já está nos arquivos `agendamento-config.js` e `public/agendamento-config.js`.

## Google Forms criado e vinculado

A execução informada pela equipe em 28/12/2026 registrou a criação/conferência do formulário e concluiu sem erro. A configuração retornada pelo Apps Script foi:

- Formulário público: `https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform`
- Campo de data: `entry.1186414607`
- Campo de turno: `entry.56791623`
- Formulário de edição: mantido com a equipe responsável; não é necessário inseri-lo no site.

O site obtém a URL pública e os identificadores de pré-preenchimento pela resposta `googleForm` do endpoint `/exec`; esses dados não precisam ser fixados no JavaScript do site. A nova URL de implantação está configurada nos dois arquivos de configuração.

## O que o código preparado faz

- `doGet` devolve apenas datas/turnos ocupados e, depois de criado, a configuração pública e não sensível do Google Forms.
- `criarFormularioMuseu()` cria uma única vez o Google Forms, vincula as respostas à planilha atual e instala o gatilho de validação.
- O calendário do site pré-preenche a data e o turno no Forms incorporado.
- `aoEnviarFormularioMuseu_()` processa cada resposta com `LockService`, valida antecedência/regras e verifica duplicidade antes de inserir o pedido aprovado na aba `Pedidos`.
- Respostas duplicadas ou inválidas permanecem no histórico de respostas do Forms e são registradas na aba `Conflitos`; não entram como reserva em `Pedidos` e recebem e-mail explicativo quando há endereço válido.
- Pedidos aceitos entram como `pendente` e bloqueiam o turno até `recusado` ou `cancelado`.
- O site apresenta indicador visual de carregamento do iframe. O estado de envio e a confirmação da resposta dentro do iframe são controlados pelo Google Forms; o site não lê o conteúdo interno do iframe por restrições de segurança do navegador.

## Ativação necessária na conta Google

1. Abra o Apps Script ligado à planilha. Substitua o conteúdo do arquivo de código pelo `agendamento-apps-script-forms.gs` deste pacote.
2. Salve e execute `configurar()`.
3. Execute `criarFormularioMuseu()` uma única vez. Autorize os acessos de Planilhas, Forms, gatilhos e e-mail.
4. A função cria as abas `Pedidos`, `Conflitos` e `Configuração do Forms`, cria o formulário, vincula as respostas à planilha e instala o gatilho `aoEnviarFormularioMuseu_`.
5. Em `Implantar > Gerenciar implantações`, edite a implantação de App da Web já associada à URL acima e publique uma nova versão. Mantenha execução como proprietário e acesso compatível com consulta pública.
6. Abra a URL `/exec?action=availability&callback=teste`. A resposta deve incluir `success:true` e um objeto `googleForm` com `url`, `dateEntry` e `turnEntry`.
7. Publique a pasta atualizada no GitHub Pages.
8. Teste com dois navegadores: o primeiro envio válido deve surgir como `pendente` em `Pedidos`; o segundo envio para a mesma data/turno deve ir para `Conflitos` e receber aviso.

## Observação importante sobre duplicidade

O formulário usa ramificação por modalidade: somente “Visita ao Museu de Ciências (escola ou grupo)” mostra e valida o limite de 40 estudantes por turno. As demais modalidades não exibem esse limite e não recebem esse teto de quantidade. Os campos começam vazios em cada novo acesso; apenas data e turno escolhidos expressamente no calendário são preenchidos.

O calendário verifica a disponibilidade antes de mostrar o Forms. Como o Google Forms é um sistema externo, ele não permite ao site impedir a gravação da resposta no instante anterior ao clique em Enviar. Por isso, o gatilho faz a verificação definitiva após a resposta ser recebida: somente a primeira solicitação válida entra em `Pedidos`; uma resposta concorrente é classificada como conflito, não ocupa o turno e recebe notificação. O visitante verá a confirmação padrão do Forms de que a resposta foi recebida, por isso o texto de confirmação informa expressamente que a visita ainda depende de validação e retorno por e-mail.

## Arquivos relevantes

- `agendamento-apps-script-forms.gs`: código completo para o Google Apps Script.
- `agendamento-config.js`: URL de agenda da versão estática.
- `public/agendamento-config.js`: URL de agenda da versão React.
- `index.html`: calendário, formulário incorporado e estados visuais de carregamento.


## Correção do formulário não exibido

- O iframe do Google Forms usa `loading="eager"` e passa a ficar visível antes da atribuição da URL, evitando o ciclo de iframe oculto + carregamento lento.
- A URL pública do formulário e os identificadores de data/turno ficam como configuração pública de fallback em `agendamento-config.js` e `public/agendamento-config.js`.
- Se a API de disponibilidade falhar, o visitante ainda pode selecionar data/turno e abrir o Forms. A página informa que a disponibilidade não foi consultada; o gatilho do Forms precisa validar o pedido antes de inseri-lo em `Pedidos`.
- Se a API estiver disponível, turnos já ocupados continuam desativados normalmente.
- O envio no Forms é uma resposta recebida pelo Google; a confirmação da visita depende da validação posterior e do contato da equipe.
