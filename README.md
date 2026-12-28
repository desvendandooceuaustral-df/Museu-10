# Museu Desvendando o Céu Austral — UFRPE

Projeto do site institucional do Museu de Ciências Desvendando o Céu Austral, iniciativa vinculada à Universidade Federal Rural de Pernambuco (UFRPE).

## Estrutura

- `index.html`: versão estática principal, pronta para GitHub Pages.
- `assets/`: fotografias, logomarcas, vídeo e demais recursos da versão estática.
- `agendamento-config.js`: configuração pública da URL do Google Apps Script. Deve conter somente o endereço `/exec`, nunca credenciais.
- `agendamento-apps-script.gs`: código do banco de agendamentos na Planilha Google.
- `src/`: aplicação React/TanStack Start mantida como fonte paralela. A publicação atual do GitHub Pages utiliza `index.html`; não publique o bundle React sem concluir e testar sua integração de agenda.
- `static-inline.js`: arquivo legado de referência. A implementação em uso está incorporada ao `index.html`.

## O que foi corrigido nesta revisão

- As cinco legendas do acervo estão organizadas na sequência solicitada: boas-vindas, acervo, materiais científicos, maquetes com meteoritos e astrolábios, telescópios e lunetas com jornais ao fundo.
- A descrição inferior do acervo foi ampliada para explicar o uso educativo dos objetos, a mediação e os cuidados com instrumentos.
- O vídeo de apresentação está configurado para 1 minuto.
- A escolha de turno foi incorporada ao calendário; não há mais um campo separado de horário de preferência. O visitante escolhe manhã ou tarde depois de selecionar a data.
- A agenda central bloqueia a combinação data + turno para todos os visitantes. Pedidos `pendente` e `confirmado` mantêm o bloqueio; `recusado` e `cancelado` liberam o turno.
- O servidor repete as validações de antecedência mínima de sete dias, datas sem expediente, período especial, campos obrigatórios e limite de 40 estudantes para visitas escolares.
- A disponibilidade pública retorna somente datas e turnos ocupados; não expõe nomes, telefones ou e-mails da planilha. O calendário atualiza a consulta ao retornar à aba e periodicamente enquanto ela está aberta.
- O limite de até 40 estudantes por turno aparece e é validado exclusivamente na modalidade “Visita ao Museu de Ciências (escola ou grupo)”. Ações itinerantes, visitas individuais e outras propostas não recebem esse limite.
- O rodapé contém copyright e a página Fontes e registros declara o uso de ferramentas de IA como apoio editorial e técnico.
- O envio antigo por serviço externo foi retirado da versão estática; o formulário usa somente a agenda central.

## Formulário Google incorporado e limite condicional

- O visitante escolhe a data e o turno no calendário do site; só esses dois campos são preenchidos no Google Forms depois da escolha explícita. Os dados pessoais começam vazios a cada novo acesso e não são guardados em `localStorage`/`sessionStorage` pelo site. O navegador ainda pode oferecer seus próprios dados de preenchimento automático.
- O Google Forms foi estruturado com ramificação por modalidade. A seção “Visita ao Museu de Ciências — escola ou grupo” exibe e valida de 1 a 40 estudantes por turno. As outras modalidades seguem para uma seção de quantidade sem esse limite.
- Execute `criarFormularioMuseu()` uma vez após substituir o script. Como a estrutura anterior não tinha a ramificação, a função cria uma nova versão do Forms, vincula-a à mesma planilha, atualiza o ID guardado nas propriedades do projeto e fecha o formulário antigo para novas respostas. A aba de respostas antigas não é apagada; o Google pode criar uma nova aba de respostas para a nova versão.
- A resposta bruta do Forms é salva na planilha. O gatilho valida data e turno; somente solicitações válidas entram em `Pedidos`, e respostas concorrentes/ inválidas são encaminhadas para `Conflitos`.

## Etapa ainda necessária para ativar o banco de dados

**URL do Apps Script recebida e configurada neste pacote.** O endereço fornecido foi inserido em `agendamento-config.js` e `public/agendamento-config.js`. Isso configura o site para consultar a API, mas não comprova, por si só, que a implantação publicada responde corretamente nem que contém a versão atualizada do código. A validação final deve ser feita no navegador após publicar o site.

1. Abra a Planilha Google do projeto e, em **Compartilhar → Acesso geral**, deixe como **Restrito**. Adicione apenas os responsáveis que precisam administrar os pedidos. Não publique a planilha.
2. Na planilha, abra **Extensões → Apps Script**. Cole todo o conteúdo de `agendamento-apps-script.gs` no editor e salve.
3. Selecione a função `configurar` e execute uma vez. Autorize o acesso à planilha e ao envio de e-mails. A função cria/verifica a aba `Pedidos` e configura a lista de status.
4. Em **Implantar → Nova implantação → App da Web**, escolha **Executar como: Eu** e **Quem pode acessar: Qualquer pessoa**. Isso publica somente a API; não torna a planilha pública. A disponibilidade compartilhada usa o serviço Web App.
5. Copie o endereço que termina em `/exec`.
6. O endereço `/exec` informado pelo responsável já está preenchido nos dois arquivos de configuração deste pacote. Não inclua senhas, tokens privados ou dados de visitantes nesses arquivos.
7. **Confirme a versão implantada do Apps Script.** O Web App deve ter sido implantado depois de substituir o código pelo conteúdo atualizado de `agendamento-apps-script.gs`. Se o código foi alterado depois da implantação, acesse **Implantar → Gerenciar implantações → Editar → Nova versão → Implantar** (ou faça uma nova implantação) para que o endereço `/exec` execute a versão corrigida.
8. Publique novamente o site e teste com dois navegadores diferentes: envie um pedido de teste, confirme que o mesmo dia/turno fica indisponível no outro navegador e altere o status para `recusado` ou `cancelado` na planilha para confirmar que o turno volta a aparecer.

