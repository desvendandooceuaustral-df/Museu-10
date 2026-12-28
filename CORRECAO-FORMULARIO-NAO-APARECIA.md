# Correção: horários indisponíveis e Google Forms não aparece

Esta atualização corrige dois bloqueios na versão estática `index.html`: 

1. O iframe do Google Forms estava marcado como `loading=lazy` e era mantido oculto até disparar o `onload`. Isso pode criar um ciclo de espera. Agora o iframe usa `loading=eager` e fica visível antes de receber a URL.
2. A escolha do turno estava totalmente bloqueada quando a API de disponibilidade falhava. Agora a URL do formulário e os IDs de data/turno são disponibilizados como fallback público. Se a API estiver fora do ar, o visitante pode preencher o Forms; a interface informa que a disponibilidade precisa ser validada pela equipe.

## Configuração inserida

- Web App: `https://script.google.com/macros/s/AKfycbzUSPfxZcKZPkC5NcH1Z7RYUW0he3ti4MqBaJ1kWYYHAtU74eKBts0CxNyRwF1aK59oSQ/exec`
- Google Forms público: `https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform`
- Campo data: `entry.1186414607`
- Campo turno: `entry.56791623`

## Publicação

Atualize o repositório com o conteúdo da pasta `Museu-main`, preservando a origem de publicação do GitHub Pages. Não é necessário substituir o código do Apps Script apenas para esta correção de iframe, mas a função `aoEnviarFormularioMuseu_` e o gatilho do Forms devem continuar instalados para validar as respostas.

## Teste

1. Abra o site em janela anônima e atualize com Ctrl+F5.
2. Selecione uma data elegível.
3. Selecione manhã ou tarde.
4. O Google Forms deverá aparecer dentro da página.
5. Se a API estiver sem resposta, a mensagem de contingência deve aparecer, mas os botões de turno permanecem disponíveis para permitir o envio do pedido sujeito à validação.
6. Confirme que a resposta chega à aba automática do Forms e que o gatilho classifica a solicitação em `Pedidos` ou `Conflitos`.
