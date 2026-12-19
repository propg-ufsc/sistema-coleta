/* =====================================================================
   CONFIGURAÇÃO — edite apenas este bloco
   Uma página por área. Esta é a de Humanidades (programas acadêmicos).
   Categorias e campos: planilha "Menu-base de coleta docente — Colégio de Humanidades"
   (fichas de História, Filosofia, Educação, Sociologia, Direito, Linguística e Literatura e Artes).
   ===================================================================== */
const CONFIG = {
  area: 'humanidades',                            // identifica a área nos arquivos gerados
  titulo: 'Sistema Coleta Humanidades',
  complemento: '(acadêmico)',                     // aparece ao lado do título, em fonte menor
  subtitulo: 'Pró-Reitoria de Pós-Graduação – UFSC',
  colegio: 'Colégio de Humanidades',
  modalidade: 'Programas acadêmicos',
  quadrienio: '2025–2028',
  anos: [2025, 2026, 2027, 2028],
  anoPadrao: 2026,
  prazo: '',              // ex.: '15/12/2026' (aparece no topo; '' oculta)
  emailDestino: '',       // deixe '' : cada docente envia à secretaria do seu programa
  programas: [],          // sugestões ao digitar o programa. Vazia = texto livre
  vinculos: ['Permanente','Colaborador','Visitante'],   // vínculo do docente com o programa (campo obrigatório)
  // Senha do painel do programa: '' = sem senha (abre direto).
  senhaHash: '',
  // Paleta da página: vinho com detalhe ocre
  cores: {
    marca:'#7A2E3B',      // títulos e faixa
    pri:'#6B2533',        // botões e links (contraste AA com branco)
    'pri-2':'#F7EDEF',    // fundos de destaque
    'borda-azul':'#DDBCC3',
    broto:'#C98B2E',      // ocre: fim da faixa e borda dos avisos
    salvia:'#A46A74',     // transição da faixa
    destaque:'#C98B2E',   // ocre: card aberto e linha dos blocos
    'warn-2':'#FBF1E1', warn:'#6A4710',
    bg:'#F8F5F5', line:'#E8DDDF'
  },
  proposito: 'Ela reúne, num só lugar, as atividades dos docentes que os programas acadêmicos do Colégio de Humanidades precisam para a Plataforma Sucupira da CAPES: 18 categorias em quatro blocos (formação e produção; pesquisa e cooperação; inserção acadêmica; impacto na sociedade). Indicações de destaque e de casos de impacto são candidaturas: a seleção final é do programa.'
};

/* =====================================================================
   CATEGORIAS — planilha da PROPG (18 categorias em 4 blocos)
   tipo: text | textarea | number | date | year | select | radio | multi | pessoas
   larg: full | half | third · grupos: {Grupo:[opções]} mostra a lista agrupada
   ===================================================================== */
