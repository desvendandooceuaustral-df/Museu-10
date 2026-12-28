import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  Telescope, Sun, Moon, Rocket, BookOpen, Drama, Users, Presentation, Sparkles,
  Phone, Mail, Instagram, MessageCircle, X, GraduationCap, Building2,
  School, Landmark, Menu, MapPin, CalendarDays, ExternalLink, Microscope,
  Camera, Compass, Globe, FlaskConical, ArrowUpRight, BookMarked, Handshake, ChevronDown,
} from "lucide-react";
import dca01 from "@/assets/drive/dca-01.webp";
import dca02 from "@/assets/drive/dca-02.webp";
import dca03 from "@/assets/drive/dca-03.webp";
import dca04 from "@/assets/drive/dca-04.webp";
import dca05 from "@/assets/drive/dca-05.webp";
import dca06 from "@/assets/drive/dca-06.webp";
import dca07 from "@/assets/drive/dca-07.webp";
import dca08 from "@/assets/drive/dca-08.webp";
import dca09 from "@/assets/drive/dca-09.webp";
import dca10 from "@/assets/drive/dca-10.webp";
import dca11 from "@/assets/drive/dca-11.webp";
import dca12 from "@/assets/drive/dca-12.webp";
import dca13 from "@/assets/drive/dca-13.webp";
import dca14 from "@/assets/drive/dca-14.webp";
import dca15 from "@/assets/drive/dca-15.webp";
import dca16 from "@/assets/drive/dca-16.webp";
import dca17 from "@/assets/drive/dca-17.webp";
import dca18 from "@/assets/drive/dca-18.webp";
import dca19 from "@/assets/drive/dca-19.webp";
import dca20 from "@/assets/drive/dca-20.webp";
import dca21 from "@/assets/drive/dca-21.webp";
import dca22 from "@/assets/drive/dca-22.webp";
import dca23 from "@/assets/drive/dca-23.webp";
import dca24 from "@/assets/drive/dca-24.webp";
import dca25 from "@/assets/drive/dca-25.webp";
import dca26 from "@/assets/drive/dca-26.webp";
import dca27 from "@/assets/drive/dca-27.webp";
import dca28 from "@/assets/drive/dca-28.webp";
import dca29 from "@/assets/drive/dca-29.webp";
import dca30 from "@/assets/drive/dca-30.webp";
import dca31 from "@/assets/drive/dca-31.webp";
import dca32 from "@/assets/drive/dca-32.webp";
import dca33 from "@/assets/drive/dca-33.webp";
import dca34 from "@/assets/drive/dca-34.webp";
import dca35 from "@/assets/drive/dca-35.webp";
import oasiTeam from "@/assets/oasi-equipe.webp";
import meteoritoSerraMage from "@/assets/meteorito-serra-mage.webp";
import observatorioNacionalLogo from "../../assets/observatorio-nacional-logo.webp";
import ufrpeBrasao from "../../assets/ufrpe-brasao.webp";
import { recifeDateOnly } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Desvendando o Céu Austral | Museu de Ciências da UFRPE" },
      { name: "description", content: "Conheça o Museu de Ciências Desvendando o Céu Austral, da UFRPE: astronomia para todos, oficinas, observações, foguetes educativos, parcerias com o OASI e ações de popularização da ciência." },
      { property: "og:title", content: "Desvendando o Céu Austral | Museu de Ciências da UFRPE" },
      { property: "og:description", content: "Popularizar a ciência, conectar pessoas e aproximar o Sertão do Universo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const INSTAGRAM = "https://www.instagram.com/desvendandoceuaustral?obrf=am80NDhvcHRkZ2U1";
const EMAIL = "desvendandooceuaustral.df@ufrpe.br";
const BOOKING_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzUSPfxZcKZPkC5NcH1Z7RYUW0he3ti4MqBaJ1kWYYHAtU74eKBts0CxNyRwF1aK59oSQ/exec";
const GOOGLE_FORM_PUBLIC_URL = "https://docs.google.com/forms/d/e/1FAIpQLSe_qcRn6cohQPwVOhQ8QozvY0b3K5cpnIcDG27GJkH8zwtu6A/viewform";
const GOOGLE_FORM_DATE_ENTRY = "entry.1186414607";
const GOOGLE_FORM_TURN_ENTRY = "entry.56791623";
const TERM_PDF_URL = "/docs/termo-seguranca.pdf";
const DRIVE = "https://drive.google.com/drive/folders/1LGv4pSrye9NgpvY-9K5fTtsJt1vxiGj4?usp=sharing";
const OASI = "https://www.gov.br/observatorio/pt-br/assuntos/areas-de-atuacao/astronomia-e-astrofisica/oasi";
const UFRPE_POP = "https://ufrpe.br/not%C3%ADcias/semana-de-populariza%C3%A7%C3%A3o-da-ci%C3%AAncia-no-semi%C3%A1rido-chega-%C3%A0-d%C3%A9cima-edi%C3%A7%C3%A3o/";
const UFRPE_MUSEUM = "https://www.ufrpe.br/es/not%C3%ADcias/ufrpe-inaugura-museu-de-ci%C3%AAncias-desvendando-o-c%C3%A9u-austral/";
const MOTION_GRAPHICS_UFRPE = "https://sigs.ufrpe.br/sigaa/public/programa/noticias_desc.jsf?id=400&lc=pt_BR&noticia=42351205";
const ON_VISIT = "https://www.gov.br/observatorio/pt-br/assuntos/areas-de-atuacao/astronomia-e-astrofisica/oasi/impacton/noticias/visita-tecnica-ao-oasi-2013-27-de-maio-de-2022/";
const ON_VISIT_2021 = "https://www.gov.br/observatorio/pt-br/assuntos/areas-de-atuacao/astronomia-e-astrofisica/oasi/impacton/noticias/oasi-recebe-visitantes-na-semana-nacional-de-ciencia-e-tecnologia-2021";
const ON_2022 = "https://www.gov.br/observatorio/pt-br/assuntos/noticias/observatorio-astronomico-do-sertao-de-itaparica-oasi-on-de-portas-abertas-na-snct-2022";
const ALEPE = "https://www.alepe.pe.gov.br/2023/09/20/comissao-de-ciencia-e-tecnologia-realiza-acao-para-popularizar-a-astronomia/";
const CULTURA_PE = "https://cms.cultura.pe.gov.br/canal/espacosculturais/interessados-em-astronomia-podem-aproveitar-o-observatorio-da-torre-malakoff/";
const MOSTRA_2014 = "https://desvendandoufrpe.blogspot.com/2014/05/o-que-aconteceu-iv-mostra-de-astronomia.html";
const SERRA_TALHADA_2014 = "https://desvendandoufrpe.blogspot.com/2014/09/desvendando-o-ceu-austral-participa-de.html";
const IFPE_2014 = "https://desvendandoufrpe.blogspot.com/2014/09/desvendando-o-ceu-austral-participa-de_16.html";
const SANTA_FILOMENA = "https://sectipe.blogspot.com/2020/10/clipmail-secti-08102020.html";
const SANTA_FILOMENA_REPORT = "https://www.diariodepernambuco.com.br/noticia/vidaurbana/2020/09/a-caca-aos-meteoritos-que-revirou-a-vida-em-santa-filomena-no-sertao.html";
const SANTA_FILOMENA_STUDY = "https://repositorio.unesp.br/items/3e3caa78-66d0-43c2-9eb3-9d0d383935b0";
const SERRA_MAGE_RELEA = "https://doi.org/10.37156/RELEA/2020.30.021";
const SERRA_MAGE_MONNIG = "https://monnigmuseum.tcu.edu/meteorites/serra-de-mage/";
const SERRA_MAGE = "https://www.museuitinerante.com/serra-do-mag%C3%A9";
const ALAGOINHA_EVENT = "https://www.globgov.com/BR/Alagoinha/542516145768365/Prefeitura-Municipal-de-Alagoinha-PE";
const PROJECT_ARCHIVE = "https://astronomiaufrpe.wixsite.com/desvendando";
const SAMYR_RECORD = "https://astronomiaufrpe.wixsite.com/desvendando/single-post/2017/05/29/iii-semana-da-populariza%C3%A7%C3%A3o-da-ci%C3%AAncia-no-semi%C3%A1rido-monteiro";
const SAMYR_UFRPE_POST = "https://www.facebook.com/UFRPEoficial/posts/samyr-pessoa-da-silva-esse-foi-o-nome-escolhido-por-71-dos-estudantes-da-ufrpe-p/3466004156789113/";

const timeline = [
  {
    year: "mai. 2014",
    title: "IV Mostra de Astronomia: extensão em ação",
    text: "Um dos primeiros registros públicos do arquivo do projeto documenta a IV Mostra de Astronomia, realizada na UFRPE em parceria com o PIBID-Física e o Espaço Ciência. A programação reuniu estudantes e professores de diferentes escolas, a peça ‘O julgamento de Galileu’, palestras, exposições explicativas e oficinas com telescópios. A iniciativa também buscava incentivar a participação na Olimpíada Brasileira de Astronomia (OBA). Esse marco revela a vocação que acompanha o projeto até hoje: aprender ciência por meio da experiência, da conversa e da participação cultural.",
    source: MOSTRA_2014,
    sourceLabel: "Relato da IV Mostra · arquivo histórico",
    icon: Presentation,
  },
  {
    year: "28–29 ago. 2014 · relato publicado em setembro",
    title: "Ação de divulgação científica em Serra Talhada",
    text: "O registro histórico descreve atividades realizadas em Serra Talhada nos dias 28 e 29 de agosto de 2014, com conversa sobre astronomia, experimentos e construção e lançamento de foguetes educativos. A data de setembro corresponde à publicação do relato, não à realização da ação.",
    source: SERRA_TALHADA_2014,
    sourceLabel: "Relato da atividade em Serra Talhada",
    icon: Rocket,
  },
  {
    year: "22–27 set. 2014 · programação anunciada",
    title: "Atividade prevista no IFPE Belo Jardim",
    text: "Em publicação de 16 de setembro de 2014, o projeto divulgou uma programação de divulgação científica prevista para ocorrer no IFPE Belo Jardim entre 22 e 27 de setembro. Como a fonte consultada anuncia a programação, o texto a identifica como atividade prevista, sem afirmar sua realização efetiva.",
    source: IFPE_2014,
    sourceLabel: "Anúncio da programação no IFPE Belo Jardim",
    icon: School,
  },
  {
    year: "2015",
    title: "Astronomia em espaços públicos do Recife",
    text: "A Secretaria de Cultura de Pernambuco anunciou uma visitação gratuita ao observatório da Torre Malakoff para 5 de julho de 2015, das 16h às 20h. A equipe do Desvendando participou da mediação e da orientação do público em uma programação dedicada à observação astronômica.",
    source: CULTURA_PE,
    sourceLabel: "Registro da Secretaria de Cultura de PE",
    icon: Telescope,
  },
  {
    year: "2017",
    title: "Ciência também se conta e se encena",
    text: "Na III Semana de Popularização da Ciência no Semiárido, em Monteiro (PB), o arquivo do projeto registra uma palestra de Samyr Pessoa da Silva sobre astrobiologia e sua participação no teatro científico.",
    source: SAMYR_RECORD,
    sourceLabel: "Arquivo histórico do projeto",
    icon: Drama,
  },
  {
    year: "2021",
    title: "Visita técnica ao OASI",
    text: "A colaboração com o Observatório Nacional aproximou estudantes e professores da instrumentação do observatório, da pesquisa em andamento e de oficinas de foguetes e observação do céu.",
    source: ON_VISIT_2021,
    sourceLabel: "Registro do Observatório Nacional",
    icon: Microscope,
  },
  {
    year: "2022",
    title: "O OASI recebe mais de 200 visitantes",
    text: "Durante a Semana Nacional de Ciência e Tecnologia, o OASI e o Desvendando participaram de ações com telescópios, observação solar e noturna e lançamento de foguetes, com público de escolas e instituições de diversas cidades.",
    source: ON_2022,
    sourceLabel: "Registro do Observatório Nacional",
    icon: Users,
  },
  {
    year: "2023",
    title: "Dia Estadual da Astronomia na ALEPE",
    text: "O projeto integrou uma ação pública de observação do céu com telescópios, aproximando estudantes, servidores e visitantes da astronomia em parceria com a Comissão de Ciência e Tecnologia da Assembleia Legislativa.",
    source: ALEPE,
    sourceLabel: "Notícia da ALEPE",
    icon: Globe,
  },
  {
    year: "mar. 2026",
    title: "Pesquisa e audiovisual como ferramentas de divulgação",
    text: "Uma dissertação de mestrado da UFRPE estudou o uso de motion graphics no ensino de Física e incluiu um estudo de caso ligado ao Desvendando. Como produto aplicado, foi desenvolvido um vídeo para o projeto, com linguagem visual pensada para a aprendizagem e conteúdo científico validado por docente da área. O registro mostra uma nova frente de trabalho: produzir e avaliar materiais digitais que complementem as oficinas, visitas e mediações presenciais.",
    source: MOTION_GRAPHICS_UFRPE,
    sourceLabel: "Registro acadêmico da UFRPE · março de 2026",
    icon: Presentation,
  },
  {
    year: "18 de maio de 2026",
    title: "Inauguração do Museu de Ciências",
    text: "O projeto ganhou um espaço de visitação no térreo do Cegen, na UFRPE. A inauguração foi anunciada com ações de observação solar, foguetes educativos e atividades de divulgação científica.",
    source: UFRPE_MUSEUM,
    sourceLabel: "Notícia da UFRPE",
    icon: Landmark,
  },
  {
    year: "27–29 mai. 2026",
    title: "10ª Semana POP e 15 anos do OASI",
    text: "Em Itacuruba, a Semana POP reuniu UFRPE, Observatório Nacional, INSA e parceiros locais. A equipe do Desvendando contribuiu com dinâmicas interativas, em uma programação ligada à ciência, cultura e futuro do Semiárido.",
    source: UFRPE_POP,
    sourceLabel: "Notícia da UFRPE",
    icon: Rocket,
  },
];

const activities = [
  { icon: Telescope, img: dca02, title: "Observação astronômica noturna", imageAlt: "Monitor utilizando um telescópio durante uma observação astronômica noturna em área externa", category: "observacao", text: "Com telescópios e lunetas, o público observa a Lua, planetas e outros alvos disponíveis no céu. Os monitores orientam o olhar, explicam o funcionamento dos instrumentos e ajudam a transformar a observação em perguntas científicas.", materials: "Telescópios ou lunetas, tripés, cartas celestes ou aplicativo de identificação do céu e lanternas de luz vermelha."},
  { icon: Sun, img: dca04, title: "Observação do Sol", imageAlt: "Telescópio preparado em área externa durante uma atividade diurna", category: "observacao", text: "Em sessões diurnas, instrumentos e filtros solares apropriados permitem abordar características da nossa estrela. A fotografia mostra o telescópio preparado em ambiente externo; a observação solar só é realizada com filtro solar adequado, íntegro e conferido pela equipe. Nunca se deve olhar diretamente para o Sol.", materials: "Instrumento solar apropriado ou telescópio com filtro solar frontal certificado e íntegro, tripé e material de mediação. Nunca se deve olhar diretamente para o Sol nem usar filtros improvisados."},
  { icon: Compass, img: dca28, title: "Reconhecimento do céu", imageAlt: "Pessoa utiliza um feixe de laser para indicar estrelas no céu noturno", category: "observacao", text: "Com referências do horizonte, cartas celestes e apontamento orientado por monitores, os participantes aprendem a localizar estrelas e constelações, reconhecer o Cruzeiro do Sul e compreender como o céu aparente muda ao longo do ano.", materials: "Cartas celestes ou planisfério, bússola, lanterna de luz vermelha e imagens de apoio."},
  { icon: Rocket, img: dca10, title: "Montagem e lançamento de foguetes", category: "oficinas", text: "As oficinas convidam os participantes a construir e lançar foguetes educativos. A atividade torna visíveis conceitos de força, pressão, ação e reação, estabilidade, experimentação e comparação de resultados.", materials: "Duas garrafas PET lisas de 2 L por foguete, papelão firme, fita adesiva larga ou silver tape, tesoura, estilete, régua, caneta, cola quente (opcional, com manuseio adulto), pequenos pesos para o contrapeso, base de lançamento própria e bomba de bicicleta. A operação deve ser organizada pelos monitores, em área isolada e com supervisão."},
  { icon: Drama, img: dca17, title: "Teatro e personagens científicos", category: "mediacao", text: "A linguagem teatral, os figurinos e personagens aproximam o público de temas astronômicos com humor e imaginação. É uma forma de acolher perguntas, quebrar a formalidade e falar de ciência em diferentes idades.", materials: "Roteiro, figurinos ou adereços, objetos de cena e, quando necessário, caixa de som e microfone."},
  { icon: BookOpen, img: dca23, title: "Histórias, narrativas e mitos do céu", category: "mediacao", text: "Rodas de histórias conectam planetas, estrelas, exploração espacial e narrativas culturais. Os monitores usam a curiosidade e a participação do grupo para criar pontes entre imaginação, cultura e conhecimento científico.", materials: "Livros ou textos de apoio, imagens de estrelas e constelações, cartas celestes e, se disponível, projetor e caixa de som."},
  { icon: Presentation, img: dca19, title: "Palestras temáticas", category: "mediacao", text: "Encontros sobre Sistema Solar, astrobiologia, meteoros, cometas, história da astronomia em Pernambuco e temas atuais. O conteúdo é ajustado ao nível da turma, à faixa etária e ao contexto de cada comunidade.", materials: "Computador, projetor ou tela, caixa de som e microfone, conforme o tema e o espaço. A realização não é fixa: depende da disponibilidade dos monitores, de convidados e da programação de eventos."},
  { icon: Compass, img: dca09, title: "Oficina Temática de Relógio Solar Indígena", imageAlt: "Fotografia ilustrativa de participantes em uma oficina prática de construção de modelos; não representa necessariamente esta oficina específica", category: "oficinas", text: "Oficina prática de construção e leitura de um relógio solar, explorando a relação entre a posição aparente do Sol e o movimento da sombra na marcação do tempo. A abordagem utiliza referências culturais indígenas identificadas e contextualizadas por povo e fonte, sem tratar povos indígenas como um grupo homogêneo.", materials: "Base plana e rígida, haste vertical (gnômon), régua, marcador, bússola e materiais de fixação. A realização depende de área com luz solar e de mediação que apresente as referências culturais de forma contextualizada."},
  { icon: Landmark, img: dca16, title: "Museu de Ciências e acervo", category: "mediacao", text: "No espaço do Museu, visitas mediadas podem apresentar instrumentos, modelos e histórias que ajudam a contar como a ciência é construída. O acervo funciona como ponto de partida para atividades com escolas e famílias.", materials: "Peças e modelos do acervo, roteiro de mediação e materiais didáticos complementares definidos pela equipe para cada grupo."},
  { icon: Camera, img: dca01, title: "Registros do céu e astrofotografia", imageAlt: "Fotografia da faixa da Via Láctea em um céu escuro", category: "observacao", text: "Registros fotográficos como a imagem da Via Láctea ajudam a documentar estrelas e estruturas do céu noturno. A atividade aborda enquadramento, estabilidade da câmera, tempo de exposição e a influência das condições atmosféricas e da poluição luminosa no resultado.", materials: "Celular ou câmera, tripé, mapa ou aplicativo celeste e, quando disponível, adaptador para acoplar a câmera ao telescópio."},
  { icon: MapPin, img: dca33, title: "Visitas técnicas e turismo astronômico", category: "externas", text: "Roteiros em espaços científicos e lugares ligados à história da astronomia aproximam o público do patrimônio cultural e científico de Pernambuco, incluindo observatórios e pontos históricos de Recife e Olinda.", materials: "Agendamento e autorização prévios, relação de participantes, transporte organizado pelo grupo, calçados fechados e água. Os requisitos específicos dependem do local visitado."},
  { icon: Users, img: dca24, title: "Ações itinerantes com escolas e comunidades", category: "externas", text: "O projeto leva atividades para escolas, praças, eventos públicos e iniciativas de divulgação científica. O planejamento é adaptado à infraestrutura disponível e construído em diálogo com docentes, monitores e parceiros locais.", materials: "Materiais definidos conforme a ação: modelos, kits experimentais, computador, projetor, extensão elétrica, mesas e cadeiras, quando necessários."},
];

const gallery = [
  { img: dca01, caption: "A Via Láctea registrada durante uma observação astronômica." },
  { img: dca02, caption: "Monitor orienta a observação com telescópio à noite." },
  { img: dca03, caption: "Monitor utiliza telescópio em atividade diurna." },
  { img: dca04, caption: "Telescópio preparado para observação no pátio." },
  { img: dca05, caption: "Monitora demonstra o uso de um instrumento de observação." },
  { img: dca06, caption: "Telescópio preparado para observação ao entardecer." },
  { img: dca07, caption: "Observação astronômica sob o céu noturno." },
  { img: dca08, caption: "Atividade interativa em espaço expositivo." },
  { img: dca09, caption: "Construção de modelos em atividade prática." },
  { img: dca10, caption: "Preparação para a oficina de lançamento de foguetes." },
  { img: dca11, caption: "Visitantes conhecem equipamento e exposição científica." },
  { img: dca12, caption: "Oficina interativa com participantes em espaço de exposição." },
  { img: dca13, caption: "Apresentação de modelo didático de astronomia." },
  { img: dca14, caption: "Monitores acompanham atividade prática em grupo." },
  { img: dca15, caption: "Material do acervo do Museu: painel educativo sobre cientistas." },
  { img: dca16, caption: "Professor apresenta um modelo didático do acervo científico durante uma atividade educativa." },
  { img: dca17, caption: "Personagens de ciência em atividade de divulgação." },
  { img: dca18, caption: "Monitor junto ao painel do evento de Exposição de Geociências (EXPOGEO)." },
  { img: dca19, caption: "Palestra sobre o Sistema Solar." },
  { img: dca20, caption: "Palestra temática com recurso audiovisual." },
  { img: dca21, caption: "Modelo de foguete educativo em demonstração." },
  { img: dca22, caption: "Visita escolar ao Museu Desvendando o Céu Austral, na UFRPE; registro coletivo dos estudantes durante a atividade." },
  { img: dca23, caption: "Mediação educativa com crianças." },
  { img: dca24, caption: "Grupo de estudantes em atividade externa." },
  { img: dca25, caption: "Ação de divulgação científica em espaço público." },
  { img: dca26, caption: "Monitores e estudantes em experiência educativa." },
  { img: dca27, caption: "Orientação de observação astronômica com estudantes." },
  { img: dca28, caption: "Participante indica estrelas no céu noturno com um feixe de laser durante atividade de reconhecimento do céu." },
  { img: dca29, caption: "Área de observação com telescópios." },
  { img: dca30, caption: "Apresentação de como funciona um telescópio e seus componentes." },
  { img: dca31, caption: "Visita ao espaço de instrumentos astronômicos." },
  { img: dca32, caption: "Monitor orienta a montagem de telescópio." },
  { img: dca33, caption: "Visitantes conhecem um telescópio em ambiente interno." },
  { img: dca34, caption: "Equipe do projeto em registro coletivo." },
  { img: dca35, caption: "Participantes reunidos em atividade de extensão." },
  { img: oasiTeam, caption: "Monitores do projeto reunidos com o Programa de Pós-Graduação em Física Aplicada diante da cúpula do OASI." }
];

const partners = [
  { icon: Telescope, name: "OASI · Observatório Nacional", text: "Localizado em Itacuruba (PE), participa de visitas técnicas e atividades educativas. Sua infraestrutura robótica também sustenta pesquisas sobre pequenos corpos do Sistema Solar." },
  { icon: Handshake, name: "Acordo de Cooperação Técnica UFRPE · Observatório Nacional (2026–2030)", text: "Acordo de Cooperação Técnica do Tipo A, sem recursos financeiros, que organiza ações conjuntas de pesquisa, formação acadêmica e divulgação científica em Astronomia, com atividades vinculadas ao OASI. O instrumento não prevê transferência de recursos financeiros entre as instituições."},
  { icon: Microscope, name: "INSA e Semana POP", text: "A Semana de Popularização da Ciência no Semiárido articula pesquisa, educação, cultura e saberes locais, com atividades em escolas e comunidades do Sertão." },
  { icon: Landmark, name: "Espaço Ciência e SECTI-PE", text: "Parceiros em programações de divulgação científica, oficinas, exposições e ações que aproximam ciência e população." },
  { icon: School, name: "Escolas e redes de ensino", text: "Professores, gestores e estudantes ajudam a construir visitas, oficinas, rodas de conversa e experiências adequadas a cada comunidade escolar." },
  { icon: Building2, name: "Prefeituras e comunidades", text: "A parceria local pode envolver apoio à logística, mobilização do público, espaços de atividades e valorização da história científica do município." },
];

const contacts = [
  { name: "Stephanie de Lima Gomes Rodrigues", role: "Monitora responsável pela organização", phone: "81 98654-5345", wa: "5581986545345", icon: Users },
];

const sourceGroups = [
  {
    title: "Legislação e atos normativos",
    intro: "Normas usadas para distinguir feriados nacionais, estaduais e municipais de datas comemorativas. A lei é a referência principal para classificar um feriado; páginas de calendários institucionais servem como conferência complementar.",
    items: [
      { type: "Legislação federal", title: "Lei nº 662/1949, com redação da Lei nº 10.607/2002", text: "Define os feriados nacionais gerais indicados no calendário, como 1º de janeiro, 21 de abril, 1º de maio, 7 de setembro, 2 de novembro, 15 de novembro e 25 de dezembro.", url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10607.htm" },
      { type: "Legislação federal", title: "Lei nº 6.802/1980", text: "Fundamenta a classificação de 12 de outubro, Nossa Senhora Aparecida, como feriado nacional.", url: "https://www.planalto.gov.br/ccivil_03/leis/l6802.htm" },
      { type: "Legislação federal", title: "Lei nº 14.759/2023", text: "Fundamenta o feriado nacional de 20 de novembro, Dia Nacional de Zumbi e da Consciência Negra.", url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14759.htm" },
      { type: "Legislação federal", title: "Lei nº 9.093/1995", text: "Explica as categorias de feriados civis e religiosos e a competência para sua instituição; é usada para não confundir datas comemorativas e pontos facultativos com feriados legais.", url: "https://www.planalto.gov.br/ccivil_03/leis/l9093.htm" },
      { type: "Legislação municipal", title: "Lei Municipal do Recife nº 9.777/1967 · página oficial", text: "A Prefeitura lista os quatro feriados religiosos municipais: Sexta-feira da Paixão, 24 de junho, 16 de julho e 8 de dezembro. Essa referência sustenta a classificação municipal do calendário.", url: "https://www2.recife.pe.gov.br/servico/feriados-municipais" },
      { type: "Orientação administrativa municipal", title: "Feriados · Prefeitura do Recife", text: "Página complementar que reúne feriados municipais e nacionais; utilizada para conferência da relação apresentada ao público, sempre em conjunto com as leis correspondentes.", url: "https://www2.recife.pe.gov.br/pagina/feriados" },
      { type: "Legislação estadual", title: "Lei Estadual nº 16.241/2017 · Data Magna de Pernambuco", text: "O art. 49 reconhece 6 de março como Data Magna e feriado civil estadual. A referência justifica a classificação estadual no calendário de 2027.", url: "https://www.alepe.pe.gov.br/Flip/pubs/diario-oficial-2017-12-13/flip.pdf#page=17" },
      { type: "Legislação federal", title: "Lei nº 13.556/2017 · Dia Nacional da Astronomia", text: "Institui 2 de dezembro como Dia Nacional da Astronomia. No calendário do Museu, a data é comemorativa, não um feriado.", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/lei/l13556.htm" },
    ],
  },
  {
    title: "Calendários administrativos e referências astronômicas",
    intro: "Calendários judiciais são referências do expediente dos respectivos tribunais, não decretos de fechamento geral do Recife nem decisões automáticas sobre o funcionamento do Museu. Os dados astronômicos apoiam as datas sazonais.",
    items: [
      { type: "Calendário administrativo do Judiciário Federal", title: "TRF5 · feriados e pontos facultativos de 2027", text: "O Ato da Presidência nº 567/2026 informa dias sem expediente e pontos facultativos no TRF5. É citado para contextualizar o calendário do órgão; não é aplicado como regra geral ao Museu ou ao setor privado.", url: "https://www.trf5.jus.br/index.php/feriados-2027" },
      { type: "Calendário administrativo do Judiciário Estadual", title: "TJPE · calendário forense de 2027", text: "O Ato nº 1.502/2026 registra os feriados forenses no âmbito do Poder Judiciário de Pernambuco. A finalidade é comparação institucional, não declaração de expediente do Museu.", url: "https://portal.tjpe.jus.br/documents/d/portal/ato_n-1502-2026-pdf-1?download=true#page=1" },
      { type: "Calendário administrativo institucional", title: "Justiça Federal em Pernambuco · feriados", text: "Página de referência que identifica a Data Magna estadual e os feriados municipais do Recife no calendário da JFPE. O âmbito é o da Justiça Federal, por isso não substitui a legislação municipal ou as orientações da UFRPE.", url: "https://www.jfpe.jus.br/index.php/feriados.html" },
      { type: "Referência técnico-científica astronômica", title: "IPMet/USP · equinócios e solstícios (2020–2030)", text: "Tabela de datas e horários das mudanças de estação. É usada para apoiar as datas de equinócios e solstícios; não é fonte para feriados ou disponibilidade de atividades.", url: "https://www.ipmetradar.com.br/4estacoes/4estacoes/ESTACOES_DO_ANO_DATAS.pdf" },
    ],
  },
  {
    title: "Registros institucionais e de atividades públicas",
    intro: "Notícias e páginas de órgãos públicos ou universidades registram inaugurações, visitas, programações anunciadas e ações efetivamente realizadas. O texto do site diferencia anúncio de evento e relato posterior de sua realização.",
    items: [
      { type: "Notícia institucional", title: "UFRPE · inauguração do Museu de Ciências", text: "Confirma o anúncio da inauguração do Museu Desvendando o Céu Austral no Cegen, em maio de 2026, e descreve a programação pública prevista para a ocasião.", url: UFRPE_MUSEUM },
      { type: "Fonte institucional primária", title: "Observatório Nacional · página institucional do OASI", text: "Sustenta a descrição do Observatório Astronômico do Sertão de Itaparica, sua vinculação institucional e sua atuação científica. Não comprova, sozinha, cada parceria citada no site.", url: OASI },
      { type: "Notícia institucional / registro de visita", title: "Observatório Nacional · visita técnica ao OASI (2022)", text: "Registra a visita de estudantes, professores e integrantes do Desvendando ao OASI em 27 de maio de 2022, incluindo demonstrações do telescópio e observação com instrumentos portáteis.", url: ON_VISIT },
      { type: "Notícia institucional / registro de atividade", title: "Observatório Nacional · OASI de portas abertas na SNCT (2022)", text: "Documenta atividades do OASI na Semana Nacional de Ciência e Tecnologia de 2022, com visitação, observação do céu e lançamento de foguetes em parceria com o Desvendando.", url: ON_2022 },
      { type: "Notícia institucional / registro de público", title: "Observatório Nacional · Semana Nacional de Ciência e Tecnologia (2022)", text: "Detalha a ação de 20 de outubro de 2022 e informa o recebimento de mais de 200 visitantes de escolas e instituições. Sustenta a descrição de uma atividade realizada, não uma previsão.", url: "https://www.gov.br/observatorio/pt-br/assuntos/areas-de-atuacao/astronomia-e-astrofisica/oasi/impacton/noticias/semana-nacional-da-ciencia-e-tecnologia-2022/" },
      { type: "Notícia institucional", title: "UFRPE · 10ª Semana POP (2026)", text: "Confirma a realização da 10ª Semana POP em Itacuruba, de 27 a 29 de maio de 2026, e identifica as instituições idealizadoras e atividades anunciadas.", url: UFRPE_POP },
      { type: "Notícia institucional", title: "INSA · 10ª Semana POP em Itacuruba", text: "Corrobora o local, o período e o caráter itinerante da Semana POP, além de identificar INSA, Observatório Nacional e UFRPE como instituições idealizadoras.", url: "https://www.gov.br/insa/pt-br/assuntos/noticias/ultimas-noticias/festa-da-ciencia-semana-pop-realiza-sua-decima-edicao-em-itacuruba-no-sertao-de-pernambuco" },
      { type: "Programação oficial em PDF", title: "INSA · programação completa da 10ª Semana POP", text: "Documento de programação consultado para conferir palestras, exposições e atividades previstas. A programação comprova o que foi anunciado, não necessariamente a execução de cada item.", url: "https://www.gov.br/insa/pt-br/programacao-semana-pop.pdf/@@display-file/file" },
      { type: "Notícia institucional / registro de ação pública", title: "ALEPE · ação para popularizar a Astronomia (2023)", text: "Registra a ação da Comissão de Ciência e Tecnologia da Assembleia Legislativa para aproximar a população da Astronomia; sustenta a referência à atividade pública em 2023.", url: ALEPE },
      { type: "Notícia institucional / agenda cultural", title: "Secretaria de Cultura de Pernambuco · Torre Malakoff (2015)", text: "Anuncia a visitação ao observatório da Torre Malakoff em 5 de julho de 2015 e a participação do projeto na mediação da atividade. A data indicada é a da programação publicada.", url: CULTURA_PE },
      { type: "Registro acadêmico", title: "UFRPE/SIGAA · pesquisa sobre motion graphics", text: "Apresenta pesquisa universitária sobre recursos audiovisuais no ensino de Física e seu vínculo com o projeto; é referência para a informação sobre produção de material de divulgação.", url: MOTION_GRAPHICS_UFRPE },
    ],
  },
  {
    title: "Relatos históricos, imprensa e pesquisa científica",
    intro: "Fontes de naturezas diferentes são complementares: relatos do próprio projeto documentam ações e anúncios; reportagens contextualizam repercussões; artigos científicos sustentam análises acadêmicas; catálogos científicos registram dados de espécimes.",
    items: [
      { type: "Relato primário do projeto", title: "Arquivo do projeto · IV Mostra de Astronomia (2014)", text: "Registra a programação da IV Mostra, com escolas, PIBID-Física, Espaço Ciência, teatro, palestras e oficinas. É usado como evidência histórica do evento divulgado pelo próprio projeto.", url: MOSTRA_2014 },
      { type: "Relato primário posterior à atividade", title: "Arquivo do projeto · atividade em Serra Talhada (2014)", text: "O relato foi publicado em setembro, mas descreve a ação realizada em 28 e 29 de agosto de 2014. Essa distinção evita confundir a data da publicação com a data da atividade.", url: SERRA_TALHADA_2014 },
      { type: "Anúncio de programação", title: "Arquivo do projeto · IFPE Belo Jardim (2014)", text: "A publicação de 16 de setembro anuncia uma programação prevista para 22 a 27 de setembro. Por ser um anúncio, sustenta que a atividade foi divulgada/planejada, não que sua realização esteja comprovada.", url: IFPE_2014 },
      { type: "Relato histórico primário", title: "Arquivo do projeto · III Semana POP em Monteiro (2017)", text: "Registra a palestra sobre astrobiologia e a participação em teatro científico atribuídas a Samyr Pessoa na programação de 2017.", url: SAMYR_RECORD },
      { type: "Reportagem jornalística", title: "Diário de Pernambuco · meteoritos de Santa Filomena (2020)", text: "Contextualiza a repercussão pública da queda de meteoritos em Santa Filomena e as articulações entre órgãos de ciência e universidades. É fonte jornalística, não substitui a caracterização científica do meteorito.", url: SANTA_FILOMENA_REPORT },
      { type: "Artigo científico", title: "UNESP · estudo científico sobre a chuva de meteoritos de Santa Filomena (2023)", text: "Sustenta informações sobre trajetória, classificação e características científicas dos meteoritos de Santa Filomena, com dados de pesquisa publicados em periódico acadêmico.", url: SANTA_FILOMENA_STUDY },
      { type: "Trabalho acadêmico · CONEDU 2020", title: "Meteoritos de Santa Filomena: investigação e fomento da cultura científica", text: "Estudo sobre a repercussão da chuva de meteoros de 19 de agosto de 2020. O trabalho relata pesquisa de campo entre 23 e 25 de setembro de 2020 e uma observação astronômica em 24 de setembro, das 18h às 20h. Sustenta informações sobre percepção pública, cultura científica e divulgação da Astronomia; não define o funcionamento atual do Museu.", url: "" },
      { type: "Artigo científico em ensino de Astronomia", title: "RELEA · episódio do meteorito Serra de Magé (2020)", text: "Registra a queda observada em 1º de outubro de 1923, identifica o Serra de Magé como o primeiro meteorito catalogado em Pernambuco e descreve uma abordagem de ensino de Astronomia realizada com estudantes de uma escola pernambucana. Sustenta a conexão entre memória local e educação científica; não funciona como catálogo mineralógico do espécime.", url: SERRA_MAGE_RELEA },
      { type: "Catálogo científico de coleção", title: "Monnig Meteorite Collection · Serra de Magé", text: "Registra o meteorito como eucrito, encontrado em 1923 em Pernambuco, e fornece dados de catálogo. É a referência usada para a classificação científica e os dados do espécime.", url: SERRA_MAGE_MONNIG },
    ],
  },
  {
    title: "Cooperação institucional e documentos de planejamento",
    intro: "Documentos oficiais e técnicos fornecidos para esta revisão contextualizam a cooperação UFRPE–Observatório Nacional. Os cartões identificam o que cada documento sustenta; cópias assinadas não são publicadas aqui porque contêm dados pessoais e assinaturas.",
    items: [
      { type: "Publicação oficial · Diário Oficial da União", title: "Extrato do Acordo de Cooperação Técnica UFRPE–Observatório Nacional · 8 de dezembro de 2026", text: "Publicação do processo nº 23082.002018/2026-26. Identifica a UFRPE e o Observatório Nacional como partícipes, registra o objeto do projeto de ações de ensino, pesquisa e divulgação científica para desenvolver a Astronomia em Pernambuco e informa vigência até 31 de dezembro de 2030, contada da publicação do extrato.", url: "" },
      { type: "Instrumento jurídico institucional", title: "Acordo de Cooperação Técnica UFRPE–Observatório Nacional · processo 23082.002018/2026-26", text: "Define uma cooperação técnica do Tipo A para pesquisa, formação acadêmica e divulgação científica, incluindo atividades de colaboração no OASI, cursos, orientação, eventos e visitas conjuntas. O acordo não prevê transferência de recursos financeiros entre os partícipes e estabelece cuidados com autoria, sigilo, dados pessoais e propriedade intelectual.", url: "" },
      { type: "Plano de trabalho institucional · 4 de dezembro de 2026", title: "Plano de Trabalho · Ações de ensino, pesquisa e divulgação científica para desenvolvimento da Astronomia em Pernambuco", text: "Apresenta metas de planejamento: três trabalhos de pesquisa, cinco orientações de iniciação científica, graduação, especialização e mestrado, quatro produtos de divulgação científica para disseminação eletrônica ou impressa, três eventos anuais de popularização da Astronomia e duas visitas técnicas anuais ao OASI abertas ao público. São resultados esperados, não atividades já realizadas nem datas confirmadas.", url: "" },
      { type: "Nota técnica institucional · 19 de novembro de 2026", title: "Observatório Nacional · Nota Técnica sobre o Acordo e o Plano de Trabalho", text: "Registra a análise do Observatório Nacional sobre o interesse recíproco da cooperação, a continuidade das ações acadêmicas e a relevância da parceria para pesquisa, formação de pesquisadores e divulgação científica na área de ciências planetárias.", url: "" },
    ],
  },
  {
    title: "Proteção de dados, direitos de imagem e proteção de crianças e adolescentes",
    intro: "Fontes legais e institucionais utilizadas para fundamentar a minuta de visitação, segurança, tratamento de dados e uso de imagem. Elas orientam a proteção da privacidade, da imagem, da identidade e do melhor interesse de crianças e adolescentes. A aplicação concreta das bases legais e dos fluxos de atendimento deve ser validada pelas instâncias competentes da UFRPE.",
    items: [
      { type: "Norma constitucional", title: "Constituição da República Federativa do Brasil · art. 5º, X", text: "Reconhece a inviolabilidade da intimidade, da vida privada, da honra e da imagem das pessoas. É referência constitucional para o cuidado com fotografias, gravações e divulgação de registros identificáveis de visitantes, estudantes, professores e monitores.", url: "https://www4.planalto.gov.br/legislacao/legis-federal/constituicao" },
      { type: "Legislação federal · direitos da personalidade", title: "Código Civil · Lei nº 10.406/2002 · arts. 20 e 21", text: "Dispõe sobre proteção da imagem e da vida privada. A aplicação depende do contexto e das hipóteses legais; a autorização proposta pelo Museu deve delimitar finalidade, meios de divulgação e condições de revogação, sem ser interpretada como permissão irrestrita ou comercial.", url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm" },
      { type: "Legislação federal · proteção infantojuvenil", title: "Estatuto da Criança e do Adolescente · Lei nº 8.069/1990 · arts. 15 a 18", text: "Reconhece os direitos à liberdade, ao respeito e à dignidade e inclui a preservação da imagem, identidade, autonomia, valores e crenças. Fundamenta cuidados especiais na identificação, no registro e na divulgação de imagens de crianças e adolescentes em visitas e atividades educativas.", url: "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm" },
      { type: "Legislação federal · proteção de dados", title: "Lei Geral de Proteção de Dados Pessoais · Lei nº 13.709/2018", text: "Estabelece princípios de finalidade, adequação, necessidade, transparência, segurança e prevenção; disciplina direitos dos titulares, medidas de segurança e tratamento de dados de crianças e adolescentes, que deve observar seu melhor interesse. É referência para dados do formulário, contatos, registros e imagens quando identificáveis.", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" },
      { type: "Orientação normativa · ANPD", title: "Enunciado CD/ANPD nº 1, de 22 de maio de 2023", text: "Esclarece que o tratamento de dados de crianças e adolescentes pode utilizar as hipóteses legais dos arts. 7º ou 11 da LGPD, desde que o melhor interesse prevaleça e seja avaliado no caso concreto. Evita a simplificação incorreta de que todo tratamento de dados de menores depende sempre de uma única base legal.", url: "https://bibliotecadigital.mj.gov.br/bitstream/1/10215/2/Enunciado_ANPD_2023_1.html" },
      { type: "Política institucional · UFRPE", title: "Portal de Proteção de Dados Pessoais e LGPD da UFRPE", text: "Reúne a Política de Privacidade e Proteção de Dados Pessoais da UFRPE, aprovada pela Resolução CONSU nº 103/2021, a Resolução CONSU nº 31/2020 sobre restrição à divulgação de documentos com dados pessoais e os canais do Encarregado. É a referência institucional prioritária para validar o formulário, o serviço de e-mail, prazos de guarda e solicitações de titulares.", url: "https://www.ufrpe.br/lgpd/" },
      { type: "Documento interno · minuta para validação", title: "Termo de Segurança e Visitação · PDF", text: "Minuta elaborada para organizar orientações de visita, segurança em atividades, tratamento de dados e autorização de uso de imagem para fins didáticos, prestação de contas e divulgação científica do próprio Museu. Não é norma institucional homologada; depende de análise e aprovação da UFRPE antes de adoção definitiva.", url: "./docs/termo-seguranca.pdf" },
    ],
  },
  {
    title: "Segurança em observações astronômicas e atividades práticas",
    intro: "Materiais técnicos consultados para orientar cuidados em atividades com telescópios, observação solar e oficinas de foguetes. São referências educativas e de segurança, não substituem avaliação de risco local, manuais dos equipamentos, autorização da UFRPE ou orientação dos responsáveis técnicos.",
    items: [
      { type: "Orientação técnico-científica · American Astronomical Society", title: "Solar Filters for Optics: Telescopes, Binoculars & Cameras", text: "Explica que telescópios, binóculos e câmeras só podem ser usados para observação solar com filtros solares específicos, firmemente instalados na abertura frontal do equipamento. Sustenta a advertência de nunca observar o Sol por óptica sem filtro apropriado e verificado.", url: "https://eclipse.aas.org/eye-safety/optics-filters" },
      { type: "Orientação oficial · NASA", title: "Eclipse Viewing Safety · NASA Science", text: "Reforça que óculos de eclipse e visores manuais não devem ser usados junto a câmeras, binóculos ou telescópios; esses instrumentos exigem filtros solares próprios instalados na parte frontal. Recomenda orientação especializada para o uso de filtros em instrumentos ópticos.", url: "https://science.nasa.gov/eclipses/safety/" },
      { type: "Guia educativo de segurança · NASA", title: "Model Rocket Safety · Glenn Research Center", text: "Apresenta precauções para atividades educativas com foguetes-modelo, incluindo inspeção prévia, área de lançamento desobstruída, afastamento de pessoas e proibição de fabricar ou modificar motores e propelentes. Deve ser aplicado somente quando compatível com o tipo de foguete utilizado; oficinas de foguetes de ar ou modelos sem motor exigem avaliação própria.", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/model-rocket-safety/" },
    ],
  },
  {
    title: "Acervo visual e documentos do próprio projeto",
    intro: "Os registros do acervo são fontes primárias para documentar imagens e materiais visíveis. As legendas descrevem o conteúdo visual e informações confirmadas pela equipe; uma fotografia isolada não é usada para inferir data, identidade de pessoas ou comprovar parceria formal.",
    items: [
      { type: "Acervo fotográfico primário", title: "Pasta compartilhada de fotografias do projeto", text: "Imagens originais usadas na galeria e em registros de atividades. A legenda identifica o que aparece na fotografia; datas, instituições e contexto são informados somente quando confirmados por registro adicional.", url: DRIVE },
      { type: "Canal institucional de divulgação", title: "Instagram oficial · Desvendando o Céu Austral", text: "Canal complementar para acompanhar publicações e registros recentes. É útil para conferir comunicados e agenda, mas postagens sociais não substituem leis, artigos científicos ou atos oficiais.", url: INSTAGRAM },
      { type: "Arquivo do projeto", title: "Arquivo histórico do Desvendando o Céu Austral", text: "Reúne publicações e registros históricos próprios que ajudam a reconstruir a trajetória do projeto. Os relatos são identificados como fontes do próprio projeto e não são apresentados como documentos legais ou científicos independentes.", url: PROJECT_ARCHIVE },
    ],
  },
];

function Logo() {
  return (
    <a href="#museu" className="flex min-w-0 items-center gap-2 font-display text-sm font-semibold text-white sm:gap-3 sm:text-base md:text-lg" aria-label="Desvendando o Céu Austral — início">
      <img src="/favicon.png?v=20261112d" alt="" aria-hidden="true" className="h-9 w-9 shrink-0 rounded-xl sm:h-10 sm:w-10" />
      <span className="max-w-[154px] leading-tight sm:max-w-none">Desvendando o<br className="sm:hidden" /> Céu Austral</span>
    </a>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-gold sm:text-sm">{kicker}</p>
      <h2 className="text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{sub}</p>}
    </div>
  );
}

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-gold underline-offset-4 hover:underline">{children}<ExternalLink className="h-3.5 w-3.5" /></a>;
}


function dateToISO(date: Date) { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
function parseISODate(value: string) { const [year,month,day] = value.split("-").map(Number); return new Date(year, month-1, day); }
function addLocalDays(date: Date, days: number) { const result = new Date(date.getFullYear(), date.getMonth(), date.getDate()); result.setDate(result.getDate()+days); return result; }
function easterSunday(year: number) {
  const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;
  return new Date(year,month-1,day);
}
function isOfficialMuseumClosure(date: Date) {
  const y=date.getFullYear(), mmdd=`${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
  const fixed = new Set(["01-01","03-06","04-21","05-01","06-24","07-16","09-07","10-12","11-02","11-15","11-20","12-08","12-25"]);
  const goodFriday=addLocalDays(easterSunday(y),-2);
  return fixed.has(mmdd) || dateToISO(date)===dateToISO(goodFriday);
}
function isMuseumHolidayPeriod(date: Date) { const iso=dateToISO(date); return iso >= "2027-01-06" && iso <= "2027-01-29"; }
function isMuseumHolidayUnavailableDay(date: Date) { return isMuseumHolidayPeriod(date) && date.getDay() !== 3 && date.getDay() !== 5; }
function formatDateBR(value: string) { if(!value) return ""; const [y,m,d]=value.split("-"); return `${d}/${m}/${y}`; }

function getBookingEndpoint() {
  if (typeof window === "undefined") return "";
  const configured = String((window as unknown as { DCA_APPS_SCRIPT_URL?: string }).DCA_APPS_SCRIPT_URL || "").trim();
  return configured || BOOKING_WEB_APP_URL;
}

function buildGoogleFormUrl(date: string, turn: string, embedded = true) {
  const url = new URL(GOOGLE_FORM_PUBLIC_URL);
  url.searchParams.set("usp", embedded ? "pp_url" : "dialog");
  if (embedded) url.searchParams.set("embedded", "true");
  if (date) url.searchParams.set(GOOGLE_FORM_DATE_ENTRY, date);
  if (turn) url.searchParams.set(GOOGLE_FORM_TURN_ENTRY, turn);
  return url.toString();
}

type BookingAvailability = { success?: boolean; occupied?: string[]; ocupados?: string[] };
function requestBookingAvailability(): Promise<string[]> {
  const endpoint = getBookingEndpoint();
  if (!endpoint) return Promise.reject(new Error("A agenda central ainda não foi configurada."));
  return new Promise((resolve, reject) => {
    const callback = `__dcaReactAvailability_${Date.now()}_${Math.floor(Math.random() * 100000)}`;
    const script = document.createElement("script");
    const globalWindow = window as unknown as Record<string, unknown>;
    let finished = false;
    const cleanup = () => { clearTimeout(timer); script.remove(); delete globalWindow[callback]; };
    const fail = () => { if (finished) return; finished = true; cleanup(); reject(new Error("Não foi possível consultar a agenda central.")); };
    const timer = window.setTimeout(fail, 12000);
    globalWindow[callback] = (result: BookingAvailability) => {
      if (finished) return;
      finished = true;
      cleanup();
      if (!result?.success) { reject(new Error("A agenda central não confirmou a disponibilidade.")); return; }
      resolve(result.ocupados || result.occupied || []);
    };
    script.onerror = fail;
    script.src = `${endpoint}${endpoint.includes("?") ? "&" : "?"}callback=${callback}&_=${Date.now()}`;
    document.head.appendChild(script);
  });
}


function Index() {
  const [open, setOpen] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState("museu");
  const [historyOpen, setHistoryOpen] = useState(false);
  const [googleFormLoaded, setGoogleFormLoaded] = useState(false);
  const [googleFormSlow, setGoogleFormSlow] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedVisitDate, setSelectedVisitDate] = useState("");
  const [selectedVisitSlot, setSelectedVisitSlot] = useState("");
  const [bookingCalendarOpen, setBookingCalendarOpen] = useState(false);
  const [bookingMonth, setBookingMonth] = useState(() => { const min=addLocalDays(recifeDateOnly(),7); return new Date(min.getFullYear(),min.getMonth(),1); });
  const [bookingError, setBookingError] = useState("");
  const [bookingServiceReady, setBookingServiceReady] = useState(false);
  const [bookingServiceMessage, setBookingServiceMessage] = useState("Consultando a disponibilidade da agenda do Museu…");
  const [occupiedTurns, setOccupiedTurns] = useState<string[]>([]);
  const [museumCalendarMonth, setMuseumCalendarMonth] = useState(0);
  const [selectedMuseumCalendarDay, setSelectedMuseumCalendarDay] = useState("");

  useEffect(() => {
    if (activePage !== "visita") return;
    setSelectedVisitDate("");
    setSelectedVisitSlot("");
    setBookingCalendarOpen(false);
    setBookingError("");
    setGoogleFormLoaded(false);
    setGoogleFormSlow(false);
  }, [activePage]);

  useEffect(() => {
    let initial: "light" | "dark" = "light";
    try {
      const stored = localStorage.getItem("desvendando-theme");
      if (stored === "light" || stored === "dark") initial = stored;
      else if (window.matchMedia("(prefers-color-scheme: dark)").matches) initial = "dark";
    } catch {
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) initial = "dark";
    }
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (!getBookingEndpoint()) {
      setBookingServiceReady(false);
      setBookingServiceMessage("A agenda não pôde ser consultada. Você ainda pode preencher o Google Forms; a equipe verificará a disponibilidade antes de confirmar a visita.");
      return () => { cancelled = true; };
    }
    requestBookingAvailability().then((occupied) => {
      if (cancelled) return;
      setOccupiedTurns(occupied);
      setBookingServiceReady(true);
      setBookingServiceMessage("Disponibilidade sincronizada com a agenda central. Pedidos pendentes e confirmados bloqueiam o turno.");
    }).catch(() => {
      if (cancelled) return;
      setBookingServiceReady(false);
      setBookingServiceMessage("Não foi possível consultar a agenda central neste momento. O formulário continua disponível; a equipe verificará manualmente a disponibilidade antes de confirmar a visita.");
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!getBookingEndpoint()) return;
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      requestBookingAvailability().then(setOccupiedTurns).catch(() => {
        setBookingServiceReady(false);
        setBookingServiceMessage("A atualização da agenda falhou. Você ainda pode preencher o formulário; a equipe verificará a disponibilidade antes de confirmar a visita.");
      });
    };
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => { window.clearInterval(timer); window.removeEventListener("focus", refresh); document.removeEventListener("visibilitychange", refresh); };
  }, []);

  const googleFormEmbedUrl = selectedVisitDate && selectedVisitSlot
    ? buildGoogleFormUrl(selectedVisitDate, selectedVisitSlot, true)
    : "";
  const googleFormDirectUrl = selectedVisitDate && selectedVisitSlot
    ? buildGoogleFormUrl(selectedVisitDate, selectedVisitSlot, false)
    : GOOGLE_FORM_PUBLIC_URL;

  useEffect(() => {
    setGoogleFormLoaded(false);
    setGoogleFormSlow(false);
  }, [googleFormEmbedUrl]);

  useEffect(() => {
    if (!googleFormEmbedUrl || activePage !== "visita" || googleFormLoaded) return;
    const timer = window.setTimeout(() => setGoogleFormSlow(true), 18000);
    return () => window.clearTimeout(timer);
  }, [googleFormEmbedUrl, activePage, googleFormLoaded]);

  const refreshBookingAvailability = async () => {
    try {
      const occupied = await requestBookingAvailability();
      setOccupiedTurns(occupied);
      setBookingServiceReady(true);
      setBookingServiceMessage("Disponibilidade atualizada com a agenda central.");
      return occupied;
    } catch {
      setBookingServiceReady(false);
      setBookingServiceMessage("Não foi possível atualizar a agenda central. O pedido ainda poderá ser enviado pelo Google Forms, mas dependerá de conferência manual da equipe.");
      throw new Error("Não foi possível verificar a disponibilidade. Atualize a página ou fale com a equipe.");
    }
  };

  const toggleTheme = () => {
    const next: "light" | "dark" = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.toggle("dark", next === "dark");
    try { localStorage.setItem("desvendando-theme", next); } catch { /* A troca funciona mesmo sem armazenamento. */ }
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handleMenuKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleMenuKeyDown);
    return () => window.removeEventListener("keydown", handleMenuKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const navItems = [
    { page: "museu", href: "#museu", label: "O Museu", description: "Proposta, espaço e experiências" },
    { page: "historia", href: "#historia", label: "História do Museu", description: "Da extensão universitária ao Museu" },
    { page: "atividades", href: "#atividades", label: "Atividades", description: "Oficinas, observações e experiências" },
    { page: "visita", href: "#visita", label: "Visitação", description: "Calendário, horários e solicitação de visita" },
    { page: "equipe", href: "#equipe", label: "Equipe", description: "Professores e monitores" },
    { page: "contato", href: "#contato", label: "Contato", description: "Telefone, Instagram e e-mail" },
    { page: "parcerias", href: "#parcerias", label: "Parcerias", description: "Instituições e ações colaborativas" },
    { page: "oasi", href: "#oasi", label: "OASI", description: "Observatório e pesquisa astronômica" },
    { page: "galeria", href: "#galeria", label: "Galeria", description: "Registros de atividades e eventos" },
    { page: "fontes", href: "#fontes", label: "Fontes e registros", description: "Referências, documentos e justificativas" },
  ];

  const navigateToPage = (page: string, href: string) => {
    setActivePage(page);
    setMenuOpen(false);
    if (page !== "historia") setHistoryOpen(false);
    try { window.history.pushState({ page }, "", href); } catch { /* A navegação permanece funcional sem histórico. */ }
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  useEffect(() => {
    const activateFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      const page = target?.closest<HTMLElement>("[data-page-panel]")?.dataset.pagePanel;
      if (page) setActivePage(page);
    };
    const handleInPageLink = (event: MouseEvent) => {
      const targetElement = event.target instanceof Element ? event.target : null;
      const link = targetElement?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.length < 2) return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      const page = target?.closest<HTMLElement>("[data-page-panel]")?.dataset.pagePanel;
      if (!target || !page || page === activePage) return;
      event.preventDefault();
      setActivePage(page);
      setMenuOpen(false);
      try { window.history.pushState({ page }, "", href); } catch { /* Ignora restrições do histórico. */ }
      window.requestAnimationFrame(() => target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }));
    };
    activateFromHash();
    document.addEventListener("click", handleInPageLink);
    window.addEventListener("popstate", activateFromHash);
    return () => {
      document.removeEventListener("click", handleInPageLink);
      window.removeEventListener("popstate", activateFromHash);
    };
  }, [activePage]);

  const calendarMonthDate = new Date(2026, 11 + museumCalendarMonth, 1);
  const calendarMonthDays = new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth() + 1, 0).getDate();
  const calendarMonthStart = dateToISO(calendarMonthDate);
  const calendarMonthEnd = dateToISO(new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth(), calendarMonthDays));
  const calendarMonthEvents = museumCalendarEvents.filter((event) => event.s <= calendarMonthEnd && (event.e || event.s) >= calendarMonthStart);
  const selectedMuseumDate = selectedMuseumCalendarDay ? parseISODate(selectedMuseumCalendarDay) : null;
  const selectedDayEvents = selectedMuseumCalendarDay ? museumCalendarEvents.filter((event) => event.s <= selectedMuseumCalendarDay && (event.e || event.s) >= selectedMuseumCalendarDay && !(event.k === "especial" && selectedMuseumDate && (selectedMuseumDate.getDay() === 0 || selectedMuseumDate.getDay() === 6))) : [];
  const calendarDayEvents = (day: number) => { const date = new Date(calendarMonthDate.getFullYear(), calendarMonthDate.getMonth(), day); const iso = dateToISO(date); return museumCalendarEvents.filter((event) => event.s <= iso && (event.e || event.s) >= iso && !(event.k === "especial" && (date.getDay() === 0 || date.getDay() === 6))); };

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo principal</a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-night/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3">
          <Logo />
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={() => setMenuOpen((current) => !current)} className="side-menu-toggle" aria-label={menuOpen ? "Fechar menu de páginas" : "Abrir menu de páginas"} title={menuOpen ? "Fechar menu de páginas" : "Abrir menu de páginas"} aria-expanded={menuOpen} aria-controls="site-pages-menu">
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={toggleTheme} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white/10 touch-manipulation" aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} aria-pressed={theme === "dark"} title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}>
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>
      <button type="button" aria-label="Fechar menu de páginas" aria-hidden={!menuOpen} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className={`side-menu-backdrop ${menuOpen ? "is-open" : ""}`} />
      <aside id="site-pages-menu" aria-label="Menu lateral de páginas" aria-hidden={!menuOpen} inert={!menuOpen} className={`side-pages-panel ${menuOpen ? "is-open" : ""}`}>
        <div className="side-menu-header">
          <div><p className="eyebrow">Desvendando o Céu Austral</p><h2>Conheça mais o Museu</h2></div>
          <button type="button" aria-label="Fechar menu" onClick={() => setMenuOpen(false)} className="side-menu-close"><X className="h-5 w-5" /></button>
        </div>
        <nav aria-label="Páginas do site" className="side-pages-nav">
          {navItems.map((item) => <button key={item.page} type="button" onClick={() => navigateToPage(item.page, item.href)} aria-current={activePage === item.page ? "page" : undefined} className={`page-nav-card ${activePage === item.page ? "is-active" : ""}`}>
            <span className="font-bold">{item.label}</span><span className="mt-1 text-xs leading-relaxed text-white/65">{item.description}</span>
          </button>)}
        </nav>
      </aside>

      <main id="conteudo">
<div id="page-museu" data-page-panel="museu" className="site-page" hidden={activePage !== "museu"}>
      {/* MISSÃO */}
      <section id="apresentacao" className="relative flex min-h-[90svh] items-center overflow-hidden pt-20 sm:min-h-[92vh] md:min-h-screen">
        <img src={dca01} alt="Céu escuro com a faixa da Via Láctea" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-night/50 via-night/65 to-background" />
        <div className="absolute inset-0 hero-vignette" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-8 sm:py-24 md:py-32">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-night/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.17em] text-gold backdrop-blur sm:text-sm">
            <img src="/favicon.svg?v=20261112d" alt="" aria-hidden="true" className="h-5 w-5 rounded-md" /> Museu de Ciências · UFRPE
          </div>
          <div aria-hidden="true" className="mx-auto mb-6 w-fit"><img src="/favicon.svg?v=20261112d" alt="" aria-hidden="true" className="h-16 w-16 rounded-xl sm:h-20 sm:w-20" /></div>
          <h1 className="mx-auto max-w-5xl text-3xl font-bold leading-[1.08] tracking-tight min-[380px]:text-4xl sm:text-6xl md:text-7xl lg:text-8xl">O Museu de Ciências<br /><span className="text-gold">Desvendando o Céu Austral</span></h1>
          <p className="mx-auto mt-5 max-w-3xl text-sm leading-relaxed text-white/85 min-[380px]:text-base sm:mt-6 sm:text-lg md:text-xl">Ciência para todos — do céu de Pernambuco ao Sertão, das escolas aos observatórios, da curiosidade à descoberta.</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">Um projeto de extensão e Museu de Ciências da Universidade Federal Rural de Pernambuco dedicado à popularização da astronomia e à inclusão por meio do conhecimento.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 min-[420px]:flex-row sm:mt-9 sm:gap-4">
            <a href="#visita" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:opacity-90 sm:px-7">Planeje sua visita <ArrowUpRight className="h-4 w-4" /></a>
            <a href="#atividades" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 bg-night/30 px-5 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/10 sm:px-7"><Telescope className="h-4 w-4" /> Ver atividades</a>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 min-[520px]:grid-cols-3 sm:mt-14">
            <div className="rounded-2xl border border-white/15 bg-night/45 px-4 py-4 backdrop-blur"><p className="font-display text-3xl font-bold text-gold">Desde 2014</p><p className="mt-1 text-sm text-white/75">Projeto de extensão e divulgação científica</p></div>
            <div className="rounded-2xl border border-white/15 bg-night/45 px-4 py-4 backdrop-blur"><p className="font-display text-3xl font-bold text-gold">1 m</p><p className="mt-1 text-sm text-white/75">Espelho primário do telescópio do OASI</p></div>
            <div className="rounded-2xl border border-white/15 bg-night/45 px-4 py-4 backdrop-blur"><p className="font-display text-3xl font-bold text-gold">18 de maio</p><p className="mt-1 text-sm text-white/75">Inauguração do Museu de Ciências na UFRPE · 2026</p></div>
          </div>
        </div>
      </section>
<section id="museu" className="starfield py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle kicker="O Museu" title="Ciência, astronomia e descoberta para todos" sub="Astronomia acessível, experiência prática e participação de estudantes e comunidades." />
          <div className="grid items-center gap-10 md:grid-cols-[1.02fr_.98fr] md:gap-14">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p><strong className="text-foreground">O Museu de Ciências Desvendando o Céu Austral</strong> é um espaço de divulgação científica da Universidade Federal Rural de Pernambuco (UFRPE), dedicado a aproximar a astronomia e outras áreas do conhecimento de estudantes, professores, famílias e visitantes.</p>
              <p>Sua proposta é transformar a curiosidade em experiência: o público pode conhecer instrumentos e modelos, participar de mediações, observar fenômenos quando as condições permitem e dialogar com monitores sobre perguntas científicas. O Museu valoriza a aprendizagem pela experimentação, pela conversa e pelo contato com o patrimônio científico.</p>
              <p>Localizado no térreo do Cegen, na UFRPE, o espaço oferece um ponto de encontro entre universidade e sociedade. As ações podem ser adaptadas a diferentes idades e necessidades, incluindo visitas escolares, grupos e atividades educativas planejadas em parceria.</p>
              <p>O Museu também mantém a dimensão itinerante do projeto: oficinas e ações de divulgação podem ser propostas para escolas, eventos e comunidades, conforme disponibilidade da equipe, planejamento e infraestrutura. Assim, o espaço físico e as ações externas se complementam.</p>
              <div className="rounded-2xl border border-gold/25 bg-card/75 p-4 sm:p-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Planeje sua visita</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">O atendimento é organizado mediante solicitação prévia. Datas, horários e atividades são confirmados pela equipe, de acordo com a programação e as condições de realização.</p><a href="#visita" className="mt-3 inline-flex items-center gap-2 font-semibold text-gold hover:underline">Ver informações de visitação <ArrowUpRight className="h-4 w-4" /></a></div>
            </div>
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4"><img src={dca34} alt="Equipe do Desvendando em evento de divulgação científica diante de painéis do projeto" loading="lazy" className="h-52 w-full rounded-2xl object-cover sm:h-64" /><img src={dca23} alt="Atividade educativa com crianças" loading="lazy" className="h-40 w-full rounded-2xl object-cover sm:h-52" /></div>
              <div className="space-y-3 pt-8 sm:space-y-4 sm:pt-12"><img src={dca03} alt="Participante prepara um telescópio em área externa durante atividade diurna" loading="lazy" className="h-40 w-full rounded-2xl object-cover sm:h-52" /><img src={oasiTeam} alt="Equipe reunida diante de uma cúpula observacional" loading="lazy" className="h-52 w-full rounded-2xl object-cover sm:h-64" /></div>
              <div className="pointer-events-none absolute -bottom-4 -left-4 -z-0 h-24 w-24 rounded-full border border-gold/35" />
            </div>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Sparkles, title: "Curiosidade", text: "Despertar perguntas e o prazer de descobrir." },
              { icon: BookOpen, title: "Aprendizagem", text: "Conectar conceitos científicos a experiências reais." },
              { icon: Handshake, title: "Inclusão", text: "Criar espaços de participação e pertencimento." },
              { icon: GraduationCap, title: "Formação", text: "Aproximar os licenciandos da mediação científica." },
            ].map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-border bg-card/60 p-5 sm:p-6"><Icon className="h-7 w-7 text-gold" /><h3 className="mt-4 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
        </div>
      </section>

</div>

<div id="page-historia" data-page-panel="historia" className="site-page" hidden={activePage !== "historia"}>
      {/* HISTÓRIA: só é exibida após o clique no botão. */}
      <section id="historia" className="py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setHistoryOpen((current) => !current)}
                aria-expanded={historyOpen}
                aria-controls="historia-conteudo"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-sm font-bold text-primary-foreground shadow-md transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold touch-manipulation sm:text-base"
              >
                {historyOpen ? "Ocultar a História do Desvendando" : "Conhecer a História do Desvendando"}
              </button>
            </div>
            {historyOpen && (
              <div id="historia-conteudo" className="mt-10 rounded-3xl border border-border bg-card/70 p-5 sm:p-7">
                <SectionTitle kicker="História do Museu" title="Da iniciativa de extensão ao Museu de Ciências" sub="Dos registros de extensão em 2014 à inauguração do Museu em 2026: uma trajetória de oficinas, ações itinerantes, pesquisa e divulgação científica. O primeiro marco abaixo é o registro público consultado, não uma afirmação de data formal de fundação." />
                <div className="relative mx-auto max-w-5xl">
                  <div className="absolute bottom-3 left-[15px] top-3 w-px bg-gold/40 sm:left-1/2" />
                  <div className="space-y-5 sm:space-y-7">
                    {timeline.map((item, i) => {
                      const Icon = item.icon;
                      return <article key={item.year + item.title} className={`relative pl-12 sm:w-1/2 sm:pl-0 ${i % 2 === 0 ? "sm:pr-10" : "sm:ml-auto sm:pl-10"}`}>
                        <span className={`absolute left-[4px] top-6 z-10 grid h-6 w-6 place-items-center rounded-full border border-gold/60 bg-background text-gold sm:left-auto ${i % 2 === 0 ? "sm:-right-[13px]" : "sm:-left-[13px]"}`}><Icon className="h-3.5 w-3.5" /></span>
                        <div className="rounded-2xl border border-border bg-card/80 p-5 transition hover:border-gold/45 sm:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{item.year}</span><CalendarDays className="h-4 w-4 text-muted-foreground" /></div>
                          <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{item.title}</h3>
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.text}</p>
                          <div className="mt-4"><SourceLink href={item.source}>{item.sourceLabel}</SourceLink></div>
                        </div>
                      </article>;
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

</div>

<div id="page-atividades" data-page-panel="atividades" className="site-page" hidden={activePage !== "atividades"}>
      {/* ATIVIDADES */}
      <section id="atividades" className="starfield py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle kicker="Catálogo de atividades" title="Atividades que colocam a ciência em movimento" sub="Conheça as experiências que podem compor uma visita. O formato, os materiais e a disponibilidade são ajustados ao público, ao espaço e à programação da equipe." />
          <p className="mb-7 rounded-xl border-l-4 border-gold bg-secondary/60 p-4 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Sobre as palestras:</strong> elas não têm calendário fixo. Os temas e a realização dependem da disponibilidade dos monitores, de convidados e dos eventos em que a equipe participa.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map(({ icon: Icon, img, imageAlt, title, text, materials }, i) => <article key={title} className="group overflow-hidden rounded-2xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-black/20">
              <div className="relative h-52 overflow-hidden sm:h-56"><img src={img} alt={imageAlt ?? title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" /><span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-night/80 text-gold backdrop-blur"><Icon className="h-5 w-5" /></span><span className="absolute bottom-3 right-4 text-xs font-semibold tracking-widest text-white/75">{String(i + 1).padStart(2, "0")}</span></div>
              <div className="p-5 sm:p-6"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p><div className="mt-4 rounded-xl bg-secondary/70 p-3 text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Materiais necessários:</strong> {materials}</div><a href={`https://wa.me/5581986545345?text=${encodeURIComponent(`Olá! Vim através do site do Desvendando o Céu Austral e tenho interesse em agendar a atividade “${title}”. Gostaria de verificar a possibilidade de levar minha escola ao Museu, solicitar uma visita do Desvendando à minha escola/comunidade ou participar como visitante. Poderiam me orientar sobre a disponibilidade e as condições? Nome: ___. Escola/instituição: ___. Município: ___. Quantidade de participantes: ___.`)}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground transition hover:opacity-90"><MessageCircle className="h-4 w-4 shrink-0" /> Agendar com o Museu <ArrowUpRight className="h-4 w-4 shrink-0" /></a></div>
            </article>)}
          </div>
          <div className="mt-12 grid gap-6 rounded-3xl border border-gold/25 bg-secondary/55 p-6 sm:p-8 md:grid-cols-[.9fr_1.1fr] md:items-center md:p-10">
            <div className="relative overflow-hidden rounded-2xl"><img src={dca27} alt="Monitor conduzindo uma atividade com crianças" loading="lazy" className="h-64 w-full object-cover sm:h-80" /><span className="absolute bottom-3 left-3 rounded-full bg-night/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">Educação não formal</span></div>
            <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-gold sm:text-sm">O coração das ações</p><h3 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">Monitores que conectam universidade e comunidade</h3><p className="mt-4 text-base leading-relaxed text-muted-foreground">Os monitores ajudam a planejar os encontros, preparar materiais e instrumentos, acolher perguntas e apresentar conceitos de forma acessível. Essa experiência também é formativa: estudantes universitários exercitam a comunicação pública da ciência e a mediação de aprendizagem com públicos diversos.</p><a href="#contato" className="mt-6 inline-flex items-center gap-2 font-semibold text-gold hover:underline">Converse sobre uma atividade <ArrowUpRight className="h-4 w-4" /></a></div>
          </div>

        </div>
      </section>


</div>

<div id="page-visita" data-page-panel="visita" className="site-page" hidden={activePage !== "visita"}>
      <section id="visita" className="bg-secondary/35 pb-16 pt-32 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionTitle kicker="Planeje sua visita" title="Venha conhecer o Museu" sub="O Desvendando recebe solicitações de escolas, grupos e visitantes. Conte como gostaria de participar para que a equipe possa orientar os próximos passos." />
          <div className="grid gap-5 md:grid-cols-2">
            <article className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <School className="h-10 w-10 text-gold" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold">Escolas e instituições</p>
              <h3 className="mt-2 text-2xl font-semibold">Visita ao Museu com sua turma</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">Solicite uma visita mediada para estudantes, professores ou grupos organizados. Informe o perfil da turma e as atividades de interesse.</p>
              <a href="#formulario-visita" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground hover:opacity-90">Solicitar visita <ArrowUpRight className="ml-2 h-4 w-4" /></a>
            </article>
            <article className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <Telescope className="h-10 w-10 text-gold" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-gold">Escolas, grupos e comunidades</p>
              <h3 className="mt-2 text-2xl font-semibold">Solicitar uma ação externa</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">Também é possível consultar a disponibilidade da equipe para uma atividade em escola, evento ou comunidade, conforme o planejamento e os recursos necessários.</p>
              <a href="#formulario-visita" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-gold/60 px-5 py-3 font-bold text-gold transition hover:bg-gold/10">Conversar sobre uma ação <ArrowUpRight className="ml-2 h-4 w-4" /></a>
            </article>
          </div>
        </div>
      </section>

      <section id="calendario" className="bg-night py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionTitle kicker="Calendário 2026–2027" title="Calendário de atividades do Museu DCA" sub="Consulte a programação de dezembro de 2026 a dezembro de 2027, incluindo datas comemorativas, eventos astronômicos e períodos especiais do Museu." />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
            <div className="rounded-3xl border border-white/15 bg-white/5 p-4 sm:p-6">
              <div className="flex items-center justify-between gap-3"><button type="button" aria-label="Mês anterior" disabled={museumCalendarMonth===0} onClick={()=>{setMuseumCalendarMonth((m)=>Math.max(0,m-1));setSelectedMuseumCalendarDay("");}} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-2xl disabled:opacity-30">‹</button><h3 className="text-center text-xl font-semibold capitalize sm:text-2xl">{calendarMonthDate.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</h3><button type="button" aria-label="Próximo mês" disabled={museumCalendarMonth===12} onClick={()=>{setMuseumCalendarMonth((m)=>Math.min(12,m+1));setSelectedMuseumCalendarDay("");}} className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-2xl disabled:opacity-30">›</button></div>
              <div className="my-4 flex gap-2 overflow-x-auto pb-2">{["Dez/26","Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez/27"].map((month,index)=><button key={month} type="button" onClick={()=>{setMuseumCalendarMonth(index);setSelectedMuseumCalendarDay("");}} aria-pressed={museumCalendarMonth===index} className={`min-w-12 rounded-full border px-3 py-2 text-xs font-bold ${museumCalendarMonth===index?"border-gold bg-gold text-night":"border-white/25 text-white hover:bg-white/10"}`}>{month}</button>)}</div>
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-white/65">{["D","S","T","Q","Q","S","S"].map((day,index)=><span key={`${day}-${index}`} className="py-2">{day}</span>)}</div>
              <div className="grid grid-cols-7 gap-1">{Array.from({length:calendarMonthDate.getDay()},(_,i)=><span key={`calendar-blank-${i}`}/>)}{Array.from({length:calendarMonthDays},(_,i)=>{{const day=i+1;const iso=dateToISO(new Date(calendarMonthDate.getFullYear(),calendarMonthDate.getMonth(),day));const events=calendarDayEvents(day);const active=selectedMuseumCalendarDay===iso;return <button key={iso} type="button" disabled={!events.length} onClick={()=>setSelectedMuseumCalendarDay(iso)} aria-pressed={active} aria-label={`${day} de ${calendarMonthDate.toLocaleDateString("pt-BR",{month:"long"})}${events.length?`: ${events.map((event)=>event.t).join(", ")}`:""}`} className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-lg text-sm ${active?"bg-gold font-bold text-night":events.length?"border border-white/25 bg-white/10 font-semibold text-white hover:bg-white/20":"text-white/45"}`}>{day}{events.length>0&&<span className="flex gap-0.5">{Array.from(new Set(events.map((event)=>event.k))).slice(0,3).map((kind)=><i key={kind} className={`h-1.5 w-1.5 rounded-full ${kind==="oficial"?"bg-amber-300":kind==="facultativo"?"bg-blue-300":kind==="astronomico"?"bg-violet-300":kind==="especial"?"bg-lime-400":kind==="comemorativa"?"bg-pink-400":kind==="marco"?"bg-orange-300":"bg-teal-300"}`}/>)}</span>}</button>}})}</div>
              <div className="mt-5 grid gap-2 text-xs text-white/85 sm:grid-cols-2"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/>Feriado oficial</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-blue-300"/>Ponto facultativo</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-pink-400"/>Data comemorativa</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rotate-45 rounded-sm bg-violet-300"/>Evento astronômico</span><span className="flex items-center gap-2"><i className="h-0 w-0 border-x-[5px] border-b-[9px] border-x-transparent border-b-orange-300"/>Marco histórico</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-full bg-lime-400"/>Programação especial do Museu</span></div>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/5 p-4 sm:p-6">
              <h3 className="text-xl font-semibold">{selectedDayEvents.length?`Eventos em ${parseISODate(selectedMuseumCalendarDay).toLocaleDateString("pt-BR",{day:"2-digit",month:"long"})}`:"Programação do mês"}</h3>
              <div className="mt-4 grid gap-3">{(selectedDayEvents.length?selectedDayEvents:calendarMonthEvents).map((event)=><article key={event.id} className={`rounded-2xl border border-white/15 border-l-4 p-4 ${event.k==="especial"?"border-l-lime-400":event.k==="comemorativa"?"border-l-pink-400":"border-l-gold"}`}><p className="text-xs font-bold uppercase tracking-wider text-gold">{calendarCategoryLabels[event.k]} · {formatDateBR(event.s)}{event.e?` a ${formatDateBR(event.e)}`:""}</p><h4 className="mt-1 text-lg font-semibold">{event.t}</h4><p className="mt-2 text-sm leading-relaxed text-white/75">{event.n}</p><div className="mt-3 flex flex-wrap gap-3"><button type="button" onClick={()=>downloadMuseumCalendarEvent(event)} className="rounded-full bg-gold px-4 py-2 text-xs font-bold text-night hover:brightness-105">Salvar no calendário (.ics)</button><a href={googleMuseumCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10">Google Agenda ↗</a></div></article>)}{!selectedDayEvents.length&&!calendarMonthEvents.length&&<p className="rounded-xl border border-dashed border-white/25 p-5 text-sm text-white/70">Não há eventos registrados para este mês.</p>}</div>
              {museumCalendarNotes.filter((note:any)=>note.m===calendarMonthDate.getMonth()).map((note:any)=><p key={note.t} className="mt-4 rounded-xl border border-white/15 p-3 text-sm text-white/75"><strong>{note.t}:</strong> {note.n}</p>)}
            </div>
          </div>
          <div className="mt-5 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-4"><p className="font-semibold text-emerald-100">06 a 29 de janeiro de 2027 · Férias no Museu</p><p className="mt-1 text-sm text-white/80">Recebimento do público de segunda a sexta-feira para atividades internas previamente programadas. Não haverá atividades aos sábados e domingos. As solicitações permanecem sujeitas à avaliação e à confirmação da equipe.</p></div>
        </div>
      </section>

      <section id="planejamento-visita" className="py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Antes de vir</p>
            <h2 className="mt-2 text-3xl font-semibold">Como organizar a visita</h2>
            <ol className="mt-6 grid list-none gap-4 p-0">
              <li className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 font-bold text-gold">1</span><span className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Envie a solicitação.</strong> Informe o tipo de grupo, a quantidade de participantes e os interesses.</span></li>
              <li className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 font-bold text-gold">2</span><span className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Aguarde o retorno.</strong> A equipe verificará disponibilidade, formato, acessibilidade e necessidades do grupo.</span></li>
              <li className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/15 font-bold text-gold">3</span><span className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">Confirme os detalhes.</strong> Data, horário e atividades só ficam definidos após a confirmação da equipe.</span></li>
            </ol>
          </div>
          <div className="rounded-3xl border border-gold/25 bg-secondary/50 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Programação e novidades</p>
            <h3 className="mt-2 text-2xl font-semibold">Acompanhe o Museu</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">As atividades e palestras dependem da disponibilidade dos monitores, convidados, eventos e condições de realização. Acompanhe os registros e comunicados do projeto no Instagram ou consulte a equipe antes de se deslocar.</p>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"><Instagram className="h-4 w-4" /> @desvendandoceuaustral <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <section id="perguntas-frequentes" className="bg-secondary/25 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionTitle kicker="Informações úteis" title="Perguntas frequentes" sub="Algumas respostas para ajudar a planejar sua visita." />
          <div className="grid gap-3">
            <details className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">É necessário agendar?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Sim. Envie uma solicitação pelo formulário e aguarde a equipe confirmar a possibilidade, a data e os detalhes do atendimento.</p></details>
            <details className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">Posso solicitar uma atividade na minha escola ou comunidade?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Sim. Selecione a opção de ação externa no formulário. A realização depende da disponibilidade da equipe, do planejamento e da infraestrutura necessária.</p></details>
            <details className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">As palestras acontecem em dias fixos?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Não há calendário fixo de palestras. Os temas e a realização dependem dos monitores, convidados e eventos.</p></details>
            <details className="rounded-2xl border border-border bg-card p-5"><summary className="cursor-pointer font-semibold">Como recebo a resposta?</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">O pedido é registrado na agenda compartilhada e a equipe recebe um aviso por e-mail. A autorização de uso de imagem é opcional e independente. A solicitação não significa que a visita já está confirmada; a equipe precisa retornar para validar o atendimento.</p></details>
          </div>
        </div>
      </section>

      <section id="formulario-visita" className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionTitle kicker="Solicitação de visita" title="Conte como gostaria de participar" sub="Preencha o formulário. O pedido será registrado na agenda central e a equipe enviará um aviso ao endereço eletrônico informado." />
          <div className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
            <div className="grid gap-6">
              <div className="grid gap-2">
                <h3 className="font-display text-xl font-semibold text-foreground">1. Escolha a data e o turno</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">Selecione uma data com pelo menos sete dias corridos de antecedência. Depois escolha manhã ou tarde no calendário.</p>
              </div>
              <div className="grid gap-2 text-sm font-semibold">
                <span>Data e turno da visita</span>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => setBookingCalendarOpen((open) => !open)} aria-expanded={bookingCalendarOpen} aria-controls="booking-calendar" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-background px-4 text-left font-medium hover:border-gold/60"><CalendarDays className="h-4 w-4 text-gold" />{selectedVisitDate ? `${formatDateBR(selectedVisitDate)}${selectedVisitSlot ? ` · ${selectedVisitSlot}` : " · escolha o turno"}` : "Selecionar data e turno"}</button>
                  {selectedVisitDate && <button type="button" onClick={() => { setSelectedVisitDate(""); setSelectedVisitSlot(""); setBookingError(""); setGoogleFormLoaded(false); }} className="min-h-12 rounded-xl border border-border px-4 text-sm font-medium hover:bg-secondary">Limpar data</button>}
                </div>
                <p className="text-xs font-normal leading-relaxed text-muted-foreground">Manhã: atendimento entre 8h e 12h. Tarde: atendimento entre 13h e 17h. O horário exato será combinado pela equipe.</p>
                {bookingCalendarOpen && <div id="booking-calendar" className="w-full max-w-2xl rounded-3xl border border-white/15 bg-night p-4 text-white shadow-xl sm:p-6">
                  <div className="mb-3 flex items-center justify-between gap-3"><button type="button" aria-label="Mês anterior" onClick={() => setBookingMonth((m) => new Date(m.getFullYear(),m.getMonth()-1,1))} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-2xl text-white transition hover:bg-white/10">‹</button><strong className="text-center text-lg font-semibold capitalize text-white sm:text-xl">{bookingMonth.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</strong><button type="button" aria-label="Próximo mês" onClick={() => setBookingMonth((m) => new Date(m.getFullYear(),m.getMonth()+1,1))} className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-2xl text-white transition hover:bg-white/10">›</button></div>
                  <div className="my-3 flex gap-2 overflow-x-auto pb-2">{["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"].map((month,index)=><button key={month} type="button" onClick={() => setBookingMonth(new Date(bookingMonth.getFullYear(),index,1))} aria-pressed={bookingMonth.getMonth()===index} className={`min-w-12 rounded-full border px-3 py-2 text-xs font-bold transition ${bookingMonth.getMonth()===index?"border-gold bg-gold text-night":"border-white/25 bg-white/5 text-white hover:bg-white/10"}`}>{month}</button>)}</div>
                  <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-white/70">{["D","S","T","Q","Q","S","S"].map((d,i)=><span key={`${d}-${i}`} className="py-2">{d}</span>)}</div>
                  <div className="grid grid-cols-7 gap-1">{Array.from({length:new Date(bookingMonth.getFullYear(),bookingMonth.getMonth(),1).getDay()},(_,i)=><span key={`blank-${i}`} />)}{Array.from({length:new Date(bookingMonth.getFullYear(),bookingMonth.getMonth()+1,0).getDate()},(_,i)=>{const day=new Date(bookingMonth.getFullYear(),bookingMonth.getMonth(),i+1);const iso=dateToISO(day);const min=addLocalDays(recifeDateOnly(),7);const bothTurnsBusy=bookingServiceReady&&occupiedTurns.includes(`${iso}|Manhã`)&&occupiedTurns.includes(`${iso}|Tarde`);const disabled=day<min||isOfficialMuseumClosure(day)||isMuseumHolidayUnavailableDay(day)||bothTurnsBusy;const special=isMuseumHolidayPeriod(day);const active=selectedVisitDate===iso;return <button key={iso} type="button" disabled={disabled} onClick={()=>{setSelectedVisitDate(iso);setSelectedVisitSlot("");setBookingError("");setGoogleFormLoaded(false);}} aria-pressed={active} title={bothTurnsBusy?"Os dois turnos desta data já foram solicitados.":isMuseumHolidayUnavailableDay(day)?"Férias no Museu: o atendimento ocorre às quartas e sextas-feiras.":special?"Férias no Museu: atendimento às quartas e sextas-feiras, sujeito à confirmação da equipe.":disabled?"Data indisponível ou dentro do prazo mínimo.":"Selecionar esta data e, em seguida, o turno"} className={`relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl text-sm transition ${active?"border border-gold bg-gold font-bold text-night":disabled?"cursor-not-allowed border border-white/5 bg-white/[0.025] text-white/30 line-through":"border border-white/20 bg-white/[0.06] text-white hover:border-gold/70 hover:bg-white/10"} ${special&&!disabled?"ring-2 ring-emerald-300/70":""}`}>{i+1}{special&&!disabled&&<span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/>}{!special&&isOfficialMuseumClosure(day)&&<span className="h-1.5 w-1.5 rounded-full bg-amber-300"/>}</button>})}</div>
                  <div className="mt-4 grid gap-2 text-xs text-white/75 sm:grid-cols-2"><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-300"/>Férias no Museu · quartas e sextas</span><span><i className="mr-2 inline-block h-2 w-2 rounded-full bg-amber-300"/>Fechamento oficial informado</span><span className="sm:col-span-2">Datas anteriores ao prazo mínimo e dias diferentes de quartas e sextas no período de férias aparecem desativados.</span></div>
                  <p className="mt-3 rounded-xl border border-emerald-300/25 bg-emerald-300/10 p-3 text-xs font-normal leading-relaxed text-emerald-50">De 06 a 29/01/2027, o atendimento ocorre às quartas e sextas-feiras, sujeito à confirmação da equipe.</p>
                  {selectedVisitDate && <div className="mt-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4"><strong className="block text-sm text-white">Turnos para {formatDateBR(selectedVisitDate)}</strong><div className="mt-3 grid gap-2 sm:grid-cols-2">{(["Manhã","Tarde"] as const).map((turn) => { const busy=bookingServiceReady&&occupiedTurns.includes(`${selectedVisitDate}|${turn}`); const disabled=busy; const active=selectedVisitSlot===turn; return <button key={turn} type="button" disabled={disabled} onClick={()=>{setSelectedVisitSlot(turn);setBookingError("");setBookingCalendarOpen(false);setGoogleFormLoaded(false);}} className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${active?"border-gold bg-gold text-night":disabled?"cursor-not-allowed border-white/10 bg-white/[0.025] text-white/35 line-through":"border-white/25 bg-white/[0.06] text-white hover:border-gold/70 hover:bg-white/10"}`}><span className="block">{busy?`${turn} · já solicitado`:turn}</span><span className="mt-1 block text-xs font-normal opacity-80">{turn==="Manhã"?"Atendimento entre 8h e 12h":"Atendimento entre 13h e 17h"}</span></button>;})}</div><p className="mt-3 text-xs leading-relaxed text-white/70">{bookingServiceReady?"A disponibilidade foi consultada. Pedidos pendentes e confirmados ocupam o turno.":"Não foi possível consultar a agenda agora. Você ainda pode continuar para o Google Forms; a equipe verificará a disponibilidade antes de confirmar a visita."}</p></div>}
                </div>}
                {bookingError && <p role="alert" className="text-sm font-medium text-red-700">{bookingError}</p>}
              </div>

              <div className="rounded-2xl border border-border bg-background p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">2. Formulário de solicitação</p><h3 className="mt-1 text-lg font-semibold text-foreground">Google Forms incorporado ao Museu</h3></div>
                  {selectedVisitDate && selectedVisitSlot && <a href={googleFormDirectUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:border-gold/60"><ExternalLink className="h-4 w-4"/>Abrir em nova guia</a>}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">O formulário é exibido nesta página. A data e o turno selecionados no calendário serão preenchidos automaticamente; os demais dados serão informados diretamente no Google Forms.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><BookOpen className="h-5 w-5"/></div>
                  <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-foreground">Termo de Visitação, Segurança, Tratamento de Dados e Uso de Imagem</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Leia o documento antes de responder à declaração de ciência no formulário. O PDF está identificado como minuta para validação institucional.</p></div>
                  <div className="flex flex-wrap gap-2"><a href={TERM_PDF_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center justify-center rounded-full bg-gold px-4 py-2 text-xs font-bold text-night hover:opacity-90">Ler termo</a><a href={TERM_PDF_URL} download="Termo-de-Visitacao-Seguranca.pdf" className="inline-flex min-h-10 items-center justify-center rounded-full border border-border px-4 py-2 text-xs font-bold text-foreground hover:bg-secondary">Baixar PDF</a></div>
                </div>
                {!selectedVisitDate || !selectedVisitSlot ? <div className="mt-4 rounded-xl border border-dashed border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">Escolha primeiro uma data e um turno no calendário. O formulário aparecerá aqui, com essas informações preenchidas.</div> : <div className="relative mt-4 overflow-hidden rounded-xl border border-border bg-white">
                  {!googleFormLoaded && <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 bg-white/95 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm"><span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-sky-600" aria-hidden="true"/>Carregando o formulário seguro do Google…</div>}
                  <iframe key={googleFormEmbedUrl} title="Formulário de visitação do Museu Desvendando o Céu Austral" src={googleFormEmbedUrl} loading="eager" onLoad={()=>setGoogleFormLoaded(true)} className="block w-full border-0 bg-white" style={{height:"1850px",minHeight:"1500px"}} referrerPolicy="strict-origin-when-cross-origin" allow="clipboard-write" />
                  {googleFormSlow && <div className="border-t border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">O formulário está demorando para carregar. Você pode continuar em uma nova guia pelo botão acima. A seleção da data e do turno foi incluída no endereço.</div>}
                </div>}
                <div role="status" aria-live="polite" className={`mt-4 rounded-xl border p-3 text-xs leading-relaxed ${bookingServiceReady?"border-emerald-300/40 bg-emerald-50 text-emerald-900":"border-amber-300/50 bg-amber-50 text-amber-950"}`}>
                  <p className="font-semibold">{bookingServiceReady?"Agenda consultada":"Consulta da agenda indisponível"}</p>
                  <p className="mt-1">{bookingServiceMessage}</p>
                  <button type="button" onClick={()=>{void refreshBookingAvailability().catch(()=>undefined);}} className="mt-2 font-bold underline">Tentar atualizar disponibilidade</button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">O Google Forms confirma o recebimento da resposta. Isso não significa confirmação da visita: a equipe do Museu retornará pelo contato informado para validar data, turno e atividade.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>

<div id="page-equipe" data-page-panel="equipe" className="site-page" hidden={activePage !== "equipe"}>
      {/* EQUIPE */}
      <section id="equipe" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionTitle kicker="Equipe do Museu" title="Monitores e professores envolvidos na organização" sub="A organização do Desvendando reúne docentes e estudantes que colaboram com o planejamento, a mediação e as atividades de divulgação científica." />
          <div className="grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8"><div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold"><Landmark className="h-6 w-6" /></div><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Professor responsável / idealizador</p><h3 className="mt-2 text-2xl font-semibold">Prof. Dr. Antônio Carlos da Silva Miranda</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Participação na orientação institucional e na articulação das ações do projeto.</p></article>
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8"><div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold"><GraduationCap className="h-6 w-6" /></div><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Professora coordenadora</p><h3 className="mt-2 text-2xl font-semibold">Profa. Dra. Rafaela Teixeira Alves</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Atuação na coordenação do projeto e do Museu de Ciências.</p></article>
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8"><div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gold/10 text-gold"><Users className="h-6 w-6" /></div><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Monitora responsável pela organização</p><h3 className="mt-2 text-2xl font-semibold">Stephanie de Lima Gomes Rodrigues</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Atuação na organização das visitas, no encaminhamento das atividades e no apoio à mediação.</p></article>
          </div>
          <p className="mx-auto mt-5 max-w-5xl border-l-2 border-gold/50 pl-4 text-sm leading-relaxed text-muted-foreground">A composição de monitores pode variar conforme o período letivo e a programação de eventos. As informações da equipe podem ser atualizadas pela organização do projeto.</p>
          <details className="team-plan-details mx-auto mt-7 max-w-4xl overflow-hidden rounded-2xl border border-border bg-card/70">
            <summary className="team-plan-summary flex w-full cursor-pointer list-none flex-col items-center justify-center gap-3 px-5 py-6 text-center transition-colors hover:bg-secondary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-8">
              <strong className="team-plan-heading block max-w-full text-base font-bold leading-snug text-foreground sm:text-lg">Equipe executora da cooperação UFRPE–Observatório Nacional</strong>
              <span className="team-plan-action inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-5 py-2.5 text-sm font-bold text-foreground shadow-sm">
                <span>Ver integrantes e atribuições</span>
                <ChevronDown aria-hidden="true" className="team-plan-chevron h-4 w-4 shrink-0" />
              </span>
            </summary>
            <div className="border-t border-border px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">A relação abaixo reproduz os nomes e as funções institucionais indicados na seção “Equipe Executora” do Plano de Trabalho de 4 de dezembro de 2026. Ela identifica a equipe vinculada ao acordo e não substitui a composição cotidiana dos monitores do Museu.</p>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-border p-4"><h3 className="font-semibold">Universidade Federal Rural de Pernambuco (UFRPE)</h3><p className="mt-3 text-xs font-bold uppercase tracking-wide text-gold">Docentes</p><ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground"><li><strong className="text-foreground">Antonio Carlos da Silva Miranda</strong> — coordenador</li><li><strong className="text-foreground">Alexandro Cardoso Tenório</strong> — colaborador</li></ul><p className="mt-4 text-xs font-bold uppercase tracking-wide text-gold">Técnica</p><ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted-foreground"><li><strong className="text-foreground">Énery Gislayne de Sousa Melo</strong> — colaboradora</li></ul></div>
              <div className="rounded-xl border border-border p-4"><h3 className="font-semibold">Observatório Nacional (ON)</h3><ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground"><li><strong className="text-foreground">Filipe Vieira de Melo Monteiro</strong> — coordenador</li><li><strong className="text-foreground">Daniela Lazzaro</strong> — colaboradora</li><li><strong className="text-foreground">Mario Nascimento de Prá</strong> — colaborador</li><li><strong className="text-foreground">Teresinha de Jesus Alvarenga Rodrigues</strong> — colaboradora</li><li><strong className="text-foreground">Plícida Maria da Silva Arcoverde</strong> — colaboradora</li><li><strong className="text-foreground">Jonatan Michimani Garcia</strong> — colaborador</li></ul></div>
            </div>
            </div>
          </details>
        </div>
      </section>

</div>

<div id="page-contato" data-page-panel="contato" className="site-page" hidden={activePage !== "contato"}>
      {/* CONTATO */}
      <section id="contato" className="py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionTitle kicker="Contato" title="Vamos levar a ciência até mais pessoas?" sub="Para dúvidas e encaminhamentos, utilize o e-mail institucional ou o contato de organização apresentado abaixo." />
          <div className="grid gap-5 md:grid-cols-2">
            {contacts.map(({ name, role, phone, wa, icon: Icon }) => {
              const bookingMessage = "Olá! Vim através do site do Museu Desvendando o Céu Austral e tenho dúvidas sobre o agendamento de uma visita. Poderiam me orientar sobre datas, horários disponíveis e condições para solicitar a atividade?";
              const itinerantMessage = "Olá! Vim através do site do Museu Desvendando o Céu Austral e tenho interesse em solicitar uma atividade itinerante na minha instituição. Gostaria de receber orientações sobre as possibilidades, os materiais necessários, a disponibilidade da equipe e como formalizar a solicitação. Instituição: ___. Município: ___.";
              return <article key={name} className="rounded-2xl border border-border bg-card p-6 sm:p-8"><div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold"><Icon className="h-6 w-6" /></div><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">{role}</p><h3 className="mt-2 text-2xl font-semibold">{name}</h3><p className="mt-2 flex min-h-11 items-center gap-2 text-muted-foreground"><Phone className="h-4 w-4 shrink-0" /> {phone}</p></div></div><div className="mt-6 flex flex-col gap-3"><a href={`https://wa.me/${wa}?text=${encodeURIComponent(bookingMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-bold text-primary-foreground transition hover:opacity-90"><MessageCircle className="h-4 w-4" /> Dúvidas sobre agendamento <ArrowUpRight className="h-4 w-4" /></a><a href={`https://wa.me/${wa}?text=${encodeURIComponent(itinerantMessage)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-center text-sm font-semibold transition hover:border-gold/60"><MessageCircle className="h-4 w-4 text-gold" /> Solicitar atividade itinerante <ArrowUpRight className="h-4 w-4" /></a></div></article>;
            })}
          </div>
          <div className="mt-7 rounded-3xl border border-gold/25 bg-secondary/45 p-6 text-center sm:p-9"><img src="/favicon.svg?v=20261112d" alt="" aria-hidden="true" className="mx-auto h-10 w-10 rounded-xl" /><h3 className="mt-4 text-2xl font-semibold sm:text-3xl">Acompanhe e escreva para o Desvendando</h3><p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">Veja registros de atividades, acompanhe os comunicados e envie sua mensagem pelos canais oficiais do projeto.</p><div className="mt-6 flex flex-wrap justify-center gap-3"><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-5 py-3 text-sm font-semibold text-gold transition hover:bg-gold/10"><Instagram className="h-4 w-4" /> @desvendandoceuaustral</a><a href={`mailto:${EMAIL}`} className="inline-flex max-w-full items-center gap-2 rounded-full border border-border px-4 py-3 text-left text-sm font-semibold transition hover:border-gold/50"><Mail className="h-4 w-4 shrink-0" /> <span className="break-all">{EMAIL}</span></a></div></div>
        </div>
      </section>
      </div>

<div id="page-parcerias" data-page-panel="parcerias" className="site-page" hidden={activePage !== "parcerias"}>
      {/* PARCERIAS */}
      <section id="parcerias" className="starfield py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle kicker="Parcerias, cooperações e convênios" title="Ciência é uma construção coletiva" sub="O projeto se fortalece quando universidades, observatórios, escolas, instituições públicas e comunidades compartilham espaços e saberes." />
          <div className="institutional-partnerships mt-8 mb-10" aria-label="Instituições que celebram a cooperação técnica">
            <div className="institution-logo-card">
              <div className="institution-logo-frame"><img src={ufrpeBrasao} alt="Brasão da Universidade Federal Rural de Pernambuco" className="institution-logo-img institution-logo-ufrpe" loading="lazy" /></div>
              <strong>Universidade Federal Rural de Pernambuco</strong>
              <span>Instituição sede do Museu</span>
            </div>
            <div className="institution-coop-connector">
              <span className="institution-coop-kicker">Acordo de cooperação técnica</span>
              <strong>Ensino · Pesquisa · Divulgação científica</strong>
              <span>Vigência até dezembro de 2030</span>
            </div>
            <div className="institution-logo-card">
              <div className="institution-logo-frame"><img src={observatorioNacionalLogo} alt="Logomarca do Observatório Nacional" className="institution-logo-img institution-logo-on" loading="lazy" /></div>
              <strong>Observatório Nacional</strong>
              <span>Instituição parceira</span>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map(({ icon: Icon, name, text }) => <article key={name} className="rounded-2xl border border-border bg-card/70 p-6 transition hover:border-gold/50 sm:p-7"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold"><Icon className="h-6 w-6" /></div><h3 className="mt-4 text-xl font-semibold">{name}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p></article>)}
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
            <figure className="overflow-hidden rounded-3xl border border-border bg-secondary/40"><img src={meteoritoSerraMage} alt="Professor do projeto apresenta painel educativo sobre o Meteorito Serra do Magé, em Alagoinha, Pernambuco" loading="lazy" className="h-auto max-h-[28rem] w-full object-contain" /><figcaption className="px-4 py-3 text-sm leading-relaxed text-muted-foreground">Registro de ação de divulgação científica com painel educativo sobre o Meteorito Serra do Magé.</figcaption></figure>
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">Territórios, meteoritos e memória científica</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">A divulgação científica também ajuda uma comunidade a compreender e valorizar sua própria história. Em <strong className="text-foreground">Santa Filomena</strong>, a chuva de meteoros de 19 de agosto de 2020 mobilizou a comunidade e despertou discussões sobre a importância científica dos meteoritos. Um estudo acadêmico relata pesquisa de campo entre 23 e 25 de setembro de 2020, incluindo uma atividade de observação astronômica na noite de 24 de setembro, das 18h às 20h, além de entrevistas sobre cultura científica e expectativas para a cidade.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">Na região da <strong className="text-foreground">Serra do Magé, em Alagoinha</strong>, a queda observada em 1º de outubro de 1923 ficou conhecida como “Dia do Estrondo”. Um artigo da Revista Latino-Americana de Educação em Astronomia identifica o Serra de Magé como o primeiro meteorito catalogado em Pernambuco e apresenta o episódio como tema de ensino de Astronomia em uma escola pernambucana. A memória local permite aproximar história, educação científica e identidade do território.</p>
              <div className="mt-6 rounded-2xl border border-border bg-card/60 p-5">
                <p className="text-sm leading-relaxed text-muted-foreground">Os artigos, reportagens e registros científicos que fundamentam este texto, com a descrição do conteúdo e a justificativa de uso de cada fonte, estão reunidos na página Fontes e registros.</p>
                <button type="button" onClick={() => navigateToPage("fontes", "#fontes")} className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10">Consultar Fontes e registros <ExternalLink className="h-4 w-4" /></button>
              </div>
              <p className="mt-5 border-l-2 border-gold/50 pl-4 text-sm leading-relaxed text-muted-foreground">As parcerias e os formatos de cooperação podem variar conforme o evento. Esta página reúne registros públicos de atividades e cooperações; ela não presume que toda iniciativa corresponda a um convênio jurídico permanente.</p>
            </div>
          </div>

        </div>
      </section>


</div>

<div id="page-oasi" data-page-panel="oasi" className="site-page" hidden={activePage !== "oasi"}>
      {/* OASI */}
      <section id="oasi" className="py-20 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle kicker="Ciência no Sertão" title="OASI: do céu de Itacuruba à pesquisa astronômica" sub="A aproximação entre divulgação científica e pesquisa profissional é uma das dimensões mais importantes da trajetória do Desvendando." />
          <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:items-stretch lg:gap-10">
            <div className="relative min-w-0 min-h-[320px] overflow-hidden rounded-3xl border border-border sm:min-h-[440px]">
              <img src={oasiTeam} alt="Equipe reunida diante de uma cúpula observacional durante uma atividade de astronomia" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/15 to-night/5" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-night/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold backdrop-blur"><MapPin className="h-3.5 w-3.5" /> Itacuruba · Sertão de Pernambuco</span><h3 className="mt-4 max-w-lg text-3xl font-semibold leading-tight text-white sm:text-4xl">Um observatório, muitas portas para a ciência</h3><p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">Visitas técnicas e encontros educativos conectam estudantes, pesquisadores, escolas e comunidades à investigação do Sistema Solar.</p></div>
            </div>
            <div className="flex min-w-0 flex-col justify-center">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg"><strong className="text-foreground">O Observatório Astronômico do Sertão de Itaparica (OASI)</strong> está instalado em Itacuruba (PE) e é operado pelo Observatório Nacional no contexto do projeto IMPACTON. Seu telescópio robótico, com espelho primário de um metro, é dedicado a observações de pequenos corpos do Sistema Solar, como asteroides e cometas. O Plano de Trabalho da cooperação UFRPE–Observatório Nacional o descreve como o segundo maior telescópio instalado em solo brasileiro. O trabalho científico do observatório contribui para publicações e formação de pesquisadores.</p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">Para o Desvendando, a relação com o OASI amplia a possibilidade de apresentar a astronomia como ciência viva: estudantes e docentes conhecem a infraestrutura, conversam sobre instrumentos e projetos em andamento e participam de visitas técnicas e ações públicas de observação e experimentação. A dimensão robótica do observatório permite que programas de pesquisa usem observações realizadas remotamente, conforme os procedimentos do Observatório Nacional. É importante distinguir esse potencial científico de uma atividade aberta e permanente para qualquer turma: o acesso de estudantes a dados ou observações de pesquisa depende de projetos, orientação e autorização institucional.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card/70 p-5"><Telescope className="h-7 w-7 text-gold" /><h4 className="mt-3 font-semibold">Pesquisa robótica</h4><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Investigações sobre asteroides e cometas com observações instrumentais realizadas a distância por equipes autorizadas.</p></div>
                <div className="rounded-2xl border border-border bg-card/70 p-5"><GraduationCap className="h-7 w-7 text-gold" /><h4 className="mt-3 font-semibold">Formação científica</h4><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Visitas, demonstrações, oficinas e diálogo entre universidade, observatório e comunidade escolar.</p></div>
              </div>
              <div className="mt-6 flex flex-wrap gap-4"><SourceLink href={OASI}>Página oficial do OASI</SourceLink><SourceLink href={ON_VISIT}>Registro de visita técnica</SourceLink><SourceLink href={UFRPE_POP}>10ª Semana POP · UFRPE</SourceLink></div>
            </div>
          </div>
          <div className="mt-10 grid gap-4 rounded-3xl border border-gold/25 bg-secondary/45 p-6 sm:grid-cols-3 sm:p-8">
            <div><p className="font-display text-3xl font-bold text-gold">15 anos</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">de funcionamento do OASI, celebrados em março de 2026.</p></div>
            <div><p className="font-display text-3xl font-bold text-gold">10ª edição</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">da Semana POP, realizada em Itacuruba entre 27 e 29 de maio de 2026.</p></div>
            <div><p className="font-display text-3xl font-bold text-gold">1 metro</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">de diâmetro do espelho primário do telescópio do OASI, segundo o Observatório Nacional.</p></div>
          </div>
          <div className="mt-7 rounded-3xl border border-gold/25 bg-secondary/45 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Cooperação institucional · 2026–2030</p>
            <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Ações conjuntas entre a UFRPE e o Observatório Nacional</h3>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted-foreground">O Acordo de Cooperação Técnica, publicado no Diário Oficial da União em 8 de dezembro de 2026, organiza o projeto <strong className="text-foreground">“Ações de Ensino, Pesquisa e Divulgação Científica para Desenvolvimento da Astronomia em Pernambuco”</strong>, com vigência até 31 de dezembro de 2030. O instrumento prevê colaboração em pesquisa no OASI, formação de estudantes e pesquisadores, cursos, visitas e eventos de divulgação científica, além de ações de valorização do Semiárido e preservação do céu noturno como patrimônio da sociedade. Trata-se de cooperação técnica sem transferência de recursos financeiros entre os partícipes.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{[["3","trabalhos de pesquisa previstos para publicação"],["5","orientações de iniciação científica, graduação, especialização e mestrado"],["4","produtos de divulgação científica em formato eletrônico ou impresso"],["3/ano","eventos de popularização da Astronomia"],["2/ano","visitas técnicas ao OASI abertas ao público"]].map(([value,label])=><div key={value+label} className="rounded-2xl border border-border bg-card/70 p-4"><p className="font-display text-3xl font-bold text-gold">{value}</p><p className="mt-2 text-xs leading-relaxed text-muted-foreground">{label}</p></div>)}</div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">Importante:</strong> os quantitativos são metas previstas no Plano de Trabalho. Não representam uma agenda de eventos já confirmados nem resultados já alcançados. Datas, inscrições e condições de participação serão divulgadas conforme o planejamento e a confirmação das instituições.</p>
            <button type="button" onClick={() => navigateToPage("fontes", "#fontes")} className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-sm font-semibold text-gold transition hover:bg-gold/10">Consultar o acordo, o Plano de Trabalho e a Nota Técnica <ExternalLink className="h-4 w-4" /></button>
          </div>
        </div>
      </section>

</div>

      <div id="page-galeria" data-page-panel="galeria" className="site-page" hidden={activePage !== "galeria"}>
        <section id="galeria" className="gallery-section py-20 sm:py-24 md:py-28">
          <div className="gallery-motion" aria-hidden="true">
            {[[oasiTeam,dca01,dca07,dca09],[dca05,dca03,dca10,dca12],[dca06,dca11,dca14,dca13],[dca15,dca08,dca16,dca04]].map((column,index)=><div key={index} className={`gm-col ${index%2===0?"gm-up":"gm-down"}`}><div className="gm-track">{[0,1].map((copy)=><div className="gm-set" key={copy}>{column.map((img,i)=><img key={`${copy}-${i}`} src={img} alt="" loading="lazy" />)}</div>)}</div></div>)}
          </div>
          <div className="gallery-container mx-auto max-w-7xl px-5 sm:px-8">
            <header className="section-heading relative z-10"><p className="text-xs font-bold uppercase tracking-[0.22em] text-gold sm:text-sm">Registros do acervo</p><h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Ciência vivida em grupo</h2><p className="section-intro mt-3 max-w-2xl text-white/75">Fotografias do acervo do projeto: oficinas, observação, professores, experiências e encontros com o público. Toque em uma imagem para ampliá-la.</p></header>
            <div className="gallery-grid relative z-10" aria-label="Fotografias do acervo">{gallery.map((item,index)=><button key={`${index}-${item.caption}`} type="button" className="gallery-item" onClick={()=>setOpen(item.img)} aria-label={`Ampliar fotografia ${index+1}: ${item.caption}`}><img src={item.img} alt={item.caption} loading="lazy"/><span>{item.caption}</span></button>)}</div>
            <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-3"><a href={DRIVE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-night/60 px-5 py-2.5 text-sm font-semibold text-white hover:border-gold"><BookMarked className="h-4 w-4 text-gold" /> Pasta de fotos compartilhada <ExternalLink className="h-3.5 w-3.5" /></a><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-night/60 px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold/10"><Instagram className="h-4 w-4" /> Mais registros no Instagram</a></div>
          </div>
        </section>
      </div>

      <div id="page-fontes" data-page-panel="fontes" className="site-page" hidden={activePage !== "fontes"}>
        <section id="fontes" className="py-20 sm:py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionTitle kicker="Fontes e registros" title="Consulte as fontes e a justificativa das informações" sub="Reunimos legislação, políticas institucionais, orientações de segurança, documentos de planejamento, notícias, relatos históricos, pesquisas científicas e registros do acervo. Cada referência informa o que sustenta e quais são os limites de seu uso." />
            <div className="space-y-12">
              {sourceGroups.map((group) => <section key={group.title} aria-labelledby={`source-group-${group.title.replace(/[^a-z0-9]+/gi,"-").toLowerCase()}`}>
                <h3 id={`source-group-${group.title.replace(/[^a-z0-9]+/gi,"-").toLowerCase()}`} className="font-display text-2xl font-semibold sm:text-3xl">{group.title}</h3>
                <p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">{group.intro}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item) => {
                    const content = <>
                      <span className="mb-2 self-start rounded-full bg-gold/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-gold">{item.type}</span>
                      <span className="flex items-start justify-between gap-3 text-sm font-semibold leading-snug">{item.title}{item.url && <ExternalLink className="h-4 w-4 shrink-0 text-gold" />}</span>
                      <span className="mt-2 text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">Justificativa:</strong> {item.text}</span>
                    </>;
                    const cardClass = "flex min-w-0 flex-col rounded-xl border border-border bg-card/70 p-4 transition hover:border-gold/50";
                    return item.url ? <a key={item.title} href={item.url} target="_blank" rel="noopener noreferrer" className={`group ${cardClass}`}>{content}</a> : <article key={item.title} className={cardClass}>{content}</article>;
                  })}
                </div>
              </section>)}
              <section aria-labelledby="ai-transparency-heading"><h3 id="ai-transparency-heading" className="font-display text-2xl font-semibold sm:text-3xl">Transparência editorial e ferramentas de apoio</h3><p className="mt-2 max-w-4xl text-sm leading-relaxed text-muted-foreground">Ferramentas de inteligência artificial generativa foram utilizadas como apoio à revisão textual, organização das informações, elaboração de trechos de código, depuração e verificação técnica do site. Esse apoio não substitui a conferência das fontes, a validação da equipe do Museu nem a responsabilidade institucional pelo conteúdo publicado. As fotografias documentais são registros do projeto e não devem ser confundidas com imagens geradas por IA.</p><article className="mt-5 flex max-w-3xl flex-col rounded-xl border border-border bg-card/70 p-4"><span className="mb-2 self-start rounded-full bg-gold/10 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-gold">Declaração de uso de IA</span><strong className="text-sm">Ferramentas de inteligência artificial generativa</strong><span className="mt-2 text-xs leading-relaxed text-muted-foreground"><strong className="text-foreground">Finalidade:</strong> apoio editorial e técnico no desenvolvimento e manutenção do site. A informação factual deve ser validada com fontes primárias e pela equipe responsável.</span></article></section>
            </div>
            <div className="mt-12 rounded-2xl border-l-4 border-gold bg-secondary/40 p-5 text-sm leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Critério de transparência.</strong> Feriados são classificados pela legislação aplicável; pontos facultativos e recessos são identificados pelo órgão que os publicou; datas comemorativas e fenômenos astronômicos são referências de planejamento, não confirmação de atividades do Museu. Relatos de programação anunciada não são tratados como prova de execução. As fotografias são descritas pelo conteúdo visível e por contexto confirmado pela equipe. A realização de visitas e ações depende da confirmação da equipe. O termo de visitação, segurança, dados e uso de imagem disponibilizado nesta página é uma minuta para validação institucional, não uma norma já homologada. A caixa de ciência do formulário não substitui a definição, pela UFRPE, da hipótese legal e dos procedimentos de tratamento de dados aplicáveis.
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Fontes consultadas e organização revisada em 20 de dezembro de 2026. Endereços de terceiros podem mudar; confira novas leis, decretos e calendários antes de tomar decisões de funcionamento.</p>
          </div>
        </section>
      </div>

      </main>
      <footer className="border-t border-border bg-night py-9 text-center">
        <img src="/favicon.svg?v=20261112d" alt="" aria-hidden="true" className="mx-auto h-8 w-8 rounded-lg" />
        <p className="mt-3 font-display text-lg font-semibold">Desvendando o Céu Austral</p>
        <p className="mt-1 text-sm text-white/75">Museu de Ciências · Universidade Federal Rural de Pernambuco</p>
        <p className="mt-4 text-xs text-white/70">Popularizar a ciência, valorizar a história e aproximar pessoas do Universo.</p>
        <p className="mt-3 text-xs text-white/60">© 2026–2027 Museu Desvendando o Céu Austral · UFRPE. Todos os direitos reservados.</p>
        <a href="https://www.instagram.com/desvendandoceuaustral/" target="_blank" rel="noopener noreferrer" className="footer-instagram">
          <Instagram aria-hidden="true" className="h-4 w-4" />
          Instagram do Museu
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </footer>

      {open && <div className="fixed inset-0 z-50 grid place-items-center bg-night/95 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={() => setOpen(null)}><button type="button" className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-night/80 text-white" aria-label="Fechar foto"><X className="h-6 w-6" /></button><img src={open} alt="Foto ampliada do acervo do Desvendando o Céu Austral" className="max-h-[calc(100dvh-5.5rem)] max-w-full rounded-xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} /></div>}
    </div>
  );
}