O script registra cada solicitação como `pendente` e bloqueia imediatamente o turno escolhido. A confirmação da visita continua dependendo do retorno da equipe. Os e-mails de aviso são enviados pela conta que implantar o Apps Script, para a equipe e para o endereço informado pelo visitante.

Se a conta institucional não permitir publicar o Web App para “Qualquer pessoa”, será necessário solicitar essa liberação ao administrador ou utilizar outra conta institucional autorizada. Não compartilhe senhas para configurar a integração.

## Política de segurança e validações

- A planilha deve permanecer restrita aos responsáveis; o público consulta apenas a lista de turnos ocupados.
- Não coloque informações pessoais na URL pública nem em arquivos JavaScript do site.
- A API confere a disponibilidade novamente sob bloqueio de concorrência antes de gravar o pedido, reduzindo o risco de duas pessoas reservarem o mesmo turno ao mesmo tempo.
- Mudanças de status para `recusado` ou `cancelado` liberam a combinação data + turno; `pendente` e `confirmado` continuam ocupando-a.
- O envio do formulário fica desabilitado até que a URL `/exec` seja configurada e a consulta da agenda central responda com sucesso. Isso evita aceitar pedidos sem verificar disponibilidade.
- O uso da planilha para dados pessoais deve ser validado com as instâncias responsáveis pela proteção de dados da UFRPE, inclusive quanto a finalidade, acesso, retenção e atendimento aos titulares.

## Desenvolvimento React (fonte paralela)

Requisitos: Node.js compatível com Vite 8 e acesso ao registro NPM.

```sh
npm install
npm run dev
npm run build
npm test
```

A pasta `src/` é uma fonte paralela e não é a versão servida pelo GitHub Pages atualmente. Não altere o destino da publicação para o React antes de configurar e testar a mesma API de agendamento nessa aplicação.

## Publicação no GitHub Pages

O GitHub Pages hospeda arquivos estáticos e não executa código de servidor. Publique `index.html`, `agendamento-config.js`, `agendamento-apps-script.gs`, `assets/` e os demais recursos no mesmo diretório/branch configurado no Pages. Após qualquer alteração em `agendamento-config.js`, publique novamente e repita os testes em mais de um navegador.

Este pacote contém a URL `/exec` fornecida pelo responsável do projeto, mas precisa ser enviado ao repositório e publicado no GitHub Pages. A resposta em tempo real do Web App não pôde ser verificada neste ambiente; portanto, a disponibilidade da API e a versão efetivamente implantada devem ser confirmadas no navegador. A publicação do GitHub Pages e a autorização da conta Google são ações da equipe responsável.


## URL atual da agenda e formulário

- Web App `/exec`: `https://script.google.com/macros/s/AKfycbzUSPfxZcKZPkC5NcH1Z7RYUW0he3ti4MqBaJ1kWYYHAtU74eKBts0CxNyRwF1aK59oSQ/exec`
- Formulário público: `https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform`
- Pré-preenchimento de data e turno: `entry.1186414607` e `entry.56791623`.

A equipe informou que `criarFormularioMuseu()` foi executada com sucesso e retornou esses identificadores. A confirmação da operação do endpoint e dos envios reais ainda depende de teste no navegador e de uma resposta de teste na planilha.

## Agendamento com Google Forms incorporado

O calendário do site consulta a API central e preenche data/turno no formulário Google incorporado. Para ativar, siga `STATUS-INTEGRACAO-AGENDA.md`, substituindo o código Apps Script pelo arquivo `agendamento-apps-script-forms.gs`, executando `configurar()` e depois `criarFormularioMuseu()`. A disponibilidade só deve ser considerada operacional após testes reais em dois navegadores.


## Ajuste de carregamento do Google Forms

A versão estática agora usa `loading="eager"` no iframe e o exibe antes de iniciar a navegação ao endereço incorporado. Isso evita que o navegador adie indefinidamente o carregamento de um iframe que permanecia oculto. A configuração pública contém uma referência de fallback para o Forms e os identificadores de pré-preenchimento de data/turno. Se a consulta de disponibilidade falhar, a pessoa ainda pode abrir o formulário; o site informa que a disponibilidade precisa ser validada pela equipe.


## Formulário incorporado e documento de ciência
- Link público/alternativo do Google Forms: https://forms.gle/67r5DQmxY6PXH6bs6
- O site incorpora o endereço canônico de visualização do formulário para permitir o pré-preenchimento da data e do turno selecionados no calendário. O link curto é disponibilizado como alternativa.
- O documento `docs/termo-seguranca.pdf` está disponível antes do formulário para leitura e download. O próprio PDF identifica-se como documento informativo em minuta para validação institucional; essa condição é informada ao visitante.
- O formulário é exibido dentro da página. Se o carregamento demorar, o iframe permanece visível e o link alternativo continua disponível.

## Atualização do formulário Google Forms incorporado

A captura anterior do formulário mostrava a implementação React antiga, que ainda usava campos HTML próprios e bloqueava os turnos quando a consulta da API falhava. A versão atual corrige `src/routes/index.tsx`: agora o Google Forms público é incorporado na seção de visitação, com pré-preenchimento de data e turno, indicador de carregamento e link de contingência. O PDF do Termo de Visitação permanece acessível junto ao formulário. Consulte `CORRECAO-REAL-FORMULARIO-GOOGLE-FORMS.md` antes de publicar. Se a hospedagem usar o build React/TanStack, é necessário gerar e publicar novamente esse build; substituir somente `index.html` não atualiza a rota React.