const BLOCO_A = 'A. Formação e produção', BLOCO_B = 'B. Pesquisa e cooperação', BLOCO_C = 'C. Inserção acadêmica', BLOCO_D = 'D. Impacto na sociedade';
const SIM_NAO = ['Sim','Não'];
const ABRANG = ['Local','Regional','Nacional','Internacional'];
const MODALIDADE = ['Presencial','Remota','Híbrida'];
const IDIOMAS = ['Português','Inglês','Espanhol','Francês','Alemão','Italiano','Outro'];
const COAUTORIA = ['Outro(s) docente(s) do programa','Discente(s)','Egresso(s)','Pesquisador(es) de outra instituição do Brasil','Pesquisador(es) de instituição estrangeira'];
const destaqueCampos = [
  {id:'destaque',label:'Indicar como potencial destaque?',tipo:'radio',opcoes:SIM_NAO,larg:'half',ajuda:'sinaliza candidatura; a seleção final é do programa'},
  {id:'justDestaque',label:'Justificativa do destaque (se indicado)',tipo:'textarea',maxPal:150,larg:'full'}
];
/* Aba "Internacionalização": 4 dimensões (Filosofia 3.1.1 e História 3.1.1), 31 tipos */
const INTERNACIONAL = {
  'Pesquisa': ['Participação ou coordenação de rede internacional de pesquisa','Participação ou coordenação de projeto de pesquisa internacional','Participação em grupo ou centro de pesquisa no exterior','Parecer ad hoc para periódico, agência ou entidade internacional','Atuação em edição ou conselho editorial internacional','Participação em comitê ou direção de sociedade científica internacional'],
  'Produção intelectual': ['Artigo em periódico sediado no exterior','Livro autoral publicado no exterior','Organização de coletânea publicada no exterior','Capítulo de livro publicado no exterior','Publicação em língua estrangeira, no Brasil ou no exterior','Produção em coautoria com pesquisador de instituição estrangeira','Produto técnico ou artístico de circulação internacional'],
  'Institucionalidade': ['Participação efetiva em acordo ou convênio internacional','Participação em programa de cooperação internacional','Submissão ou aprovação de proposta em edital internacional','Obtenção de financiamento internacional','Prêmio ou reconhecimento internacional','Cooperação internacional em pesquisa e/ou ensino'],
  'Mobilidade': ['Missão de trabalho ou pesquisa no exterior','Estágio de pesquisa docente no exterior','Professor visitante no exterior','Pós-doutorado no exterior','Orientação em cotutela ou dupla titulação','Participação em banca de defesa no exterior','Orientação, coorientação ou supervisão de estudante estrangeiro ou no exterior','Supervisão de pós-doutorado de pesquisador estrangeiro','Recepção ou supervisão de docente, pesquisador ou discente estrangeiro','Curso ou conferência ministrada a convite internacional','Apresentação de trabalho em evento internacional no Brasil ou exterior','Organização de evento internacional ou coordenação de simpósio temático']
};
/* Tipos que só existem no card de Internacionalização (o resto vem marcado nos outros cards) */
const INTL_CARD = {
  'Pesquisa': ['Participação em grupo ou centro de pesquisa no exterior'],
  'Institucionalidade': ['Participação em programa de cooperação internacional','Cooperação internacional em pesquisa e/ou ensino'],
  'Mobilidade': ['Missão de trabalho ou pesquisa no exterior','Estágio de pesquisa docente no exterior','Professor visitante no exterior','Pós-doutorado no exterior','Orientação em cotutela ou dupla titulação','Participação em banca de defesa no exterior','Orientação, coorientação ou supervisão de estudante estrangeiro ou no exterior','Supervisão de pós-doutorado de pesquisador estrangeiro','Recepção ou supervisão de docente, pesquisador ou discente estrangeiro']
};
const CATEGORIAS = [
 /* ---------------- A. Formação e produção ---------------- */
 {id:'producaoBib', bloco:BLOCO_A, titulo:'Produção bibliográfica e potenciais destaques', aba:'Produção bibliográfica',
  desc:'Artigos, livros autorais, capítulos, organização de coletâneas, traduções, edições críticas, resenhas, verbetes, trabalhos completos em anais e livros didáticos.',
  hint:'Tipo e título são obrigatórios. Publicado no exterior ou em língua estrangeira? Informe o país e o idioma: o painel do programa conta a internacionalização sozinho. A tipologia elegível e a seleção final de destaques são do programa.',
  resumo:['titulo','tipoProd','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoProd',label:'Tipo',tipo:'select',opcoes:['Artigo','Livro autoral','Capítulo de livro','Organização de coletânea','Tradução','Edição crítica','Resenha','Verbete','Trabalho completo em anais','Livro didático'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'doi',label:'DOI ou ISBN',tipo:'text',larg:'third'},
   {id:'veiculo',label:'Veículo ou editora',tipo:'text',larg:'half'},
   {id:'paisPub',label:'País de publicação',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'idioma',label:'Idioma',tipo:'select',opcoes:IDIOMAS,larg:'third'},
   {id:'autores',label:'Autores, na ordem de autoria',tipo:'text',larg:'full'},
   {id:'coautoria',label:'Coautoria com',tipo:'multi',opcoes:COAUTORIA,larg:'full'},
   {id:'paisExt',label:'País da instituição estrangeira',tipo:'text',larg:'third',ajuda:'se houver coautor do exterior'},
   {id:'projeto',label:'Projeto ou linha',tipo:'text',larg:'half'},
   ...destaqueCampos
  ]},
 {id:'producaoTec', bloco:BLOCO_A, titulo:'Produção técnica, tecnológica, artística e cultural', aba:'Produção técnica e artística',
  desc:'Produção técnica (material instrucional, relatório, manual, software, base de dados, tecnologia social, produto de comunicação, editoração, intervenção) e produção artística e cultural (obra, exposição, espetáculo, instalação, performance, curadoria, composição, audiovisual, produção literária, projeto cultural).',
  hint:'Escolha o tipo no grupo certo: técnica ou artística/cultural. Os campos de destinatário e indicação de uso valem para a produção técnica; local, circulação e alcance, para a artística/cultural.',
  resumo:['titulo','tipoTec','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoTec',label:'Tipo',tipo:'select',grupos:{
     'Produção técnica e tecnológica':['Material instrucional','Relatório técnico','Manual ou protocolo','Software ou aplicativo','Base de dados','Tecnologia social','Produto de comunicação','Audiovisual (técnico)','Editoração','Produto de intervenção'],
     'Produção artística e cultural':['Obra artística','Exposição','Espetáculo','Instalação','Performance','Curadoria','Composição musical','Audiovisual (artístico)','Produção literária','Projeto cultural']},obrig:1,larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'autores',label:'Autoria',tipo:'text',larg:'full'},
   {id:'destinatario',label:'Destinatário (técnica)',tipo:'text',larg:'half'},
   {id:'acesso',label:'Acesso',tipo:'select',opcoes:['Aberto','Restrito','Sob demanda'],larg:'third'},
   {id:'uso',label:'Indicação de uso (técnica)',tipo:'textarea',larg:'full'},
   {id:'local',label:'Local (arte/cultura)',tipo:'text',larg:'third'},
   {id:'circulacao',label:'Circulação',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'alcance',label:'Alcance (público)',tipo:'number',larg:'third'},
   {id:'reconhecimento',label:'Reconhecimento (crítica, premiação, seleção)',tipo:'text',larg:'half'},
   {id:'relacao',label:'Relação com a pesquisa',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Catálogo, link ou evidência',tipo:'text',larg:'full'},
   ...destaqueCampos
  ]},
 {id:'teses', bloco:BLOCO_A, titulo:'Teses e dissertações com potencial de destaque', aba:'Teses e dissertações',
  desc:'Indique teses ou dissertações que você orientou com contribuição científica ou social relevante, inovação ou reconhecimento.',
  hint:'Somente indicação pelo orientador; os dados da defesa vêm do CAPG. Se o trabalho foi premiado, cadastre o prêmio em Prêmios.',
  resumo:['titulo','nivel','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'nivel',label:'Nível',tipo:'select',opcoes:['Mestrado','Doutorado'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano da defesa',tipo:'year',obrig:1,larg:'third'},
   {id:'discente',label:'Autor(a)',tipo:'text',larg:'half'},
   {id:'link',label:'Link do repositório',tipo:'text',larg:'half'},
   {id:'contribuicao',label:'Contribuição',tipo:'multi',opcoes:['Contribuição científica','Contribuição social','Inovação','Reconhecimento'],larg:'full'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',obrig:1,maxPal:150,larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'formacao', bloco:BLOCO_A, titulo:'Atividades de formação e interação com a graduação', aba:'Formação e graduação',
  desc:'Docência na graduação, TCC, PIBIC, PIBID, PET, residência pedagógica, tutoria, supervisão de estágio (inclusive de docência) e extensão com graduandos.',
  hint:'<b>Não cadastre as disciplinas oferecidas pelo seu programa</b>: elas vêm do CAPG. Registre a sua atuação.',
  resumo:['descricao','tipoForm','inicio'],
  campos:[
   {id:'descricao',label:'Disciplina, projeto ou título do trabalho',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoForm',label:'Atividade',tipo:'select',opcoes:['Docência na graduação','Orientação de TCC','Orientação ou coordenação de PIBIC','Orientação ou coordenação de PIBID','Orientação ou coordenação de PET','Residência pedagógica','Tutoria','Supervisão de estágio','Extensão com graduandos','Supervisão de estágio de docência'],obrig:1,larg:'half'},
   {id:'curso',label:'Curso',tipo:'text',larg:'half'},
   {id:'instituicao',label:'Instituição',tipo:'text',larg:'half',ajuda:'em branco se na UFSC'},
   {id:'orientando',label:'Orientando(a), se pertinente',tipo:'text',larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},

 /* ---------------- B. Pesquisa e cooperação ---------------- */
 {id:'internacional', bloco:BLOCO_B, titulo:'Internacionalização: mobilidade e cooperação', aba:'Mobilidade internacional',
  desc:'Missões, estágios, visitas e pós-doutorado no exterior; cotutela e dupla titulação; bancas no exterior; orientação de estudantes estrangeiros; recepção de estrangeiros; grupos de pesquisa no exterior; programas de cooperação internacional.',
  hint:'<b>O resto da internacionalização não é cadastrado aqui</b>: marque no próprio card da atividade (publicação no exterior ou em língua estrangeira, coautoria estrangeira, eventos, pareceres, editoria, comitês, acordos, projetos e prêmios internacionais). O painel do programa junta tudo nas quatro dimensões. Não se infere internacionalização apenas pelo idioma.',
  resumo:['titulo','subtipo','inicio'],
  campos:[
   {id:'titulo',label:'Título ou descrição (instituição, programa, estudante…)',tipo:'text',obrig:1,larg:'full'},
   {id:'subtipo',label:'Tipo',tipo:'select',grupos:INTL_CARD,obrig:1,larg:'full'},
   {id:'instituicao',label:'Instituição estrangeira',tipo:'text',larg:'half'},
   {id:'pais',label:'País',tipo:'text',obrig:1,larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'nivel',label:'Nível do estudante (se houver)',tipo:'select',opcoes:['Graduação','Mestrado','Doutorado','Pós-doutorado'],larg:'third'},
   {id:'participantes',label:'Participantes',tipo:'text',larg:'half'},
   {id:'financiamento',label:'Financiamento',tipo:'text',larg:'half'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'convenios', bloco:BLOCO_B, titulo:'Convênios, acordos e redes de pesquisa', aba:'Convênios e redes',
  desc:'Convênios interinstitucionais, redes, cooperação interdisciplinar, parcerias públicas ou privadas, projetos interinstitucionais e parcerias com a sociedade civil.',
  hint:'Registre a sua participação efetiva, não o cadastro institucional do acordo.',
  resumo:['titulo','natureza','inicio'],
  campos:[
   {id:'titulo',label:'Convênio, acordo ou rede',tipo:'text',obrig:1,larg:'full'},
   {id:'natureza',label:'Natureza',tipo:'select',opcoes:['Convênio interinstitucional','Rede','Cooperação interdisciplinar','Parceria pública ou privada','Projeto interinstitucional','Parceria com a sociedade civil'],obrig:1,larg:'half'},
   {id:'parceiro',label:'Parceiro',tipo:'text',obrig:1,larg:'half'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País do parceiro (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início da vigência',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim da vigência',tipo:'date',larg:'third'},
   {id:'atividades',label:'Suas atividades e resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Documento ou link',tipo:'text',larg:'full'}
  ]},
 {id:'solidariedade', bloco:BLOCO_B, titulo:'Solidariedade institucional e acadêmica', aba:'Solidariedade',
  desc:'Cooperação com programas de diferente consolidação, MINTER, DINTER, PROCAD, nucleação, docência visitante, assessoria a programas e comissões externas de autoavaliação ou credenciamento.',
  hint:'Descreva o caráter solidário: o que foi feito e quem se beneficiou.',
  resumo:['instituicao','modalidade','inicio'],
  campos:[
   {id:'instituicao',label:'Instituição ou programa parceiro',tipo:'text',obrig:1,larg:'full'},
   {id:'modalidade',label:'Modalidade',tipo:'select',opcoes:['Cooperação com PPG de diferente consolidação','MINTER','DINTER','PROCAD','Nucleação','Docência visitante','Assessoria a PPG','Comissão externa de autoavaliação ou credenciamento','Outra'],obrig:1,larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'carater',label:'Caráter solidário e sua contribuição',tipo:'textarea',obrig:1,larg:'full'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'}
  ]},
 {id:'projetos', bloco:BLOCO_B, titulo:'Projetos de pesquisa, fomento e captação de recursos', aba:'Projetos e fomento',
  desc:'Coordenação ou participação em projeto financiado, aprovação em edital, captação de recursos, bolsa de pesquisa ou produtividade, patrocínio científico ou cultural.',
  hint:'Complementa o SIGPEX e o Lattes: informe o que eles não têm. Um financiamento coletivo é contado uma vez, mesmo que vários docentes o cadastrem. Não é preciso informar o valor de bolsa pessoal.',
  resumo:['titulo','tipoApoio','inicio'],
  campos:[
   {id:'titulo',label:'Projeto',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoApoio',label:'Tipo de apoio',tipo:'select',opcoes:['Projeto financiado','Aprovação em edital','Captação de recursos','Bolsa de pesquisa ou produtividade','Patrocínio científico ou cultural'],obrig:1,larg:'half'},
   {id:'agencia',label:'Agência',tipo:'text',larg:'half'},
   {id:'edital',label:'Edital',tipo:'text',larg:'half'},
   {id:'ambito',label:'Âmbito (agência ou parceria)',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'valor',label:'Valor (R$), quando pertinente',tipo:'number',passo:'0.01',larg:'third'},
   {id:'comprovacao',label:'Comprovação (link ou nº do processo)',tipo:'text',larg:'full'}
  ]},

 /* ---------------- C. Inserção acadêmica ---------------- */
 {id:'eventos', bloco:BLOCO_C, titulo:'Organização e participação em eventos científicos', aba:'Eventos',
  desc:'Congressos, colóquios, seminários e simpósios: organização, comissão científica, coordenação de simpósio, conferência, mesa-redonda e apresentação de trabalho.',
  hint:'Escolha o seu papel: organização, apresentação e presença são coisas diferentes. Evento internacional? Marque a abrangência e o país.',
  resumo:['evento','ano','abrangencia'],
  campos:[
   {id:'evento',label:'Nome do evento',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoEv',label:'Tipo de evento',tipo:'select',opcoes:['Congresso','Colóquio','Seminário','Simpósio','Outro'],larg:'third'},
   {id:'instituicao',label:'Instituição promotora',tipo:'text',larg:'half'},
   {id:'tituloTrab',label:'Título do trabalho ou da fala (se houver)',tipo:'text',larg:'full'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Data de início',tipo:'date',larg:'third'},
   {id:'fim',label:'Data de fim',tipo:'date',larg:'third'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'modalidade',label:'Modalidade',tipo:'select',opcoes:MODALIDADE,larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'pareceres', bloco:BLOCO_C, titulo:'Pareceres científicos e para agências de fomento', aba:'Pareceres',
  desc:'Pareceres para periódicos nacionais e estrangeiros, livros e editoras, eventos científicos e agências estaduais, nacionais ou internacionais.',
  hint:'<b>Nunca informe o teor do parecer.</b> Pode agrupar por veículo e informar a quantidade.',
  resumo:['veiculo','modalidade','ano'],
  campos:[
   {id:'veiculo',label:'Periódico, editora, evento ou agência',tipo:'text',obrig:1,larg:'full'},
   {id:'modalidade',label:'Modalidade',tipo:'select',opcoes:['Periódico nacional','Periódico estrangeiro','Livro ou editora','Evento científico','Agência estadual','Agência nacional','Agência internacional'],obrig:1,larg:'half'},
   {id:'pais',label:'País',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'quantidade',label:'Quantidade',tipo:'number',larg:'third'},
   {id:'acessoAberto',label:'Periódico de acesso aberto?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'idNaoSigiloso',label:'Identificador não sigiloso (opcional)',tipo:'text',larg:'full'}
  ]},
 {id:'editorial', bloco:BLOCO_C, titulo:'Atuação editorial',
  desc:'Editor(a)-chefe, associado(a) ou convidado(a), conselho editorial, editor(a) de dossiê, conselho de editora.',
  hint:'Um vínculo por período. Parecer pontual vai em Pareceres; a editoração de um produto (livro, revista) vai em Produção técnica.',
  resumo:['periodico','funcao','inicio'],
  campos:[
   {id:'periodico',label:'Periódico ou editora',tipo:'text',obrig:1,larg:'full'},
   {id:'funcao',label:'Função',tipo:'select',opcoes:['Editor(a)-chefe','Editor(a) associado(a)','Editor(a) convidado(a)','Conselho editorial','Editor(a) de dossiê','Conselho de editora'],obrig:1,larg:'half'},
   {id:'issn',label:'ISSN, ISBN ou link',tipo:'text',larg:'half'},
   {id:'circulacao',label:'Circulação',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'}
  ]},
 {id:'comites', bloco:BLOCO_C, titulo:'Comitês, conselhos e representações acadêmicas', aba:'Comitês e representações',
  desc:'Direção de associação, comitê de agência, conselho científico, comissão de avaliação, representação profissional, comissão acadêmica externa.',
  hint:'Registre a atuação acadêmica efetiva. Atuação em políticas públicas e intervenção social vai em Extensão.',
  resumo:['entidade','tipoCom','inicio'],
  campos:[
   {id:'entidade',label:'Entidade',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCom',label:'Tipo',tipo:'select',opcoes:['Direção de associação','Comitê de agência','Conselho científico','Comissão de avaliação','Representação profissional','Comissão acadêmica externa','Outro'],obrig:1,larg:'half'},
   {id:'funcaoCom',label:'Função',tipo:'text',obrig:1,larg:'half'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'contribuicao',label:'Contribuição',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'premios', bloco:BLOCO_C, titulo:'Prêmios, distinções e reconhecimentos', aba:'Prêmios e distinções',
  desc:'Prêmios recebidos por você ou por trabalho de sua orientação ou coautoria: científico, de livro ou artigo, artístico, de inovação ou extensão; menção honrosa; distinção acadêmica.',
  hint:'Relacione à produção ou atividade premiada. Candidatura não é prêmio.',
  resumo:['premio','concedente','ano'],
  campos:[
   {id:'premio',label:'Nome do prêmio ou distinção',tipo:'text',obrig:1,larg:'full'},
   {id:'categoriaPremio',label:'Categoria',tipo:'select',opcoes:['Prêmio científico','Prêmio de livro ou artigo','Prêmio artístico','Prêmio de inovação ou extensão','Menção honrosa','Distinção acadêmica','Outro'],larg:'half'},
   {id:'concedente',label:'Entidade concedente',tipo:'text',obrig:1,larg:'half'},
   {id:'objeto',label:'Objeto premiado (produção ou atividade)',tipo:'text',larg:'full'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Regional','Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'comprovacao',label:'Comprovação (link ou documento)',tipo:'text',larg:'full'}
  ]},

 /* ---------------- D. Impacto na sociedade ---------------- */
 {id:'divulgacao', bloco:BLOCO_D, titulo:'Palestras, divulgação científica e popularização da ciência', aba:'Palestras e divulgação',
  desc:'Palestras, aulas públicas, entrevistas, artigos na imprensa, podcasts, rádio, TV, videoaulas, redes sociais e outros conteúdos científicos para público amplo.',
  hint:'Aqui entram ações para público não especializado. Conferências e mesas em eventos acadêmicos vão em Eventos.',
  resumo:['titulo','formato','ano'],
  campos:[
   {id:'titulo',label:'Título ou assunto',tipo:'text',obrig:1,larg:'full'},
   {id:'formato',label:'Formato',tipo:'select',opcoes:['Palestra','Aula pública','Entrevista','Artigo na imprensa','Podcast','Rádio','TV','Videoaula','Redes sociais','Outro conteúdo para público amplo'],obrig:1,larg:'half'},
   {id:'canal',label:'Canal ou veículo',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'alcance',label:'Alcance (se disponível)',tipo:'number',larg:'third'},
   {id:'publico',label:'Público-alvo',tipo:'text',larg:'half'},
   {id:'link',label:'Link',tipo:'text',larg:'half'},
   {id:'contribuicao',label:'Contribuição',tipo:'textarea',larg:'full'}
  ]},
 {id:'extensao', bloco:BLOCO_D, titulo:'Ações de extensão, inovação social e inclusão', aba:'Extensão e inclusão',
  desc:'Projetos com comunidades e movimentos; museus, arquivos e patrimônio; assessoria e consultoria; políticas públicas; intervenção social; inovação organizacional; transferência de conhecimento; ações de inclusão e equidade.',
  hint:'Registre o resultado da sua participação. Em ações de inclusão, <b>não informe dados sensíveis dos beneficiários</b>: use o subtipo e o público de forma agregada.',
  resumo:['titulo','tipoExt','inicio'],
  campos:[
   {id:'titulo',label:'Ação',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoExt',label:'Tipo',tipo:'select',grupos:{
     'Extensão e inovação social':['Projeto de extensão','Ação com comunidades','Ação com movimentos sociais','Museus, arquivos e patrimônio','Assessoria','Consultoria','Políticas públicas','Intervenção social','Inovação organizacional','Transferência de conhecimento'],
     'Inclusão e equidade':['Antirracismo','Gênero','Acessibilidade','Inclusão','Diversidade cultural ou epistemológica','Combate à discriminação','Ações de ingresso ou permanência']},obrig:1,larg:'half'},
   {id:'idSigpex',label:'ID SIGPEX (se houver)',tipo:'text',larg:'third'},
   {id:'parceiro',label:'Parceiro',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'alcance',label:'Alcance (pessoas)',tipo:'number',larg:'third'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'cursos', bloco:BLOCO_D, titulo:'Cursos de extensão e formação continuada', aba:'Cursos e formação continuada',
  desc:'Formação de professores da educação básica e de outros profissionais, aperfeiçoamento, oficinas, minicursos, capacitações e cursos para a sociedade.',
  hint:'Distinga a formação de professores dos demais públicos. Se já está no SIGPEX, informe o que ele não tem.',
  resumo:['titulo','tipoCurso','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCurso',label:'Tipo',tipo:'select',opcoes:['Formação de professores da educação básica','Formação de profissionais','Aperfeiçoamento','Oficina','Minicurso','Capacitação','Curso para a sociedade'],obrig:1,larg:'half'},
   {id:'instituicao',label:'Instituição ou rede',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'alcance',label:'Participantes',tipo:'number',larg:'third'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'pais',label:'País (se no exterior)',tipo:'text',larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'cienciaAberta', bloco:BLOCO_D, titulo:'Ações de Ciência Aberta',
  desc:'Compartilhamento de dados, depósito em repositório aberto, acervo digital público, recursos educacionais abertos e disponibilização pública de materiais de pesquisa.',
  hint:'Registre a disponibilização efetiva, respeitando direitos autorais, ética e proteção de dados.',
  resumo:['objeto','tipoCA','ano'],
  campos:[
   {id:'objeto',label:'Objeto disponibilizado',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCA',label:'Tipo',tipo:'select',opcoes:['Compartilhamento de dados','Depósito em repositório aberto','Acervo digital público','Recursos educacionais abertos','Disponibilização pública de materiais de pesquisa'],obrig:1,larg:'half'},
   {id:'repositorio',label:'Repositório',tipo:'text',larg:'half'},
   {id:'link',label:'Link ou identificador (DOI, handle)',tipo:'text',larg:'half'},
   {id:'licenca',label:'Licença',tipo:'text',larg:'third',ajuda:'ex.: CC BY 4.0'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'publico',label:'Público',tipo:'text',larg:'third'},
   {id:'acesso',label:'Condição de acesso',tipo:'select',opcoes:['Aberto','Aberto com embargo','Restrito'],larg:'third'}
  ]},
 {id:'impacto', bloco:BLOCO_D, titulo:'Potenciais casos de impacto na sociedade', aba:'Casos de impacto',
  desc:'Impacto científico, educacional, social, cultural ou artístico, econômico, ambiental, tecnológico, profissional ou em políticas públicas.',
  hint:'São <b>candidatos a caso de impacto</b>: a seleção e a consolidação são do programa. Distinga o impacto observado da expectativa. Um caso pode reunir vários produtos.',
  resumo:['titulo','tipoImpacto','anoOrigem'],
  campos:[
   {id:'titulo',label:'Título do caso',tipo:'text',obrig:1,larg:'full'},
   {id:'produto',label:'Produto ou processo de origem',tipo:'text',larg:'full'},
   {id:'tipoImpacto',label:'Tipo de impacto',tipo:'multi',opcoes:['Científico','Educacional','Social','Cultural/artístico','Econômico','Ambiental','Tecnológico','Profissional','Em políticas públicas'],obrig:1,larg:'full'},
   {id:'anoOrigem',label:'Ano de origem',tipo:'number',obrig:1,larg:'third'},
   {id:'periodo',label:'Período do impacto',tipo:'text',obrig:1,larg:'third',ajuda:'ex.: 2025–2026'},
   {id:'beneficiarios',label:'Beneficiários',tipo:'text',obrig:1,larg:'third'},
   {id:'mudanca',label:'Mudança observada',tipo:'textarea',obrig:1,larg:'full'},
   {id:'vinculo',label:'Vínculo com o programa (linha, projeto, discentes)',tipo:'text',larg:'full'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',maxPal:150,larg:'full'},
   {id:'evidencia',label:'Evidência pública (link)',tipo:'text',obrig:1,larg:'full'}
  ]}
];

/* ATIVIDADES COLETIVAS — cada docente cadastra o que fez e indica o papel; a consolidação do programa
   junta os registros repetidos (mesma categoria, ano, título e início). */
const COLETIVAS = ['producaoBib','producaoTec','teses','formacao','internacional','convenios','solidariedade','projetos','eventos','premios','divulgacao','extensao','cursos','cienciaAberta','impacto'];
const PAPEIS = {
  producaoBib:['Autor(a)','Coautor(a)','Organizador(a)','Tradutor(a)'],
  producaoTec:['Autor(a) principal','Coautor(a)','Curador(a)','Participante'],
  teses:['Orientador(a)','Coorientador(a)'],
  formacao:['Responsável','Orientador(a)','Coordenador(a)','Supervisor(a)','Participante'],
  internacional:['Coordenador(a) ou responsável','Participante','Orientador(a) ou supervisor(a)'],
  eventos:['Organização','Comissão científica','Coordenação de simpósio temático','Conferência','Mesa-redonda','Apresentação de trabalho','Participação (ouvinte)'],
  premios:['Premiado(a)','Orientador(a) do trabalho premiado','Coautor(a) do trabalho premiado'],
  cursos:['Coordenador(a)','Ministrante'],
  impacto:['Coordenador(a) ou responsável','Participante']
};
const PAPEL_CURTO_AREA = {'Autor(a)':'autor','Coautor(a)':'coautor','Organizador(a)':'org.','Tradutor(a)':'trad.','Autor(a) principal':'autor','Curador(a)':'curador','Responsável':'resp.','Supervisor(a)':'superv.',
  'Coordenador(a) ou responsável':'coord.','Orientador(a) ou supervisor(a)':'orient.','Organização':'org.','Comissão científica':'com. científica','Coordenação de simpósio temático':'coord. simpósio','Conferência':'conferência',
  'Mesa-redonda':'mesa','Apresentação de trabalho':'apresentação','Participação (ouvinte)':'ouvinte','Premiado(a)':'premiado','Orientador(a) do trabalho premiado':'orient.','Coautor(a) do trabalho premiado':'coautor','Ministrante':'ministrante'};
/* Categorias cujos itens podem continuar valendo no ano seguinte */
const CONTINUAM = ['formacao','internacional','convenios','solidariedade','projetos','editorial','comites','extensao'];
/* O que o docente NÃO cadastra */
const FONTES = [
  '<b>Disciplinas oferecidas pelo seu programa, orientações e bancas internas</b>: CAPG/secretaria',
  '<b>Estratos Qualis e indicadores de produção</b>: calculados pelo programa'
];
const NAO_CADASTRAR = 'as disciplinas oferecidas pelo seu programa, orientações e bancas internas (CAPG), nem os estratos Qualis e indicadores, que o programa calcula';

/* INTERNACIONALIZAÇÃO NO PAINEL DO PROGRAMA — junta as atividades internacionais de todos os cards
   nas 4 dimensões da aba "Internacionalização". classificar() devolve o(s) tipo(s) da aba ou null. */
const ehExterior = v => !!v && !/^(brasil|brazil|br)$/i.test(String(v).trim());
const INTERNACIONALIZACAO = {
  titulo: 'Internacionalização (Filosofia e História, item 3.1.1)',
  dimensoes: INTERNACIONAL,
  classificar(c, it){
    const intl = v => v==='Internacional';
    switch(c){
      case 'internacional': return it.subtipo;
      case 'producaoBib': {
        const t = [], fora = ehExterior(it.paisPub);
        if(fora){
          if(it.tipoProd==='Artigo') t.push('Artigo em periódico sediado no exterior');
          else if(it.tipoProd==='Livro autoral' || it.tipoProd==='Livro didático') t.push('Livro autoral publicado no exterior');
          else if(it.tipoProd==='Organização de coletânea') t.push('Organização de coletânea publicada no exterior');
          else if(it.tipoProd==='Capítulo de livro') t.push('Capítulo de livro publicado no exterior');
        }
        if(it.idioma && it.idioma!=='Português') t.push('Publicação em língua estrangeira, no Brasil ou no exterior');
        if((it.coautoria||[]).includes('Pesquisador(es) de instituição estrangeira') || ehExterior(it.paisExt)) t.push('Produção em coautoria com pesquisador de instituição estrangeira');
        return t; }
      case 'producaoTec': return intl(it.circulacao) || ehExterior(it.paisExt) ? 'Produto técnico ou artístico de circulação internacional' : null;
      case 'eventos':
        if(!(intl(it.abrangencia) || ehExterior(it.pais))) return null;
        if(/^organiza|comiss|simp[oó]sio/i.test(it.papel||'')) return 'Organização de evento internacional ou coordenação de simpósio temático';
        if(/confer|mesa/i.test(it.papel||'')) return 'Curso ou conferência ministrada a convite internacional';
        if(/apresenta/i.test(it.papel||'')) return 'Apresentação de trabalho em evento internacional no Brasil ou exterior';
        return null;
      case 'cursos': return intl(it.abrangencia) || ehExterior(it.pais) ? 'Curso ou conferência ministrada a convite internacional' : null;
      case 'pareceres': return /estrangeiro|internacional/i.test(it.modalidade||'') || ehExterior(it.pais) ? 'Parecer ad hoc para periódico, agência ou entidade internacional' : null;
      case 'editorial': return intl(it.circulacao) || ehExterior(it.pais) ? 'Atuação em edição ou conselho editorial internacional' : null;
      case 'comites': return intl(it.abrangencia) || ehExterior(it.paisExt) ? 'Participação em comitê ou direção de sociedade científica internacional' : null;
      case 'premios': return intl(it.ambito) || ehExterior(it.paisExt) ? 'Prêmio ou reconhecimento internacional' : null;
      case 'convenios':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        return it.natureza==='Rede' ? 'Participação ou coordenação de rede internacional de pesquisa' : 'Participação efetiva em acordo ou convênio internacional';
      case 'projetos':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        if(it.tipoApoio==='Aprovação em edital') return 'Submissão ou aprovação de proposta em edital internacional';
        if(/Capta|Patroc|Bolsa/i.test(it.tipoApoio||'')) return 'Obtenção de financiamento internacional';
        return 'Participação ou coordenação de projeto de pesquisa internacional';
    }
    return null;
  },
  pais: it => [it.pais, it.paisPub, it.paisExt].find(ehExterior) || ''
};
/* Valores em R$ que o painel do docente soma por ano (null = sem esse indicador) */
const RECURSOS = {cat:'projetos', campo:'valor', rotulo:'Recursos em projetos'};

/* EXEMPLO — docente fictício (anos-base 2025 e 2026) */
const EXEMPLO_NOME = 'Docente Exemplo (simulação)', EXEMPLO_PROG = 'PPGEX – Programa Fictício de Exemplo';
const EXEMPLO = {
 producaoBib:[{titulo:'Memória e arquivo: ensaio fictício', tipoProd:'Livro autoral', ano:2026, doi:'978-00-00000-00-0', veiculo:'Editora Fictícia', idioma:'Português', autores:'Docente Exemplo', coautoria:[], projeto:'Linha fictícia de pesquisa', destaque:'Sim', justDestaque:'Síntese de dez anos de pesquisa em arquivos regionais.'}],
 producaoTec:[{titulo:'Exposição fictícia "Vozes do arquivo"', tipoTec:'Exposição', ano:2026, data:'2026-08-10', autores:'Docente Exemplo; Ana Teste da Silva', local:'Museu Fictício de Florianópolis', circulacao:'Regional', alcance:2500, relacao:'Resultado do projeto de pesquisa sobre memória local.', evidencia:'https://catalogo.exemplo/vozes', destaque:'Não'}],
 teses:[{titulo:'Tese fictícia sobre circulação de ideias', nivel:'Doutorado', ano:2026, discente:'Ana Teste da Silva', link:'https://repositorio.exemplo/tese', contribuicao:['Contribuição científica','Inovação'], justificativa:'Uso inédito de correspondências digitalizadas.'}],
 formacao:[{descricao:'História Contemporânea (fictícia)', tipoForm:'Docência na graduação', curso:'Licenciatura (fictícia)', inicio:'2026-03-01', fim:'2026-07-15', carga:72}],
 internacional:[{titulo:'Estágio de pesquisa na Universidade de Lisboa', subtipo:'Estágio de pesquisa docente no exterior', instituicao:'Universidade de Lisboa', pais:'Portugal', inicio:'2026-01-10', fim:'2026-02-20', financiamento:'Agência fictícia', resultados:'Levantamento em arquivos e artigo em preparação.'}],
 convenios:[{titulo:'Rede fictícia de estudos sobre patrimônio', natureza:'Rede', parceiro:'Universidade Fictícia do Sul', ambito:'Nacional', inicio:'2025-03-01', fim:'2028-02-28', atividades:'Coordenação do eixo de arquivos.'}],
 solidariedade:[{instituicao:'Universidade Federal Fictícia do Norte – PPG em Exemplo', modalidade:'PROCAD', inicio:'2026-03-01', fim:'2029-02-28', carater:'Coorientação e seminário metodológico para programa em consolidação.', resultados:'2 coorientações iniciadas.'}],
 projetos:[{titulo:'Arquivos digitais de memória local (fictício)', tipoApoio:'Projeto financiado', agencia:'Agência Fictícia de Fomento', edital:'Chamada Universal (fictícia)', ambito:'Nacional', inicio:'2026-03-01', fim:'2028-02-28', valor:80000}],
 eventos:[{evento:'Colóquio Fictício de História', tipoEv:'Colóquio', instituicao:'UFSC', tituloTrab:'Mesa sobre arquivos e memória', ano:2026, inicio:'2026-09-15', abrangencia:'Nacional', modalidade:'Presencial'}],
 pareceres:[{veiculo:'Revista Fictícia de Estudos Históricos', modalidade:'Periódico nacional', ano:2026, quantidade:3, acessoAberto:'Sim'}],
 editorial:[{periodico:'Revista Fictícia de Humanidades', funcao:'Conselho editorial', issn:'0000-0000', circulacao:'Nacional', pais:'Brasil', inicio:'2025-01-01'}],
 comites:[{entidade:'Associação Fictícia de Historiadores', tipoCom:'Direção de associação', funcaoCom:'Secretário(a)', abrangencia:'Nacional', inicio:'2025-06-01', contribuicao:'Organização do encontro bienal.'}],
 premios:[{premio:'Prêmio fictício de melhor livro', categoriaPremio:'Prêmio de livro ou artigo', concedente:'Associação Fictícia de Historiadores', objeto:'Memória e arquivo: ensaio fictício', ano:2026, ambito:'Nacional'}],
 divulgacao:[{titulo:'Entrevista sobre patrimônio da cidade', formato:'Entrevista', canal:'Rádio Universitária (fictícia)', ano:2026, data:'2026-05-12', alcance:5000, publico:'Público geral'}],
 extensao:[{titulo:'Oficinas de memória com comunidades quilombolas (fictício)', tipoExt:'Ação com comunidades', idSigpex:'000001', parceiro:'Associação comunitária fictícia', publico:'Moradores da comunidade', inicio:'2026-03-01', fim:'2026-11-30', alcance:80, resultados:'Acervo de 40 entrevistas devolvido à comunidade.'}],
 cursos:[{titulo:'Formação fictícia de professores em fontes históricas', tipoCurso:'Formação de professores da educação básica', instituicao:'Rede municipal fictícia', publico:'Professores de História', ano:2026, inicio:'2026-06-08', carga:20, alcance:45, abrangencia:'Local'}],
 cienciaAberta:[{objeto:'Acervo digital de cartas do século XIX (fictício)', tipoCA:'Acervo digital público', repositorio:'Repositório Institucional (fictício)', link:'https://repositorio.exemplo/acervo', licenca:'CC BY 4.0', ano:2026, publico:'Pesquisadores e professores', acesso:'Aberto'}],
 impacto:[{titulo:'Fontes históricas na rede municipal (fictício)', produto:'Formação de professores e acervo digital', tipoImpacto:['Educacional','Cultural/artístico'], anoOrigem:2024, periodo:'2025–2026', beneficiarios:'Professores e estudantes da rede municipal', mudanca:'O acervo passou a ser usado no currículo de História do município.', vinculo:'Linha fictícia; 3 discentes', justificativa:'Adoção formal pela secretaria municipal.', evidencia:'https://exemplo/portaria'}]
};
const CONTAGEM_EXEMPLO = {
  2025:{producaoBib:3, producaoTec:1, teses:1, formacao:2, internacional:1, convenios:1, solidariedade:0, projetos:1, eventos:2, pareceres:1, editorial:1, comites:1, premios:0, divulgacao:1, extensao:1, cursos:1, cienciaAberta:1, impacto:0},
  2026:{producaoBib:5, producaoTec:1, teses:1, formacao:3, internacional:2, convenios:1, solidariedade:1, projetos:2, eventos:3, pareceres:2, editorial:1, comites:1, premios:1, divulgacao:2, extensao:2, cursos:1, cienciaAberta:1, impacto:1}
};
const VARIA_EXEMPLO = {
  producaoBib:{titulo:['Memória e arquivo: ensaio fictício','Archives and memory in southern Brazil (fictício)','Capítulo fictício sobre imprensa operária','Resenha fictícia de obra recente','Tradução fictícia de ensaio francês'],
    tipoProd:['Livro autoral','Artigo','Capítulo de livro','Resenha','Tradução'], idioma:['Português','Inglês','Português','Português','Português'],
    paisPub:['','Reino Unido','','',''], coautoria:[[],['Pesquisador(es) de instituição estrangeira'],['Discente(s)'],[],[]], paisExt:['','Reino Unido','','',''], destaque:['Sim','Não','Não','Não','Não']},
  formacao:{descricao:['História Contemporânea (fictícia)','TCC fictício sobre imprensa local','PIBID fictício de História'], tipoForm:['Docência na graduação','Orientação de TCC','Orientação ou coordenação de PIBID']},
  internacional:{titulo:['Estágio de pesquisa na Universidade de Lisboa','Coorientação de doutoranda argentina (fictício)'], subtipo:['Estágio de pesquisa docente no exterior','Orientação, coorientação ou supervisão de estudante estrangeiro ou no exterior'], pais:['Portugal','Argentina'], instituicao:['Universidade de Lisboa','Universidad de Buenos Aires']},
  projetos:{titulo:['Arquivos digitais de memória local (fictício)','Rede ibero-americana de arquivos (fictício)'], valor:[80000,40000], ambito:['Nacional','Internacional'], paisExt:['','Espanha'], tipoApoio:['Projeto financiado','Aprovação em edital']},
  eventos:{evento:['Colóquio Fictício de História','Congresso Internacional Fictício de Humanidades','Seminário Fictício de Arquivos'], abrangencia:['Nacional','Internacional','Regional'], pais:['','Portugal','']},
  pareceres:{veiculo:['Revista Fictícia de Estudos Históricos','Fictional Journal of History'], modalidade:['Periódico nacional','Periódico estrangeiro'], pais:['','Estados Unidos']},
  divulgacao:{titulo:['Entrevista sobre patrimônio da cidade','Podcast fictício sobre história local'], formato:['Entrevista','Podcast']},
  extensao:{titulo:['Oficinas de memória com comunidades quilombolas (fictício)','Ação fictícia de acessibilidade em museu'], tipoExt:['Ação com comunidades','Acessibilidade']}
};
function AJUSTE_EXEMPLO(c, it, ano, i){ if(c.id==='projetos' && ano===2025) it.valor = 50000; }
