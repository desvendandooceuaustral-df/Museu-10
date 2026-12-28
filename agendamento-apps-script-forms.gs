/**
 * Backend de agendamento do Museu Desvendando o Céu Austral.
 * Implantação: Google Apps Script como App da Web, executar como proprietário,
 * acesso para qualquer pessoa. O acesso à planilha permanece restrito.
 *
 * A disponibilidade é controlada por DATA + TURNO (Manhã/Tarde).
 * Pedidos pendentes e confirmados bloqueiam o turno; recusados/cancelados liberam.
 */
const PLANILHA_ID = '1NatY1xjp0eBMvRaPtU1K8ZvCo72JHmOeqWl2rp_Yf14';
const ABA = 'Pedidos';
const EMAIL_EQUIPE = 'desvendandooceuaustral.df@ufrpe.br';
const FUSO = 'America/Recife';
const CAMPOS = [
  'Modalidade de visita', 'Escola, instituição ou visitante', 'Município',
  'Responsável pelo contato', 'email', 'Telefone para contato',
  'Quantidade de participantes', 'Etapa ou faixa etária', 'Atividades de interesse',
  'Informações adicionais', 'Ciência do Termo de Visitação e Segurança',
  'Autorização para tratamento dos dados da solicitação', 'Autorização de uso de imagem'
];
const CABECALHO = ['Recebido em', 'Status', 'Data', 'Turno', 'Horário solicitado'].concat(CAMPOS);

function aba_() {
  const ss = SpreadsheetApp.openById(PLANILHA_ID);
  let s = ss.getSheetByName(ABA);
  if (!s) {
    s = ss.insertSheet(ABA);
    s.appendRow(CABECALHO);
    s.setFrozenRows(1);
    s.getRange(1, 1, 1, CABECALHO.length).setFontWeight('bold');
    s.autoResizeColumns(1, CABECALHO.length);
  } else if (s.getLastRow() === 0) {
    s.appendRow(CABECALHO);
    s.setFrozenRows(1);
  }
  const regra = SpreadsheetApp.newDataValidation()
    .requireValueInList(['pendente', 'confirmado', 'recusado', 'cancelado'], true)
    .setAllowInvalid(false).build();
  s.getRange('B2:B1000').setDataValidation(regra);
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonp_(callback, obj) {
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback || '')) return json_(obj);
  return ContentService.createTextOutput(callback + '(' + JSON.stringify(obj) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

// Retorna exclusivamente datas e turnos ocupados. Não expõe dados pessoais.
function ocupados_() {
  const s = aba_();
  if (s.getLastRow() < 2) return [];
  return s.getRange(2, 2, s.getLastRow() - 1, 3).getDisplayValues()
    .filter(l => l[1] && l[2] && !/^(recusado|cancelado)$/i.test(String(l[0]).trim()))
    .map(l => String(l[1]).trim() + '|' + String(l[2]).trim());
}

function formularioPublico_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('DCA_FORM_ID');
  if (!id) return null;
  try {
    const form = FormApp.openById(id);
    return {
      url: form.getPublishedUrl(),
      dateEntry: 'entry.' + props.getProperty('DCA_FORM_DATE_ENTRY'),
      turnEntry: 'entry.' + props.getProperty('DCA_FORM_TURN_ENTRY')
    };
  } catch (erro) {
    console.error('Não foi possível abrir o Google Forms configurado: ' + erro);
    return null;
  }
}

function doGet(e) {
  const callback = e && e.parameter ? e.parameter.callback : '';
  const result = {
    success: true,
    occupied: ocupados_(),
    updatedAt: new Date().toISOString(),
    googleForm: formularioPublico_()
  };
  // Mantém o nome usado pelo primeiro protótipo por compatibilidade.
  result.ocupados = result.occupied;
  return callback ? jsonp_(callback, result) : json_(result);
}

