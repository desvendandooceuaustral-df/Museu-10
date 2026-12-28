# Correção do formulário no site do Museu

## O que estava errado

A captura enviada correspondia à implementação React (`src/routes/index.tsx`), que ainda mantinha o formulário HTML antigo e bloqueava os turnos quando a consulta da agenda falhava. A versão estática (`index.html`) já tinha um `iframe` do Google Forms, mas isso não corrigia a tela React que estava sendo exibida.

## O que foi alterado

- A seção de solicitação na versão React agora incorpora o Google Forms real, dentro da própria página.
- A URL usa o formulário público criado no Google Apps Script.
- Depois que o visitante escolhe data e turno no calendário, esses dois campos são pré-preenchidos pelos identificadores `entry.1186414607` e `entry.56791623`.
- A área do formulário fica visível na página; há um indicador de carregamento e um link para abrir o mesmo formulário em outra guia.
- O PDF `docs/termo-seguranca.pdf` aparece junto ao formulário com opções de leitura e download.
- A seleção de manhã/tarde não fica bloqueada somente porque a consulta de disponibilidade falhou. Nesse caso, o site avisa que a equipe precisará validar a data antes de confirmar a visita.
- Quando a consulta da API funciona, os turnos que ela informa como ocupados continuam desativados.
- O projeto mantém a configuração do mesmo Web App e da mesma planilha.

## Endereços configurados

- Web App: `https://script.google.com/macros/s/AKfycbzUSPfxZcKZPkC5NcH1Z7RYUW0he3ti4MqBaJ1kWYYHAtU74eKBts0CxNyRwF1aK59oSQ/exec`
- Formulário público: `https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform`
- Campo data: `entry.1186414607`
- Campo turno: `entry.56791623`
- PDF do termo: `/docs/termo-seguranca.pdf`

## Publicação

Este pacote atualiza tanto a versão estática (`index.html`) quanto a implementação React (`src/routes/index.tsx`). Publique o projeto usando o mesmo fluxo de hospedagem que atualmente gera o site que os visitantes acessam. Se a hospedagem usa o build React/TanStack, é necessário gerar e publicar novamente o build; enviar apenas `index.html` não atualiza a rota React.

Não crie outra planilha nem outro formulário. Não execute `criarFormularioMuseu()` novamente.

## Teste após publicar

1. Abra o site em janela anônima e faça uma atualização forçada (`Ctrl+F5`).
2. Entre em Visitação.
3. Abra o calendário e escolha uma data válida (com pelo menos sete dias de antecedência).
4. Escolha manhã ou tarde.
5. Confirme que o quadro do Google Forms aparece abaixo do calendário, dentro da página, com data e turno preenchidos.
6. Se o carregamento do quadro demorar, use o link `Abrir em nova guia`.
7. Envie uma resposta de teste e confirme que ela aparece na aba de respostas do Google Forms, vinculada à planilha existente.
8. Confirme que o gatilho `aoEnviarFormularioMuseu_` continua ativo e que solicitações válidas são encaminhadas para `Pedidos`.

## Limite de confirmação

O evento `onLoad` do `iframe` confirma que o quadro foi carregado, mas o site não consegue ler o conteúdo interno do Google Forms por segurança do navegador. A confirmação do envio será exibida pelo próprio Google Forms. A equipe deve conferir a resposta na planilha e retornar ao solicitante para confirmar a visita.
