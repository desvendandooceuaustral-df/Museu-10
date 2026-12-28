# Atualização do Google Forms e correção do calendário

## URL pública confirmada pelo responsável

https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform?usp=dialog

## Pré-preenchimento

- Data: `entry.1186414607`
- Turno: `entry.56791623`

O site remove `usp=dialog` ao montar a URL incorporada e acrescenta `embedded=true`, além dos campos de data e turno. O link público completo permanece como alternativa para abrir o Forms em nova guia.

## Correção de disponibilidade

A consulta da agenda agora valida a estrutura JSONP antes de aceitar a lista de turnos ocupados. Se a API falhar ou devolver conteúdo inesperado, a lista local é limpa e os turnos não ficam todos desativados por erro de comunicação. O visitante pode preencher o Forms, mas o texto informa que a equipe deverá validar a disponibilidade antes de confirmar.

## Documento anexado ao site

O Termo de Visitação, Segurança, Tratamento de Dados e Uso de Imagem permanece disponível em `docs/termo-seguranca.pdf` com ações para leitura e download. O documento identifica-se como minuta para validação institucional; essa ressalva foi preservada.

## Publicação

Substitua o conteúdo da pasta publicada no GitHub Pages pelo conteúdo desta versão, mantendo a estrutura de diretórios. Não é necessário criar outro formulário ou outra planilha.