function limpar_(value) {
  const raw = Array.isArray(value) ? value.join(', ') : (value == null ? '' : String(value));
  const text = raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, 1500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function dataValida_(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const p = iso.split('-').map(Number);
  const d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
  return d.getUTCFullYear() === p[0] && d.getUTCMonth() === p[1] - 1 && d.getUTCDate() === p[2];
}

function pascoa_(year) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function feriadoSemExpediente_(iso) {
  const mmdd = iso.slice(5);
  const fixos = ['01-01', '03-06', '04-21', '05-01', '06-24', '07-16', '09-07', '10-12', '11-02', '11-15', '11-20', '12-08', '12-25'];
  if (fixos.indexOf(mmdd) >= 0) return true;
  const p = iso.split('-').map(Number);
  const sextaSanta = new Date(pascoa_(p[0]).getTime() - 2 * 86400000);
  return iso === Utilities.formatDate(sextaSanta, 'UTC', 'yyyy-MM-dd');
}

function validarDataTurno_(data, turno) {
  // Toda solicitação de visitação precisa reservar uma data e um turno;
  // pedidos sem data não podem contornar a agenda compartilhada.
  if (!data || !turno) return 'Selecione a data e o turno no calendário.';
  if (!dataValida_(data)) return 'A data informada é inválida.';
  if (turno !== 'Manhã' && turno !== 'Tarde') return 'Selecione manhã ou tarde no calendário.';
  const hoje = Utilities.formatDate(new Date(), FUSO, 'yyyy-MM-dd');
  const limite = new Date(Date.UTC.apply(null, hoje.split('-').map(Number).map((v, i) => i === 1 ? v - 1 : v)));
  limite.setUTCDate(limite.getUTCDate() + 7);
  const minimo = Utilities.formatDate(limite, 'UTC', 'yyyy-MM-dd');
  if (data < minimo) return 'A solicitação precisa ser feita com pelo menos sete dias corridos de antecedência.';
  if (feriadoSemExpediente_(data)) return 'A data escolhida corresponde a feriado sem expediente previsto. Selecione outro dia.';
  if (data >= '2027-01-06' && data <= '2027-01-29') {
    const p = data.split('-').map(Number);
    const diaSemana = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
    if (diaSemana !== 3 && diaSemana !== 5) return 'Durante as Férias no Museu, o atendimento ocorre às quartas e sextas-feiras.';
  }
  return '';
}

function normalizar_(d) {
  const out = Object.assign({}, d || {});
  out['Modalidade de visita'] = out['Modalidade de visita'] || out['Tipo de solicitação'] || '';
  out['Escola, instituição ou visitante'] = out['Escola, instituição ou visitante'] || out['Escola, instituição ou grupo'] || '';
  out['Data de preferência'] = out['Data de preferência'] || '';
  const turno = out['Turno solicitado'] || out['Horário de preferência'] || '';
  out['Turno solicitado'] = /^manh/i.test(String(turno)) ? 'Manhã' : (/^tard/i.test(String(turno)) ? 'Tarde' : '');
  out['Horário solicitado'] = out['Horário solicitado'] || out['Turno solicitado'];
  return out;
}

function respostaIframe_(result) {
  const safe = JSON.stringify(Object.assign({ type: 'dca-booking-result' }, result)).replace(/</g, '\\u003c');
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body><script>window.parent.postMessage(' + safe + ', "*");<\/script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  let requestId = '';
  let lock = null;
  try {
    const params = e && e.parameter ? e.parameter : {};
    requestId = String(params.requestId || '').slice(0, 100);
    let d = params.payload ? JSON.parse(params.payload) : (e && e.postData && e.postData.contents ? JSON.parse(e.postData.contents) : {});
    d = normalizar_(d);
    if (d._honey) return respostaIframe_({ requestId, success: true });
    const modalidade = String(d['Modalidade de visita'] || '');
    const data = String(d['Data de preferência'] || '').trim();
    const turno = String(d['Turno solicitado'] || '').trim();
    const obrigatorios = [
      ['Modalidade de visita', modalidade],
      ['Escola, instituição ou visitante', d['Escola, instituição ou visitante']],
      ['Município', d['Município']],
      ['Responsável pelo contato', d['Responsável pelo contato']],
      ['Telefone para contato', d['Telefone para contato']],
      ['E-mail', d.email],
      ['Data', data], ['Turno', turno],
      ['Ciência do Termo de Visitação e Segurança', d['Ciência do Termo de Visitação e Segurança']],
      ['Autorização para tratamento dos dados da solicitação', d['Autorização para tratamento dos dados da solicitação']]
    ];
    const faltantes = obrigatorios.filter(item => !String(item[1] || '').trim()).map(item => item[0]);
    if (faltantes.length) {
      return respostaIframe_({ requestId, success: false, message: 'Preencha os campos obrigatórios: ' + faltantes.join(', ') + '.' });
    }
    if (!/^\S+@\S+\.\S+$/.test(String(d.email || '').trim())) {
      return respostaIframe_({ requestId, success: false, message: 'Informe um e-mail válido para receber o retorno.' });
    }
    if (String(d['Telefone para contato']).replace(/\D/g, '').length < 8) {
      return respostaIframe_({ requestId, success: false, message: 'Informe um telefone válido para contato.' });
    }
    const erroData = validarDataTurno_(data, turno);
    if (erroData) return respostaIframe_({ requestId, success: false, message: erroData });

    const quantidadeBruta = String(d['Quantidade de participantes'] || '').trim();
    const quantidade = quantidadeBruta ? Number(quantidadeBruta) : 0;
    const visitaEscolar = modalidade === 'Visita ao Museu de Ciências (escola ou grupo)';
    if (quantidadeBruta && (!Number.isInteger(quantidade) || quantidade < 1)) {
      return respostaIframe_({ requestId, success: false, message: 'Informe uma quantidade inteira positiva de participantes.' });
    }
    if (visitaEscolar && (!Number.isFinite(quantidade) || quantidade < 1 || quantidade > 40)) {
      return respostaIframe_({ requestId, success: false, message: 'Para a modalidade Visita ao Museu de Ciências (escola ou grupo), o limite é de 40 estudantes por turno.' });
    }
    if (!d['Ciência do Termo de Visitação e Segurança'] || !d['Autorização para tratamento dos dados da solicitação']) {
      return respostaIframe_({ requestId, success: false, message: 'É necessário confirmar a leitura do Termo de Segurança e a autorização de tratamento dos dados.' });
    }

    lock = LockService.getScriptLock();
    lock.waitLock(20000);
    if (data && ocupados_().indexOf(data + '|' + turno) >= 0) {
      return respostaIframe_({ requestId, success: false, message: 'Este turno acabou de ser solicitado por outra pessoa. Atualize o calendário e escolha outra opção.' });
    }

    const s = aba_();
    const linha = [new Date(), 'pendente', data, turno, limpar_(d['Horário solicitado'])]
      .concat(CAMPOS.map(c => limpar_(d[c])));
    const n = s.getLastRow() + 1;
    s.getRange(n, 3, 1, linha.length - 2).setNumberFormat('@');
    s.getRange(n, 1, 1, linha.length).setValues([linha]);
    SpreadsheetApp.flush();
    lock.releaseLock();
    lock = null;

    avisar_(d, data, turno);
    return respostaIframe_({ requestId, success: true, status: 'pendente', message: 'Solicitação registrada como pendente. A equipe entrará em contato para confirmar a visita.' });
  } catch (erro) {
    console.error(erro);
    return respostaIframe_({ requestId, success: false, message: 'Não foi possível registrar o pedido. Atualize a página e tente novamente.' });
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function avisar_(d, data, turno) {
  const quando = data ? data.split('-').reverse().join('/') + ' · ' + turno : 'data a combinar';
  const corpo = CAMPOS.map(c => c + ': ' + (d[c] || '-')).join('\n') + '\n\nData e turno: ' + quando + '\nStatus inicial: pendente';
  try {
    MailApp.sendEmail(EMAIL_EQUIPE, 'Novo pedido de visita: ' + quando, corpo);
    MailApp.sendEmail(String(d.email), 'Recebemos seu pedido de visita ao Museu',
      'Recebemos sua solicitação (' + quando + ').\nO pedido está pendente e a visita somente estará confirmada após o retorno da equipe.');
  } catch (erro) {
    // O registro na planilha permanece válido mesmo quando o serviço de e-mail falha.
    console.error(erro);
  }
}



// -----------------------------------------------------------------------------
// GOOGLE FORMS INCORPORADO AO SITE
// Execute criarFormularioMuseu() uma única vez. A função cria o Forms,
// vincula as respostas à planilha atual e instala o gatilho de validação.
// O calendário do site preenche previamente data e turno no formulário.
// -----------------------------------------------------------------------------
function criarFormularioMuseu() {
  const props = PropertiesService.getScriptProperties();
  const ss = SpreadsheetApp.openById(PLANILHA_ID);
  ss.setSpreadsheetTimeZone(FUSO);
  aba_();
  conflitos_();

  const versaoFormulario = '2026-12-28-limite-condicional-v2';
  const existente = props.getProperty('DCA_FORM_ID');
  const versaoExistente = props.getProperty('DCA_FORM_SCHEMA_VERSION');
  let form;

  // Se o formulário antigo já foi criado, não o destrói: cria uma nova versão
  // com ramificações por modalidade, vinculada à MESMA planilha. Respostas
  // anteriores permanecem na aba de respostas antiga.
  if (existente && versaoExistente === versaoFormulario) {
    form = FormApp.openById(existente);
  } else {
    const formAntigo = existente ? FormApp.openById(existente) : null;
    form = FormApp.create('Solicitação de visitação — Museu Desvendando o Céu Austral', true);
    form.setDescription(
      'Preencha os dados para solicitar uma visita ao Museu Desvendando o Céu Austral. ' +
      'Os campos começam em branco a cada novo acesso. A data e o turno são preenchidos somente após a escolha no calendário do site. ' +
      'O envio da resposta não confirma a visita; a equipe analisará a disponibilidade e responderá pelo e-mail informado.'
    );
    form.setConfirmationMessage(
      'Sua resposta foi recebida. Ela ainda não confirma a visita. ' +
      'A equipe verificará a disponibilidade e enviará a confirmação ou orientações para o e-mail informado. ' +
      'Caso o turno tenha acabado de ser ocupado por outra solicitação, você receberá um aviso para escolher outra data.'
    );
    form.setCollectEmail(false);
    form.setAllowResponseEdits(false);
    form.setShowLinkToRespondAgain(false);

    form.addSectionHeaderItem()
      .setTitle('Data e turno selecionados no calendário do Museu')
      .setHelpText('A data e o turno são preenchidos somente depois que você os seleciona no calendário do site. Confira as informações.');
    const dataItem = form.addDateItem()
      .setTitle('Data da visita selecionada')
      .setHelpText('Selecionada no calendário do Museu.')
      .setIncludesYear(true)
      .setRequired(true);
    const turnoItem = form.addListItem()
      .setTitle('Turno solicitado')
      .setHelpText('Selecionado no calendário do Museu. O horário exato será combinado com a equipe.')
      .setChoiceValues(['Manhã', 'Tarde'])
      .setRequired(true);

    const modalidadeItem = form.addMultipleChoiceItem()
      .setTitle('Qual visita deseja solicitar?')
      .setRequired(true);

    // As duas modalidades seguem para uma seção exclusiva de quantidade.
    // Somente a seção escolar apresenta o limite de 40 estudantes.
    const secaoEscolar = form.addPageBreakItem()
      .setTitle('Visita ao Museu de Ciências — escola ou grupo')
      .setHelpText('Para esta modalidade presencial, o limite é de até 40 estudantes por turno.');
    const quantidadeEscolar = form.addTextItem()
      .setTitle('Quantidade de estudantes (visita escolar ou grupo)')
      .setHelpText('Informe um número inteiro de 1 a 40 estudantes.')
      .setRequired(true)
      .setValidation(FormApp.createTextValidation()
        .requireTextMatchesPattern('^(?:[1-9]|[1-3][0-9]|40)$')
        .setHelpText('Informe um número inteiro entre 1 e 40.')
        .build());

    const secaoOutras = form.addPageBreakItem()
      .setTitle('Quantidade de participantes — outras modalidades')
      .setHelpText('Esta etapa se destina a ações itinerantes, visitas individuais, familiares, público espontâneo e outras propostas.');
    const quantidadeOutras = form.addTextItem()
      .setTitle('Quantidade aproximada de participantes (outras modalidades)')
      .setHelpText('Informe uma quantidade aproximada, se aplicável. Não há aqui o limite específico da visita escolar ao Museu.')
      .setRequired(false);

    const secaoDados = form.addPageBreakItem()
      .setTitle('Identificação e planejamento da visita');
    secaoOutras.setGoToPage(secaoDados);

    modalidadeItem.setChoices([
      modalidadeItem.createChoice('Visita ao Museu de Ciências (escola ou grupo)', secaoEscolar),
      modalidadeItem.createChoice('Solicitar ação itinerante do Desvendando na minha escola/comunidade', secaoOutras),
      modalidadeItem.createChoice('Visita individual, familiar ou público espontâneo', secaoOutras),
      modalidadeItem.createChoice('Outra solicitação / gostaria de tirar dúvidas', secaoOutras)
    ]);

    form.addTextItem().setTitle('Nome da escola/instituição ou do visitante').setRequired(true);
    form.addTextItem().setTitle('Município / cidade').setRequired(true);
    form.addTextItem().setTitle('Nome do(a) responsável pelo contato').setRequired(true);
    form.addTextItem().setTitle('E-mail para receber o retorno e a confirmação').setRequired(true);
    form.addTextItem().setTitle('Telefone / WhatsApp').setRequired(true);
    form.addListItem()
      .setTitle('Etapa de ensino / faixa etária (se aplicável)')
      .setChoiceValues([
        'Educação Infantil', 'Ensino Fundamental — anos iniciais',
        'Ensino Fundamental — anos finais', 'Ensino Médio',
        'Educação de Jovens e Adultos', 'Grupo misto / outro', 'Não se aplica'
      ]);
    form.addCheckboxItem()
      .setTitle('Quais atividades despertam seu interesse?')
      .setChoiceValues([
        'Observação astronômica', 'Oficina de foguetes',
        'Palestras temáticas', 'Mediação no Museu', 'Outra / a combinar'
      ]);
    form.addParagraphTextItem()
      .setTitle('Informações adicionais')
      .setHelpText('Informe necessidades de acessibilidade, faixa etária, estrutura disponível, dúvidas ou outras informações importantes para o planejamento.');

    form.addSectionHeaderItem().setTitle('Leitura do termo e autorizações');
    form.addCheckboxItem()
      .setTitle('Ciência do Termo de Visitação e Segurança')
      .setHelpText('Consulte o Termo de Segurança disponibilizado no site do Museu antes de enviar a solicitação.')
      .setChoiceValues(['Li e estou ciente das orientações do Termo de Visitação e Segurança e comprometo-me a comunicá-las ao grupo e a colaborar com a equipe.'])
      .setRequired(true);
    form.addCheckboxItem()
      .setTitle('Autorização para tratamento dos dados da solicitação')
      .setHelpText('As informações serão utilizadas para análise da solicitação e contato sobre a visita, conforme as orientações do termo e a política de privacidade da UFRPE.')
      .setChoiceValues(['Autorizo o uso dessas informações para análise da solicitação e contato sobre a visita.'])
      .setRequired(true);
    form.addCheckboxItem()
      .setTitle('Autorização de uso de imagem')
      .setHelpText('Opcional. A não autorização não impede a visita. Para menores, a autorização deve ser dada pelo respectivo responsável legal.')
      .setChoiceValues(['Autorizo a captação e utilização da minha imagem para materiais didáticos, registros, prestação de contas institucional e divulgação científica do Museu.']);

    form.setDestination(FormApp.DestinationType.SPREADSHEET, PLANILHA_ID);
    form.setPublished(true);
    props.setProperty('DCA_FORM_ID', form.getId());
    props.setProperty('DCA_FORM_DATE_ENTRY', String(dataItem.getId()));
    props.setProperty('DCA_FORM_TURN_ENTRY', String(turnoItem.getId()));
    props.setProperty('DCA_FORM_SCHEMA_VERSION', versaoFormulario);
    props.setProperty('DCA_FORM_PREVIOUS_ID', existente || '');

    // Fecha o formulário anterior somente depois de o novo estar criado e
    // associado à planilha. A aba antiga de respostas é preservada.
    if (formAntigo) {
      try { formAntigo.setAcceptingResponses(false); } catch (erroFechamento) {
        console.warn('Não foi possível fechar automaticamente o formulário anterior: ' + erroFechamento);
      }
    }
  }

  garantirGatilhoFormulario_(form);
  gravarInformacoesFormulario_(ss, form);
  const config = formularioPublico_();
  console.log('Google Forms criado/conferido. URL pública: ' + form.getPublishedUrl());
  console.log('URL de edição: ' + form.getEditUrl());
  console.log('Configuração pública: ' + JSON.stringify(config));
  return { success: true, message: 'Google Forms criado e vinculado à planilha existente.', publicUrl: form.getPublishedUrl(), editUrl: form.getEditUrl(), embedConfig: config };
}

function garantirGatilhoFormulario_(form) {
  const handler = 'aoEnviarFormularioMuseu_';
  const existe = ScriptApp.getProjectTriggers().some(t =>
    t.getHandlerFunction() === handler && t.getTriggerSourceId && t.getTriggerSourceId() === form.getId()
  );
  if (!existe) {
    ScriptApp.newTrigger(handler).forForm(form).onFormSubmit().create();
  }
}

function gravarInformacoesFormulario_(ss, form) {
  const nome = 'Configuração do Forms';
  let sh = ss.getSheetByName(nome);
  if (!sh) sh = ss.insertSheet(nome);
  sh.clear();
  sh.getRange(1, 1, 4, 2).setValues([
    ['Item', 'Informação'],
    ['Formulário público', form.getPublishedUrl()],
    ['Edição administrativa', form.getEditUrl()],
    ['Vinculado à planilha', PLANILHA_ID]
  ]);
  sh.setFrozenRows(1);
  sh.getRange(1, 1, 1, 2).setFontWeight('bold');
  sh.autoResizeColumns(1, 2);
}

function conflitos_() {
  const ss = SpreadsheetApp.openById(PLANILHA_ID);
  let sh = ss.getSheetByName('Conflitos');
  const cab = ['Recebido em', 'Data solicitada', 'Turno', 'E-mail', 'Instituição/visitante', 'Motivo'];
  if (!sh) sh = ss.insertSheet('Conflitos');
  if (sh.getLastRow() === 0) {
    sh.appendRow(cab);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, cab.length).setFontWeight('bold');
  }
  return sh;
}

function dataFormularioISO_(value) {
  if (value instanceof Date && !isNaN(value.getTime())) {
    return Utilities.formatDate(value, FUSO, 'yyyy-MM-dd');
  }
  const raw = String(value == null ? '' : value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const br = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (br) return br[3] + '-' + String(br[2]).padStart(2, '0') + '-' + String(br[1]).padStart(2, '0');
  return '';
}

function aoEnviarFormularioMuseu_(e) {
  let lock = null;
  let d = {};
  let data = '';
  let turno = '';
  try {
    if (!e || !e.response) throw new Error('Evento do Google Forms sem resposta.');
    const respostas = {};
    e.response.getItemResponses().forEach(ir => {
      respostas[ir.getItem().getTitle()] = ir.getResponse();
    });
    const valor = titulo => respostas[titulo] == null ? '' : respostas[titulo];
    data = dataFormularioISO_(valor('Data da visita selecionada'));
    turno = String(valor('Turno solicitado') || '').trim();
    const imagem = valor('Autorização de uso de imagem');
    d = {
      'Modalidade de visita': String(valor('Qual visita deseja solicitar?') || ''),
      'Escola, instituição ou visitante': String(valor('Nome da escola/instituição ou do visitante') || ''),
      'Município': String(valor('Município / cidade') || ''),
      'Responsável pelo contato': String(valor('Nome do(a) responsável pelo contato') || ''),
      email: String(valor('E-mail para receber o retorno e a confirmação') || '').trim(),
      'Telefone para contato': String(valor('Telefone / WhatsApp') || ''),
      'Quantidade de participantes': '',
      'Etapa ou faixa etária': String(valor('Etapa de ensino / faixa etária (se aplicável)') || ''),
      'Atividades de interesse': Array.isArray(valor('Quais atividades despertam seu interesse?')) ? valor('Quais atividades despertam seu interesse?').join(', ') : String(valor('Quais atividades despertam seu interesse?') || ''),
      'Informações adicionais': String(valor('Informações adicionais') || ''),
      'Ciência do Termo de Visitação e Segurança': Array.isArray(valor('Ciência do Termo de Visitação e Segurança')) ? valor('Ciência do Termo de Visitação e Segurança').join('; ') : String(valor('Ciência do Termo de Visitação e Segurança') || ''),
      'Autorização para tratamento dos dados da solicitação': Array.isArray(valor('Autorização para tratamento dos dados da solicitação')) ? valor('Autorização para tratamento dos dados da solicitação').join('; ') : String(valor('Autorização para tratamento dos dados da solicitação') || ''),
      'Autorização de uso de imagem': (Array.isArray(imagem) ? imagem.length > 0 : !!imagem) ? 'Autorizada' : 'Não autorizada'
    };

    const escolar = d['Modalidade de visita'] === 'Visita ao Museu de Ciências (escola ou grupo)';
    d['Quantidade de participantes'] = String(escolar
      ? (valor('Quantidade de estudantes (visita escolar ou grupo)') || '')
      : (valor('Quantidade aproximada de participantes (outras modalidades)') || ''));

    const required = [d['Modalidade de visita'], d['Escola, instituição ou visitante'], d['Município'], d['Responsável pelo contato'], d.email, d['Telefone para contato'], d['Ciência do Termo de Visitação e Segurança'], d['Autorização para tratamento dos dados da solicitação']];
    if (required.some(v => !String(v || '').trim())) throw new Error('Há campos obrigatórios não preenchidos.');
    if (!/^\S+@\S+\.\S+$/.test(d.email)) throw new Error('O e-mail informado não é válido.');
    if (String(d['Telefone para contato']).replace(/\D/g, '').length < 8) throw new Error('O telefone informado não é válido.');
    const erroData = validarDataTurno_(data, turno);
    if (erroData) throw new Error(erroData);

    const quantidadeBruta = String(d['Quantidade de participantes'] || '').trim();
    const quantidade = quantidadeBruta ? Number(quantidadeBruta) : 0;
    if (quantidadeBruta && (!Number.isInteger(quantidade) || quantidade < 1)) {
      throw new Error('Informe uma quantidade inteira positiva de participantes.');
    }
    if (escolar && (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 40)) {
      throw new Error('Para a modalidade Visita ao Museu de Ciências (escola ou grupo), o limite é de 40 estudantes por turno. Informe uma quantidade entre 1 e 40.');
    }

    lock = LockService.getScriptLock();
    lock.waitLock(20000);
    if (ocupados_().indexOf(data + '|' + turno) >= 0) {
      const motivo = 'Conflito: este turno já havia sido solicitado por outra pessoa. Este pedido não foi registrado como reserva.';
      conflitos_().appendRow([new Date(), data, turno, limpar_(d.email), limpar_(d['Escola, instituição ou visitante']), motivo]);
      SpreadsheetApp.flush();
      lock.releaseLock();
      lock = null;
      avisarConflitoFormulario_(d, data, turno, motivo);
      return;
    }

    const sh = aba_();
    const linha = [new Date(), 'pendente', data, turno, turno].concat(CAMPOS.map(c => limpar_(d[c])));
    const n = sh.getLastRow() + 1;
    sh.getRange(n, 3, 1, linha.length - 2).setNumberFormat('@');
    sh.getRange(n, 1, 1, linha.length).setValues([linha]);
    SpreadsheetApp.flush();
    lock.releaseLock();
    lock = null;
    avisar_(d, data, turno);
  } catch (erro) {
    console.error('Falha ao processar resposta do Forms: ' + erro);
    try {
      conflitos_().appendRow([new Date(), data, turno, limpar_(d.email || ''), limpar_(d['Escola, instituição ou visitante'] || ''), 'Validação não concluída: ' + String(erro.message || erro)]);
      if (d.email) MailApp.sendEmail(d.email, 'Sua solicitação de visita ao Museu precisa de correção',
        'Não foi possível aceitar a solicitação para ' + (data || 'data informada') + ' — ' + (turno || 'turno informado') + '.\nMotivo: ' + String(erro.message || erro) + '\nAcesse novamente o site do Museu e envie uma nova solicitação.');
    } catch (mailErro) {
      console.error('Falha ao registrar/avisar erro de formulário: ' + mailErro);
    }
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock();
  }
}

function avisarConflitoFormulario_(d, data, turno, motivo) {
  const quando = data.split('-').reverse().join('/') + ' · ' + turno;
  const corpo = 'Recebemos sua resposta, mas o turno solicitado já havia sido reservado por outra solicitação.\n\n' +
    'Data e turno: ' + quando + '\nMotivo: ' + motivo + '\n\nAcesse novamente o calendário do Museu e escolha outra disponibilidade. ' +
    'O envio do Google Forms, por si só, não confirma uma visita.';
  try {
    MailApp.sendEmail(d.email, 'Turno indisponível — Museu Desvendando o Céu Austral', corpo);
    MailApp.sendEmail(EMAIL_EQUIPE, 'Conflito de horário no formulário do Museu: ' + quando,
      'Uma resposta duplicada foi recebida e não entrou na aba Pedidos.\nInstituição/visitante: ' + d['Escola, instituição ou visitante'] + '\nE-mail: ' + d.email + '\n' + motivo);
  } catch (erro) {
    console.error('Falha ao enviar aviso de conflito: ' + erro);
  }
}

// Execute uma vez no editor para criar/verificar a aba e autorizar os serviços.
function configurar() {
  aba_();
  MailApp.getRemainingDailyQuota();
}
