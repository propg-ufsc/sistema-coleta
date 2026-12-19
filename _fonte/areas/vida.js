/* =====================================================================
   CONFIGURAÇÃO — edite apenas este bloco
   Uma página por área. Esta é a de Ciências da Vida (programas acadêmicos).
   ===================================================================== */
const CONFIG = {
  area: 'vida',                                   // identifica a área nos arquivos gerados
  titulo: 'Sistema Coleta Ciências da Vida',
  complemento: '(acadêmico)',                     // aparece ao lado do título, em fonte menor
  subtitulo: 'Pró-Reitoria de Pós-Graduação – UFSC',
  colegio: 'Colégio de Ciências da Vida',
  modalidade: 'Programas acadêmicos',
  quadrienio: '2025–2028',
  anos: [2025, 2026, 2027, 2028],
  anoPadrao: 2026,
  prazo: '',              // ex.: '15/12/2026' (aparece no topo; '' oculta)
  emailDestino: '',       // para onde vai o arquivo do docente. '' = "o e-mail indicado pela secretaria do seu programa"
  programas: [],          // sugestões ao digitar o programa (ex.: 'PPGEAL – Engenharia de Alimentos'). Vazia = texto livre
  // Senha do painel do programa: '' = sem senha (abre direto).
  // Para pôr uma, cole aqui o SHA-256 dela (https://emn178.github.io/online-tools/sha256.html). Só esconde o painel, não protege dados.
  senhaHash: ''
};

/* =====================================================================
   CATEGORIAS — os mesmos cards do PPGEAL (provisório: a planilha de campos
   da PROPG vai substituir esta lista)
   tipo: text | textarea | number | date | year | select | radio | pessoas
   larg: full | half | third
   ===================================================================== */
