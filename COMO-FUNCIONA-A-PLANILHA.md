# Como o Google Forms e a agenda usam a mesma planilha

**Planilha de destino:** `1NatY1xjp0eBMvRaPtU1K8ZvCo72JHmOeqWl2rp_Yf14`

O Google Forms será vinculado diretamente a esse arquivo por `form.setDestination(FormApp.DestinationType.SPREADSHEET, PLANILHA_ID)`. Não será criada uma segunda planilha.

## Abas do mesmo arquivo

- **Respostas ao formulário 1** (o nome pode variar): respostas brutas gravadas automaticamente pelo Google Forms, antes da triagem. Inclui também respostas que depois forem identificadas como duplicadas ou inválidas.
- **Pedidos**: solicitações que passaram pelas validações e foram aceitas como pendentes. Cada linha nessa aba ocupa a combinação data + turno.
- **Conflitos**: respostas que chegaram depois de o turno ser ocupado ou que não passaram pelas validações. Elas não são tratadas como reserva válida. Quando há e-mail válido, o script envia um aviso para a pessoa.
- **Configuração do Forms**: links administrativo e público do formulário e identificação da planilha vinculada. Deve permanecer restrita à equipe.

## Regras de disponibilidade

- Pedidos com status `pendente` ou `confirmado` bloqueiam o turno.
- Pedidos com status `recusado` ou `cancelado` liberam o turno.
- A trava é por data + turno (`Manhã` ou `Tarde`).
- O Apps Script usa `LockService` para que duas execuções simultâneas não gravem duas reservas válidas para o mesmo turno.
- O calendário consulta a aba `Pedidos`; dados pessoais das respostas nunca são enviados ao site, apenas a lista de datas e turnos ocupados.

## Limitação própria do Google Forms incorporado

O Forms recebe e grava a resposta bruta antes de o gatilho de envio executar a validação final. Por isso, uma resposta duplicada pode aparecer na aba de respostas brutas, mas não será incluída em `Pedidos`: irá para `Conflitos` e receberá um aviso por e-mail. A tela de confirmação do Google Forms informa que a resposta foi recebida, não que a visita foi confirmada. A equipe confirma a visita depois.

O site pode exibir animação durante o carregamento do iframe. Por segurança do navegador (isolamento entre origens), o site não consegue ler o conteúdo interno do Google Forms nem substituir sua animação de envio por um indicador próprio confiável. A confirmação de recebimento e o estado de envio são apresentados pelo próprio Google Forms.

## Ativação necessária

No projeto Apps Script vinculado à planilha, instalar o conteúdo de `agendamento-apps-script.gs`, salvar e executar `configurar()` e, depois, executar `criarFormularioMuseu()` uma única vez. A função cria o formulário, conecta as respostas ao arquivo desta planilha e instala o gatilho de validação. Em seguida, atualizar a implantação existente do App da Web para uma nova versão e republicar o site pelo GitHub Pages.

Não compartilhar a planilha publicamente. O formulário pode ser público, mas o arquivo de respostas deve permanecer restrito aos responsáveis.


## Limite de participantes por modalidade

O Google Forms apresenta uma seção própria para “Visita ao Museu de Ciências (escola ou grupo)”, com indicação e validação de 1 a 40 estudantes por turno. As demais modalidades seguem por outra seção, sem a indicação nem o limite de 40. A aba Pedidos recebe a quantidade normalizada no mesmo campo administrativo.

Os campos de identificação não são pré-preenchidos pelo site nem salvos localmente. Somente a data e o turno escolhidos expressamente no calendário são transferidos ao formulário.