const ABRANGENCIA = ['Local','Regional','Nacional','Internacional','Online – Nacional','Online – Internacional'];
const CATEGORIAS = [
 {id:'missoes', titulo:'Missões e cooperação',
  desc:'Missões institucionais e de cooperação científica com instituição estrangeira (enviadas ou recebidas).',
  resumo:['local','tipoCoop','inicio'],
  campos:[
   {id:'local',label:'Local da missão (instituição, cidade, país)',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCoop',label:'Tipo de cooperação',tipo:'select',opcoes:['Missão de trabalho (enviada)','Missão de estudo / pós-doutorado / sabático','Professor(a) visitante recebido(a)','Projeto de cooperação internacional','Outro'],obrig:1,larg:'half'},
   {id:'projeto',label:'Projeto de cooperação vinculado',tipo:'text',larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',obrig:1,larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'externos',label:'Professores externos envolvidos',tipo:'pessoas',larg:'full',ajuda:'um por linha, com ORCID quando houver'}
  ]},
 {id:'solidariedade', titulo:'Solidariedade institucional',
  desc:'Ações de solidariedade do programa com outras instituições (PROCAD, DINTER/MINTER, acordos de cooperação etc.).',
  resumo:['instituicao','abrangencia','tipoAcordo'],
  campos:[
   {id:'abrangencia',label:'Abrangência',tipo:'radio',opcoes:['Nacional','Internacional'],obrig:1,larg:'full'},
   {id:'instituicao',label:'Universidade / PPG vinculado',tipo:'text',obrig:1,larg:'half'},
   {id:'tipoAcordo',label:'Tipo de acordo institucional',tipo:'select',opcoes:['PROCAD','DINTER','MINTER','Acordo de cooperação','Nucleação / apoio a programa emergente','Outro'],obrig:1,larg:'half'},
   {id:'processo',label:'Número do processo',tipo:'text',larg:'third'},
   {id:'agencia',label:'Agência / instituição de aprovação',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'coordenador',label:'Docente coordenador(a)/responsável',tipo:'text',larg:'third'},
   {id:'docentes',label:'Docentes envolvidos',tipo:'text',larg:'third'},
   {id:'atividades',label:'Atividades realizadas',tipo:'textarea',larg:'full'}
  ]},
 {id:'eventos', titulo:'Organização de eventos',
  desc:'Eventos organizados com participação de docentes do programa.',
  resumo:['nome','ano','participantes'],
  campos:[
   {id:'nome',label:'Nome do evento',tipo:'text',obrig:1,larg:'full'},
   {id:'natureza',label:'Natureza do evento',tipo:'text',larg:'full',ajuda:'ex.: científico, divulgação, extensão, workshop'},
   {id:'docentes',label:'Docentes do programa na organização',tipo:'text',larg:'full'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'participantes',label:'Número de participantes',tipo:'number',larg:'third'}
  ]},
 {id:'palestras', titulo:'Palestras ministradas',
  desc:'Palestras, conferências e mesas-redondas ministradas.',
  resumo:['titulo','evento','abrangencia'],
  campos:[
   {id:'titulo',label:'Título da palestra',tipo:'text',obrig:1,larg:'full'},
   {id:'evento',label:'Nome do evento',tipo:'text',obrig:1,larg:'half'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANGENCIA,obrig:1,larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'participantes',label:'Número de participantes',tipo:'number',larg:'third'}
  ]},
 {id:'extensao', titulo:'Ações de extensão',
  desc:'Extensão, popularização da ciência e outras interações com a sociedade que você coordena.',
  resumo:['titulo','local','inicio'],
  campos:[
   {id:'titulo',label:'Título da ação / projeto',tipo:'text',obrig:1,larg:'full'},
   {id:'local',label:'Local',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'publico',label:'Público-alvo',tipo:'text',larg:'full'},
   {id:'resumo',label:'Resumo da atividade',tipo:'textarea',larg:'full'},
   {id:'docentes',label:'Docentes envolvidos',tipo:'text',larg:'half'},
   {id:'discentes',label:'Discentes envolvidos',tipo:'text',larg:'half'}
  ]},
 {id:'cursosExtensao', titulo:'Cursos de extensão',
  desc:'Cursos de extensão ministrados.',
  resumo:['curso','ano','carga'],
  campos:[
   {id:'curso',label:'Código / nome do curso',tipo:'text',obrig:1,larg:'full'},
   {id:'linha',label:'Linha de pesquisa',tipo:'text',larg:'half',ajuda:'como consta no seu programa'},
   {id:'ano',label:'Ano de realização',tipo:'year',obrig:1,larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'}
  ]},
 {id:'comites', titulo:'Comitês e representações',
  desc:'Editoriais científicos, comitês técnicos, representações institucionais e assessorias.',
  resumo:['categoria','atuacao'],
  campos:[
   {id:'categoria',label:'Categoria',tipo:'select',opcoes:['Editorias e publicações científicas','Comitês e grupos técnicos','Representações institucionais e assessorias'],obrig:1,larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'atuacao',label:'Atuação',tipo:'textarea',obrig:1,larg:'full',ajuda:'ex.: Editor associado do periódico X; membro do comitê de assessoramento CA-XX do CNPq'}
  ]},
 {id:'convenios', titulo:'Convênios e acordos',
  desc:'Convênios com ou sem financiamento com empresas, universidades e institutos (nacionais e internacionais).',
  resumo:['titulo','conveniada','inicio'],
  campos:[
   {id:'titulo',label:'Título do convênio',tipo:'text',obrig:1,larg:'full'},
   {id:'conveniada',label:'Instituição conveniada',tipo:'text',obrig:1,larg:'half'},
   {id:'tipoConvenio',label:'Tipo do convênio',tipo:'select',opcoes:['Empresa','Universidade nacional','Universidade estrangeira','Instituto de pesquisa','Órgão público','Outro'],larg:'half'},
   {id:'processo',label:'Processo',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início da vigência',tipo:'date',larg:'third'},
   {id:'fim',label:'Final da vigência',tipo:'date',larg:'third'},
   {id:'executor',label:'Executor',tipo:'text',larg:'half'},
   {id:'recursos',label:'Recurso financeiro (R$)',tipo:'number',larg:'half',passo:'0.01',ajuda:'Deixe em branco se sem financiamento'}
  ]},
 {id:'destaques', titulo:'Produtos em destaque',
  desc:'Produtos que você indicaria como destaque do quadriênio (artigo, patente, processo, software, evento etc.).',
  resumo:['titulo','tipo','ano'],
  campos:[
   {id:'titulo',label:'Título do produto',tipo:'text',obrig:1,larg:'full'},
   {id:'tipo',label:'Tipo de produto',tipo:'select',opcoes:['Artigo','Livro / capítulo','Patente','Software / aplicativo','Processo / tecnologia','Evento','Material didático','Outro'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',larg:'third'},
   {id:'link',label:'Link / DOI',tipo:'text',larg:'third'},
   {id:'justificativa',label:'Por que é destaque (impacto)',tipo:'textarea',obrig:1,larg:'full'}
  ]},
 {id:'disciplinas', titulo:'Disciplinas ministradas fora do programa', aba:'Disciplinas fora do programa',
  hint:'<b>Não cadastre as disciplinas do seu programa</b>: elas são preenchidas pela secretaria. Aqui entram apenas as disciplinas que você ministrou em outros cursos ou programas.',
  desc:'Somente disciplinas que você ministrou FORA do seu programa no ano-base: na graduação, em outros programas de pós-graduação da UFSC ou em outras instituições.',
  resumo:['disciplina','curso','nivel'],
  campos:[
   {id:'disciplina',label:'Código e nome da disciplina',tipo:'text',obrig:1,larg:'full'},
   {id:'curso',label:'Curso ou programa em que foi ministrada',tipo:'text',obrig:1,larg:'half',ajuda:'ex.: Graduação em Nutrição'},
   {id:'nivel',label:'Nível',tipo:'select',opcoes:['Graduação','Especialização','Mestrado','Doutorado','Outro'],obrig:1,larg:'third'},
   {id:'instituicao',label:'Instituição',tipo:'text',larg:'half',ajuda:'Deixe em branco se for na UFSC'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'}
  ]},
 {id:'egressos', titulo:'Egressos',
  desc:'Onde estão atuando seus ex-orientandos do programa.',
  resumo:['nome','nivel','cargo'],
  campos:[
   {id:'nome',label:'Nome do(a) egresso(a)',tipo:'text',obrig:1,larg:'half'},
   {id:'nivel',label:'Nível',tipo:'select',opcoes:['Mestrado','Doutorado'],obrig:1,larg:'third'},
   {id:'cargo',label:'Cargo / função e instituição',tipo:'text',obrig:1,larg:'full'},
   {id:'setor',label:'Setor de atuação',tipo:'select',opcoes:['Academia / ensino superior','Pesquisa (instituto)','Indústria / empresa','Governo / órgão público','Organismo internacional','Empreendedor(a) / startup','Terceiro setor','Outro'],larg:'half'},
   {id:'lattes',label:'Lattes / ORCID',tipo:'text',larg:'half'}
  ]}
];
/* ATIVIDADES COLETIVAS — cada docente cadastra o que fez e indica o papel; a consolidação
   junta os registros repetidos (mesma categoria, ano, título e início). Ninguém precisa combinar quem cadastra. */
const COLETIVAS = ['missoes','solidariedade','eventos','extensao','cursosExtensao','convenios','destaques','egressos'];
const PAPEIS = {
  destaques:['Autor(a) ou inventor(a) principal','Coautor(a) ou coinventor(a)'],
  egressos:['Orientador(a)','Coorientador(a)']
};
/* Categorias cujos itens podem continuar valendo no ano seguinte */
const CONTINUAM = ['convenios','solidariedade','comites','extensao'];
/* O que o docente NÃO cadastra (vem da fonte) */
const FONTES = [
  '<b>Publicações</b>: Web of Science e Lattes',
  '<b>Patentes</b>: Lattes',
  '<b>Projetos de pesquisa</b>: SIGPEX/UFSC',
  '<b>Disciplinas, orientações e bancas do seu programa</b>: secretaria do programa'
];
const NAO_CADASTRAR = 'publicações (Web of Science e Lattes), patentes (Lattes), projetos (SIGPEX) e disciplinas, orientações e bancas do seu programa';

/* EXEMPLO — docente fictício mostrado em #exemplo */
const EXEMPLO_NOME = 'Docente Exemplo (simulação)', EXEMPLO_PROG = 'PPGEX – Programa Fictício de Exemplo';
const EXEMPLO = {
 missoes:[{local:'Universidade do Porto, Porto, Portugal', tipoCoop:'Missão de trabalho (enviada)', projeto:'CAPES-PrInt – projeto fictício', inicio:'2026-04-06', fim:'2026-04-24', externos:[{nome:'Prof. João Exemplo (U. Porto)', orcid:'0000-0002-1825-0097'},{nome:'Profa. Maria Fictícia (Univ. de Lisboa)'}]}],
 solidariedade:[{abrangencia:'Nacional', instituicao:'Universidade Federal Fictícia do Norte – PPG em Exemplo', tipoAcordo:'PROCAD', processo:'88881.000000/2026-01', agencia:'CAPES', inicio:'2026-03-01', fim:'2030-02-28', coordenador:'Docente Exemplo', docentes:'Docente Exemplo; Prof. Fulano de Tal', atividades:'Coorientação de 2 mestrandos e minicurso de 20 h'}],
 eventos:[{nome:'I Workshop Fictício de Ciências da Vida', natureza:'Científico', docentes:'Docente Exemplo; Prof. Fulano de Tal', inicio:'2026-09-15', fim:'2026-09-16', ano:2026, participantes:180}],
 palestras:[{titulo:'Palestra fictícia sobre pesquisa do grupo', evento:'Congresso Brasileiro Fictício', abrangencia:'Nacional', ano:2026, participantes:250}],
 extensao:[{titulo:'Ciência nas escolas (fictício)', local:'Escolas públicas de Florianópolis', inicio:'2026-05-01', fim:'2026-11-30', publico:'Estudantes do ensino médio', resumo:'Oficinas práticas em 4 escolas', docentes:'Docente Exemplo', discentes:'Ana Teste da Silva; Bruno Exemplo'}],
 cursosExtensao:[{curso:'EXT-2026-01 – Curso fictício de boas práticas', linha:'Linha de pesquisa fictícia', ano:2026, carga:16, inicio:'2026-06-08', fim:'2026-06-09'}],
 comites:[{categoria:'Editorias e publicações científicas', inicio:'2026-01-01', atuacao:'Editor associado do Journal of Fictional Life Sciences'}],
 convenios:[{titulo:'Convênio fictício de pesquisa aplicada', conveniada:'Empresa Exemplo Ltda.', tipoConvenio:'Empresa', processo:'23080.000000/2026-11', inicio:'2026-07-01', fim:'2027-06-30', executor:'Fundação fictícia', recursos:85000}],
 destaques:[{titulo:'Processo fictício de aproveitamento de resíduo', tipo:'Patente', ano:2026, link:'BR 10 2026 000000-0', justificativa:'Primeiro pedido de patente da linha em parceria com cooperativa'}],
 disciplinas:[{disciplina:'XXX 0000 – Disciplina fictícia', curso:'Graduação (fictícia)', nivel:'Graduação', ano:2026, carga:72}],
 egressos:[{nome:'Carlos Exemplo Souza', nivel:'Doutorado', cargo:'Pesquisador de P&D na Empresa Fictícia S.A.', setor:'Indústria / empresa', lattes:'0000-0000-0000-0000'}]
};
/* Quantas atividades o docente fictício tem por ano (0 = marcou "Não tive atividades") */
const CONTAGEM_EXEMPLO = {
  2025:{missoes:1, solidariedade:1, eventos:1, palestras:2, extensao:1, cursosExtensao:0, comites:1, convenios:1, destaques:1, disciplinas:2, egressos:1},
  2026:{missoes:2, solidariedade:1, eventos:2, palestras:4, extensao:2, cursosExtensao:1, comites:2, convenios:2, destaques:1, disciplinas:3, egressos:2}
};
const VARIA_EXEMPLO = {
  palestras:{titulo:['Tecnologias emergentes no processamento de alimentos','Microbioma e saúde: o que sabemos','Bioeconomia e aproveitamento de resíduos','Ciência aberta na pós-graduação','Inovação em embalagens sustentáveis'],
    abrangencia:['Nacional','Internacional','Regional','Online – Internacional'], participantes:[250,80,120,400]},
  eventos:{nome:['I Workshop Fictício de Ciências da Vida','Simpósio Sul de Biotecnologia (fictício)','Semana Acadêmica do Programa (fictícia)']},
  extensao:{titulo:['Ciência nas escolas (fictício)','Feira de ciências na comunidade (fictícia)','Laboratório de portas abertas (fictício)']},
  cursosExtensao:{curso:['EXT-01 – Boas práticas para pequenos produtores (fictício)','EXT-02 – Introdução à análise de dados (fictício)']},
  comites:{categoria:['Editorias e publicações científicas','Comitês e grupos técnicos'], atuacao:['Editor associado do Journal of Fictional Life Sciences','Membro do comitê assessor fictício de uma fundação de amparo à pesquisa']},
  destaques:{titulo:['Processo fictício de aproveitamento de resíduo','Software fictício de monitoramento de processos']},
  disciplinas:{disciplina:['XXX 0001 – Bioquímica (fictícia)','XXX 0002 – Microbiologia Geral (fictícia)','XXX 0003 – Métodos Estatísticos (fictícia)','XXX 0004 – Seminários (fictícia)']},
  convenios:{titulo:['Bebida fermentada de baixo açúcar (convênio fictício)','Monitoramento da qualidade da água (convênio fictício)','Bioprodutos de resíduos agrícolas (convênio fictício)'], recursos:[85000,120000]},
  solidariedade:{instituicao:['Universidade Federal Fictícia do Norte – PPG em Exemplo','Universidade Estadual Fictícia do Oeste – PPG em Exemplo']},
  missoes:{local:['Universidade do Porto, Porto, Portugal','Wageningen University, Wageningen, Países Baixos']},
  egressos:{nome:['Carlos Exemplo Souza','Beatriz Fictícia Lima'], nivel:['Doutorado','Mestrado']}
};
/* Valores em R$ que o painel do docente soma por ano (null = sem esse indicador) */
const RECURSOS = {cat:'convenios', campo:'recursos', rotulo:'Recursos em convênios'};
/* Ajuste fino dos dados fictícios do exemplo */
function AJUSTE_EXEMPLO(c, it, ano, i){ if(c.id==='convenios' && ano===2025) it.recursos = 40000; }
