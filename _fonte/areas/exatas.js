/* =====================================================================
   CONFIGURAÇÃO — edite apenas este bloco
   Uma página por área. Esta é a de Exatas, Tecnológicas e Multidisciplinar (programas acadêmicos).
   Categorias e campos: planilha "Menu-base de coleta docente — Exatas, Tecnológicas e Multidisciplinar"
   (base: ficha Interdisciplinar, cotejada com Química, Engenharias III e Computação).
   ===================================================================== */
const CONFIG = {
  area: 'exatas',                                 // identifica a área nos arquivos gerados
  titulo: 'Sistema Coleta Exatas, Tecnológicas e Multidisciplinar',
  complemento: '(acadêmico)',                     // aparece ao lado do título, em fonte menor
  subtitulo: 'Pró-Reitoria de Pós-Graduação – UFSC',
  colegio: 'Colégio de Ciências Exatas, Tecnológicas e Multidisciplinar',
  modalidade: 'Programas acadêmicos',
  quadrienio: '2025–2028',
  anos: [2025, 2026, 2027, 2028],
  anoPadrao: 2026,
  prazo: '',              // ex.: '15/12/2026' (aparece no topo; '' oculta)
  emailDestino: '',       // deixe '' : cada docente envia à secretaria do seu programa
  programas: [],
  vinculos: ['Permanente','Colaborador','Visitante'],   // vínculo do docente com o programa (campo obrigatório)          // sugestões ao digitar o programa. Vazia = texto livre
  // Senha do painel do programa: '' = sem senha (abre direto).
  senhaHash: '',
  // Paleta da página: cinza grafite e amarelo
  cores: {
    marca:'#3E4A56',      // títulos
    pri:'#37424D',        // botões e links (contraste AA com branco)
    'pri-2':'#F1F2F3',    // fundos de destaque
    'borda-azul':'#C3C9CF',
    broto:'#F5C518',      // amarelo: fim da faixa e borda dos avisos
    salvia:'#7D868F',     // transição da faixa
    destaque:'#F5C518',   // amarelo: card aberto e linha dos blocos
    'warn-2':'#FFF6D1', warn:'#5E4A00',   // avisos dentro dos cards (fundo amarelo-claro)
    bg:'#F4F5F6', line:'#DCE0E4'
  },
  proposito: 'Ela reúne, num só lugar, as atividades dos docentes que os programas acadêmicos do Colégio de Ciências Exatas, Tecnológicas e Multidisciplinar precisam para a Plataforma Sucupira da CAPES: 18 categorias em quatro blocos (formação e produção; pesquisa e cooperação; inserção acadêmica; impacto na sociedade). As seleções finais de destaques, casos de transferência e casos de impacto são do programa.'
};

/* =====================================================================
   CATEGORIAS — planilha da PROPG (18 categorias em 4 blocos)
   tipo: text | textarea | number | date | year | select | radio | multi | pessoas
   larg: full | half | third · grupos: {Grupo:[opções]} mostra a lista agrupada
   ===================================================================== */
const BLOCO_A = 'A. Formação e produção', BLOCO_B = 'B. Pesquisa e cooperação', BLOCO_C = 'C. Inserção acadêmica', BLOCO_D = 'D. Impacto na sociedade';
const SIM_NAO = ['Sim','Não'];
const ABRANG = ['Local','Regional','Nacional','Internacional'];
const COAUTORIA = ['Outro(s) docente(s) do programa','Discente(s)','Egresso(s)','Pesquisador(es) de outra instituição do Brasil','Pesquisador(es) de instituição estrangeira'];
const destaqueCampos = [
  {id:'destaque',label:'Indicar como potencial destaque?',tipo:'radio',opcoes:SIM_NAO,larg:'half',ajuda:'até 4 produtos por docente no quadriênio; a escolha final é do programa'},
  {id:'justDestaque',label:'Justificativa do destaque (se indicado)',tipo:'textarea',maxPal:150,larg:'full'}
];
const INTERNACIONAL = {
  'Mobilidade': ['Atuação como visitante em IES, centro de pesquisa ou organização estrangeira','Estágio pós-doutoral no exterior','Recepção de docente ou pesquisador estrangeiro (inclusive do setor produtivo)','Orientação ou supervisão de intercâmbio discente','Orientação ou coorientação de estudante estrangeiro','Orientação em cotutela ou dupla titulação internacional','Participação em banca acadêmica no exterior','Banca no programa com examinador de instituição estrangeira','Participação em evento técnico-científico internacional','Conferência ou palestra ministrada no exterior','Organização de evento internacional'],
  'Cooperação e redes': ['Intercâmbio com cooperação ou fomento recíproco','Coordenação ou participação em projeto internacional','Rede de pesquisa ou acordo internacional com reciprocidade','Parceria com empresa ou organização governamental/não governamental estrangeira'],
  'Produção intelectual': ['Produção bibliográfica em coautoria com pesquisador de instituição estrangeira','Produto técnico-tecnológico ou artístico-cultural em cooperação internacional','Publicação em periódico de inserção ou impacto internacional','Livro ou capítulo publicado internacionalmente'],
  'Institucionalidade e reconhecimento': ['Submissão ou aprovação de edital internacional','Captação de financiamento internacional para a pós-graduação','Prêmio ou reconhecimento internacional','Atuação em editoria ou corpo editorial de circulação internacional','Revisão de publicação internacional','Participação em diretoria ou comitê internacional']
};
/* Tipos que só existem no card de Internacionalização (o resto vem marcado nos outros cards) */
const INTL_CARD = ['Atuação como visitante em IES, centro de pesquisa ou organização estrangeira','Estágio pós-doutoral no exterior','Recepção de docente ou pesquisador estrangeiro (inclusive do setor produtivo)','Orientação ou supervisão de intercâmbio discente','Orientação ou coorientação de estudante estrangeiro','Orientação em cotutela ou dupla titulação internacional','Intercâmbio com cooperação ou fomento recíproco'];
const CATEGORIAS = [
 /* ---------------- A. Formação e produção ---------------- */
 {id:'producaoBib', bloco:BLOCO_A, titulo:'Produção bibliográfica e potenciais destaques', aba:'Produção bibliográfica',
  desc:'Artigos, livros, capítulos, verbetes, trabalhos completos em anais e outros tipos da área.',
  hint:'Distinga autoria e coautoria com docentes, discentes e egressos. Trabalhos em anais podem ser informados, mas não entram automaticamente no indicador de produção da área Interdisciplinar: o programa decide. Os estratos (Qualis) e os indicadores são calculados pelo programa; não é preciso informar.',
  resumo:['titulo','tipoProd','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoProd',label:'Tipo',tipo:'select',opcoes:['Artigo em periódico','Livro','Capítulo de livro','Verbete','Trabalho completo em anais','Outro tipo da área'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'doi',label:'DOI ou ISBN',tipo:'text',larg:'third'},
   {id:'veiculo',label:'Veículo (periódico, editora ou evento)',tipo:'text',larg:'half'},
   {id:'linha',label:'Linha ou projeto',tipo:'text',larg:'half'},
   {id:'autores',label:'Autores, na ordem de autoria',tipo:'text',larg:'full'},
   {id:'coautoria',label:'Coautoria com',tipo:'multi',opcoes:COAUTORIA,larg:'full'},
   {id:'circulacao',label:'Circulação do veículo',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third',ajuda:'periódico, editora ou livro de inserção internacional'},
   {id:'paisExt',label:'País da instituição estrangeira',tipo:'text',larg:'third',ajuda:'se houver coautor do exterior'},
   ...destaqueCampos
  ]},
 {id:'producaoTec', bloco:BLOCO_A, titulo:'Produção técnica, tecnológica, artística e cultural', aba:'Produção técnica e artística',
  desc:'Patentes, software, protótipos, processos, bases de dados, protocolos, relatórios, material didático, tecnologia social e produção artística/cultural (se pertinente).',
  hint:'Apresentação de trabalho em evento não é produção técnica (cadastre em Eventos). Mudança de situação da mesma patente (depósito, concessão, licenciamento) não é um produto novo: edite o item já cadastrado.',
  resumo:['titulo','tipoTec','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoTec',label:'Tipo',tipo:'select',opcoes:['Patente','Software ou aplicativo','Protótipo','Processo ou material','Desenho industrial','Cultivar','Base de dados','Carta, mapa ou similar','Protocolo','Metodologia','Relatório técnico','Material didático','Tecnologia social','Produção artística ou cultural','Outro'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data (depósito, registro ou lançamento)',tipo:'date',larg:'third'},
   {id:'autores',label:'Autoria',tipo:'text',larg:'full'},
   {id:'registro',label:'Registro (nº INPI, registro de software etc.)',tipo:'text',larg:'third'},
   {id:'situacao',label:'Situação',tipo:'select',opcoes:['Em desenvolvimento','Depositado','Concedido ou registrado','Licenciado','Publicado ou disponibilizado','Outra'],larg:'third'},
   {id:'titular',label:'Instituição titular',tipo:'text',larg:'third'},
   {id:'coopIntl',label:'Em cooperação internacional?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'paisExt',label:'País do parceiro estrangeiro',tipo:'text',larg:'third'},
   {id:'maturidade',label:'Maturidade',tipo:'select',opcoes:['Ideia ou conceito','Em desenvolvimento','Protótipo','Validado','Em uso'],larg:'third'},
   {id:'novidade',label:'Novidade ou melhoria',tipo:'textarea',larg:'full'},
   {id:'aplicacao',label:'Aplicação',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'},
   ...destaqueCampos
  ]},
 {id:'teses', bloco:BLOCO_A, titulo:'Teses e dissertações orientadas com potencial de destaque', aba:'Teses e dissertações',
  desc:'Indique teses ou dissertações que você orientou e que se destacam por relevância científica, interdisciplinaridade, contribuição tecnológica ou social, prêmio ou reconhecimento.',
  hint:'Apenas trabalhos que você orientou ou coorientou. A seleção das melhores defesas (5%, mínimo de 5) é do programa, não de cada docente.',
  resumo:['titulo','nivel','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'nivel',label:'Nível',tipo:'select',opcoes:['Mestrado','Doutorado'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano da defesa',tipo:'year',obrig:1,larg:'third'},
   {id:'discente',label:'Discente',tipo:'text',larg:'half'},
   {id:'linha',label:'Linha ou projeto integrador',tipo:'text',larg:'half'},
   {id:'contribuicao',label:'Contribuição',tipo:'multi',opcoes:['Relevância científica','Interdisciplinaridade','Contribuição tecnológica','Contribuição social','Prêmio ou reconhecimento'],larg:'full'},
   {id:'bancaExterna',label:'Membros externos da banca (instituição)',tipo:'text',larg:'half'},
   {id:'link',label:'DOI ou link do repositório',tipo:'text',larg:'half'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',obrig:1,maxPal:150,larg:'full'}
  ]},
 {id:'formacao', bloco:BLOCO_A, titulo:'Formação, integração com graduação e docência compartilhada', aba:'Formação e graduação',
  desc:'Docência e orientação na graduação (TCC, IC/IT, extensão, estágio), disciplinas compartilhadas na pós-graduação e coorientação interdisciplinar.',
  hint:'<b>Não cadastre as disciplinas oferecidas pelo seu programa</b>: elas vêm do CAPG. Registre a sua colaboração efetiva.',
  resumo:['descricao','tipoForm','inicio'],
  campos:[
   {id:'descricao',label:'Disciplina, projeto ou título do trabalho',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoForm',label:'Atividade',tipo:'select',opcoes:['Docência na graduação','Orientação de TCC','Orientação de IC/IT (PIBIC/PIBITI)','Orientação de bolsista de extensão','Supervisão de estágio','Disciplina compartilhada na pós-graduação','Coorientação interdisciplinar','Outra'],obrig:1,larg:'half'},
   {id:'curso',label:'Curso',tipo:'text',larg:'half'},
   {id:'orientando',label:'Orientando(a), quando houver',tipo:'text',larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'parceiros',label:'Docentes parceiros',tipo:'text',larg:'half'},
   {id:'areaFormacao',label:'Área de formação dos parceiros',tipo:'text',larg:'half'}
  ]},

 /* ---------------- B. Pesquisa e cooperação ---------------- */
 {id:'internacional', bloco:BLOCO_B, titulo:'Internacionalização: mobilidade e intercâmbio', aba:'Mobilidade internacional',
  desc:'Mobilidade e intercâmbio internacionais com a sua participação efetiva: visita ou pós-doutorado no exterior, recepção de estrangeiros, orientação de estudante estrangeiro, intercâmbio discente, cotutela e dupla titulação, intercâmbio com fomento recíproco.',
  hint:'<b>O resto da internacionalização não é cadastrado aqui</b>: marque no próprio card da atividade (coautoria estrangeira em Produção bibliográfica, cooperação internacional em Produção técnica, eventos e bancas no exterior, acordos e projetos internacionais, prêmios, editoria e comitês internacionais). O painel do programa junta tudo nas quatro dimensões da ficha. Idioma estrangeiro sozinho não é cooperação internacional.',
  resumo:['titulo','subtipo','inicio'],
  campos:[
   {id:'titulo',label:'Título ou descrição (instituição, programa de intercâmbio, estudante…)',tipo:'text',obrig:1,larg:'full'},
   {id:'subtipo',label:'Tipo',tipo:'select',opcoes:INTL_CARD,obrig:1,larg:'full'},
   {id:'instituicao',label:'Instituição estrangeira',tipo:'text',larg:'half'},
   {id:'pais',label:'País',tipo:'text',obrig:1,larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'nivel',label:'Nível do estudante (se houver)',tipo:'select',opcoes:['Mestrado','Doutorado','Pós-doutorado','Graduação'],larg:'third'},
   {id:'financiamento',label:'Financiamento (agência)',tipo:'text',larg:'third'},
   {id:'reciprocidade',label:'Há reciprocidade?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'convenios', bloco:BLOCO_B, titulo:'Convênios, acordos e redes de pesquisa', aba:'Convênios e redes',
  desc:'Convênios nacionais e internacionais, redes e consórcios, colaboração com empresas, governo, ONGs e comunidades, projetos cooperativos.',
  hint:'Registre as suas ações no acordo, não o cadastro institucional do convênio.',
  resumo:['titulo','natureza','inicio'],
  campos:[
   {id:'titulo',label:'Título do convênio, acordo ou rede',tipo:'text',obrig:1,larg:'full'},
   {id:'natureza',label:'Natureza',tipo:'select',opcoes:['Convênio','Acordo de cooperação','Rede ou consórcio','Colaboração universidade-empresa','Parceria público-privada','Colaboração com governo','Colaboração com ONG ou comunidade','Projeto cooperativo','Outra'],obrig:1,larg:'half'},
   {id:'parceiro',label:'Parceiro',tipo:'text',obrig:1,larg:'half'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País do parceiro (se internacional)',tipo:'text',larg:'third'},
   {id:'idAcordo',label:'Nº ou ID do acordo',tipo:'text',larg:'third'},
   {id:'reciprocidade',label:'Há reciprocidade?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'inicio',label:'Início da vigência',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim da vigência',tipo:'date',larg:'third'},
   {id:'atividades',label:'Suas atividades e resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'solidariedade', bloco:BLOCO_B, titulo:'Mobilidade nacional, solidariedade e interiorização', aba:'Solidariedade e mobilidade',
  desc:'Docência visitante, pós-doutorado no Brasil, missões, colaboração com programas em consolidação, MINTER/DINTER, PROCAD, nucleação, interiorização e apoio a IES emergentes.',
  hint:'Inclua só ações com beneficiário identificável e com a sua mobilidade ou intervenção.',
  resumo:['instituicao','tipoSol','inicio'],
  campos:[
   {id:'instituicao',label:'Instituição ou programa beneficiado',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoSol',label:'Tipo',tipo:'select',opcoes:['Docência visitante','Pós-doutorado no Brasil','Missão','Recepção de visitante','Colaboração com PPG em consolidação','MINTER','DINTER','PROCAD','Nucleação','Interiorização','Apoio a IES emergente','Outro'],obrig:1,larg:'half'},
   {id:'regiao',label:'Região',tipo:'select',opcoes:['Norte','Nordeste','Centro-Oeste','Sudeste','Sul'],larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'objetivo',label:'Objetivo e sua contribuição',tipo:'textarea',larg:'full'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'projetos', bloco:BLOCO_B, titulo:'Projetos integradores, fomento e captação de recursos', aba:'Projetos e fomento',
  desc:'Coordenação ou participação em projetos, projetos interdisciplinares e em rede, editais submetidos e aprovados, bolsas PQ/DT, apoio de agências e empresas, recursos para infraestrutura.',
  hint:'Projetos já cadastrados no SIGPEX: informe o ID e preencha só o que o SIGPEX não tem (papel, parceiros, participação discente, resultados). O valor é do projeto: se outros docentes também o cadastrarem, a consolidação conta uma vez.',
  resumo:['titulo','tipoProj','inicio'],
  campos:[
   {id:'titulo',label:'Título do projeto',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoProj',label:'Tipo',tipo:'select',opcoes:['Projeto de pesquisa','Projeto interdisciplinar','Projeto em rede','Edital submetido','Bolsa de produtividade (PQ/DT)','Apoio de agência de fomento','Apoio de empresa','Recursos para infraestrutura de pesquisa','Outro'],obrig:1,larg:'half'},
   {id:'idProjeto',label:'ID do projeto (SIGPEX ou agência)',tipo:'text',larg:'third'},
   {id:'agencia',label:'Agência ou empresa',tipo:'text',larg:'half'},
   {id:'edital',label:'Edital',tipo:'text',larg:'half'},
   {id:'situacao',label:'Situação',tipo:'select',opcoes:['Submetido','Aprovado','Em andamento','Concluído','Não aprovado'],larg:'third'},
   {id:'ambito',label:'Âmbito (agência ou parceria)',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'linha',label:'Linha de pesquisa',tipo:'text',larg:'half'},
   {id:'areasParceiros',label:'Áreas dos parceiros',tipo:'text',larg:'half'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'valor',label:'Valor do projeto (R$)',tipo:'number',passo:'0.01',larg:'third',ajuda:'se pertinente'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'}
  ]},

 /* ---------------- C. Inserção acadêmica ---------------- */
 {id:'eventos', bloco:BLOCO_C, titulo:'Organização e participação em eventos técnico-científicos', aba:'Eventos',
  desc:'Congressos, simpósios, workshops: organização, comissão científica, palestra ou conferência, apresentação de trabalho e participação.',
  hint:'Escolha o seu papel no evento (organização, palestra, apresentação ou presença). Apresentação de trabalho é cadastrada aqui, não como produção técnica.',
  resumo:['evento','ano','abrangencia'],
  campos:[
   {id:'evento',label:'Nome do evento',tipo:'text',obrig:1,larg:'full'},
   {id:'tituloTrab',label:'Título da palestra ou do trabalho (se houver)',tipo:'text',larg:'full'},
   {id:'instituicao',label:'Instituição promotora',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Data',tipo:'date',larg:'third'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'pareceres', bloco:BLOCO_C, titulo:'Pareceres, avaliações e bancas externas', aba:'Pareceres e bancas',
  desc:'Revisão de artigos, avaliação de projetos e editais, pareceres técnicos, bancas de mestrado e doutorado em outras instituições ou no exterior, convite a examinador estrangeiro.',
  hint:'<b>Não informe conteúdo sigiloso.</b> Para revisões de artigos, pode agrupar por periódico e informar a quantidade. Atuação editorial (editor, corpo editorial) vai no card próprio.',
  resumo:['entidade','tipoPar','ano'],
  campos:[
   {id:'entidade',label:'Entidade (periódico, agência, instituição)',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoPar',label:'Tipo',tipo:'select',opcoes:['Revisão de artigo','Avaliação de projeto ou edital','Parecer técnico','Banca de mestrado externa','Banca de doutorado externa','Banca no exterior','Banca no programa com examinador estrangeiro','Outro'],obrig:1,larg:'half'},
   {id:'papelPar',label:'Papel',tipo:'select',opcoes:['Revisor(a)','Avaliador(a)','Parecerista','Membro de banca','Presidente de banca','Outro'],larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'quantidade',label:'Quantidade',tipo:'number',larg:'third'},
   {id:'idNaoSigiloso',label:'Identificação não sigilosa (opcional)',tipo:'text',larg:'half'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'half'}
  ]},
 {id:'editorial', bloco:BLOCO_C, titulo:'Atuação editorial',
  desc:'Editor(a)-chefe, associado(a) ou convidado(a), membro de corpo editorial, edição de número ou dossiê.',
  hint:'Uma função por período. Revisão pontual de artigo vai em Pareceres.',
  resumo:['periodico','funcao','inicio'],
  campos:[
   {id:'periodico',label:'Periódico ou editora',tipo:'text',obrig:1,larg:'full'},
   {id:'funcao',label:'Função',tipo:'select',opcoes:['Editor(a)-chefe','Editor(a) associado(a)','Editor(a) convidado(a)','Membro de corpo editorial','Edição de número ou dossiê'],obrig:1,larg:'half'},
   {id:'circulacao',label:'Circulação',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third'},
   {id:'issn',label:'ISSN ou link',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'}
  ]},
 {id:'comites', bloco:BLOCO_C, titulo:'Comitês, comissões e representações',
  desc:'Comitês de agências de fomento, conselhos científicos ou profissionais, comissões de avaliação, diretorias de associações e academias, representações nacionais e internacionais.',
  hint:'Registre a função efetiva, não apenas a filiação.',
  resumo:['entidade','tipoCom','inicio'],
  campos:[
   {id:'entidade',label:'Entidade',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCom',label:'Tipo',tipo:'select',opcoes:['Comitê de agência de fomento','Conselho científico ou profissional','Comissão de avaliação','Diretoria de associação ou academia','Representação nacional','Representação internacional','Outro'],obrig:1,larg:'half'},
   {id:'funcaoCom',label:'Função',tipo:'text',obrig:1,larg:'half'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'contribuicao',label:'Contribuição',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'premios', bloco:BLOCO_C, titulo:'Prêmios, distinções e reconhecimentos', aba:'Prêmios e distinções',
  desc:'Prêmios científicos, tecnológicos ou de inovação, prêmio de trabalho orientado, melhor artigo, menção honrosa, distinção profissional.',
  hint:'Relacione ao produto ou atividade premiada. Candidatura não é prêmio.',
  resumo:['premio','concedente','ano'],
  campos:[
   {id:'premio',label:'Nome do prêmio ou distinção',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoPremio',label:'Tipo',tipo:'select',opcoes:['Prêmio científico','Prêmio tecnológico ou de inovação','Prêmio de trabalho orientado','Melhor artigo','Menção honrosa','Distinção profissional','Outro'],larg:'half'},
   {id:'concedente',label:'Instituição que concedeu',tipo:'text',obrig:1,larg:'half'},
   {id:'objeto',label:'Objeto premiado (produto, trabalho ou atividade)',tipo:'text',larg:'full'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Regional','Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},

 /* ---------------- D. Impacto na sociedade ---------------- */
 {id:'divulgacao', bloco:BLOCO_D, titulo:'Divulgação, popularização da ciência e Ciência Aberta', aba:'Divulgação e Ciência Aberta',
  desc:'Ações para não especialistas (palestra pública, feira, vídeo, podcast, entrevista, imprensa, redes sociais, demonstração) e Ciência Aberta (dados e código abertos, repositórios, ciência cidadã).',
  hint:'Ciência Aberta é um tipo possível, não uma obrigação. Respeite ética, sigilo e licenças.',
  resumo:['titulo','formato','ano'],
  campos:[
   {id:'titulo',label:'Título ou assunto',tipo:'text',obrig:1,larg:'full'},
   {id:'formato',label:'Formato',tipo:'select',opcoes:['Palestra pública','Feira de ciências','Vídeo','Podcast','Entrevista','Matéria na imprensa','Comunicação em redes sociais','Demonstração pública','Abertura de dados ou código','Repositório aberto','Ciência cidadã','Outro'],obrig:1,larg:'half'},
   {id:'canal',label:'Canal ou veículo',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'alcance',label:'Alcance (pessoas ou visualizações)',tipo:'number',larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'licenca',label:'Licença (dados ou código abertos)',tipo:'text',larg:'third'},
   {id:'link',label:'Link',tipo:'text',larg:'full'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'}
  ]},
 {id:'extensao', bloco:BLOCO_D, titulo:'Extensão, inclusão e sustentabilidade', aba:'Extensão e inclusão',
  desc:'Projetos com comunidades, escolas, ONGs e movimentos sociais; ações inclusivas, de acessibilidade e equidade; tecnologia social; ações socioambientais; políticas públicas.',
  hint:'Ações individuais (não a avaliação geral do programa). Informe o público de forma agregada, sem dados sensíveis.',
  resumo:['titulo','tipoExt','inicio'],
  campos:[
   {id:'titulo',label:'Título da ação ou projeto',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoExt',label:'Tipo',tipo:'select',opcoes:['Projeto com comunidade','Ação em escola','Parceria com ONG ou movimento social','Ação inclusiva','Acessibilidade','Equidade','Tecnologia social','Ciência cidadã','Ação socioambiental','Política pública','Outro'],obrig:1,larg:'half'},
   {id:'idSigpex',label:'ID SIGPEX',tipo:'text',larg:'third'},
   {id:'parceiro',label:'Parceiro',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'local',label:'Local',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'ods',label:'ODS (se pertinente)',tipo:'text',larg:'half',ajuda:'ex.: ODS 4, ODS 6'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'half'}
  ]},
 {id:'cursos', bloco:BLOCO_D, titulo:'Cursos, capacitações e formação continuada', aba:'Cursos e capacitações',
  desc:'Cursos técnicos ou profissionais, formação de professores da educação básica, treinamentos em laboratório, capacitações em tecnologia, dados ou métodos, oficinas, minicursos, formação para empresas e comunidades.',
  hint:'Distinga ensino regular (card Formação), capacitação externa (aqui) e divulgação (card Divulgação).',
  resumo:['titulo','tipoCurso','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCurso',label:'Tipo',tipo:'select',opcoes:['Curso técnico ou profissional','Formação de professores da educação básica','Treinamento em laboratório','Capacitação em tecnologia, dados ou métodos','Oficina','Minicurso','Formação para empresas ou comunidades','Outro'],obrig:1,larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'instituicao',label:'Instituição',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Data de início',tipo:'date',larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'alcance',label:'Participantes',tipo:'number',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'transferencia', bloco:BLOCO_D, titulo:'Inovação, transferência e compartilhamento de conhecimento', aba:'Transferência de conhecimento',
  desc:'Conhecimento novo ou melhorado efetivamente transferido: licenciamento, adoção de software, método, processo ou produto, protótipo implantado, startup, assessoria, norma ou nota técnica, tecnologia social, compartilhamento de dados ou acervo.',
  hint:'São <b>candidatos a caso de transferência</b>: a seleção dos 10 casos é do programa. Distinga o potencial do que foi de fato transferido. Pode ter origem em produto de até três ciclos avaliativos.',
  resumo:['titulo','modalidade','anoOrigem'],
  campos:[
   {id:'titulo',label:'Título do caso',tipo:'text',obrig:1,larg:'full'},
   {id:'produto',label:'Produto ou ação de origem (título ou ID já cadastrado)',tipo:'text',larg:'full'},
   {id:'autoria',label:'Autoria (docentes, discentes, egressos, parceiros e instituição)',tipo:'text',obrig:1,larg:'full'},
   {id:'anoOrigem',label:'Ano de origem do produto',tipo:'number',obrig:1,larg:'third'},
   {id:'periodo',label:'Período dos resultados',tipo:'text',obrig:1,larg:'third',ajuda:'ex.: 2025–2026'},
   {id:'dataTransf',label:'Data da transferência',tipo:'date',larg:'third'},
   {id:'natureza',label:'Natureza do conhecimento transferido',tipo:'select',opcoes:['Produto','Processo','Serviço','Método','Tecnologia social','Tecnologia artística','Conhecimento científico aplicado','Outra'],obrig:1,larg:'half'},
   {id:'modalidade',label:'Modalidade da transferência',tipo:'select',opcoes:['Licenciamento ou cessão','Implantação','Adoção de software, método, processo ou produto','Protótipo implantado','Startup ou spin-off','Assessoria ou consultoria','Norma ou nota técnica','Treinamento','Compartilhamento de dados ou acervo','Outra'],obrig:1,larg:'half'},
   {id:'destinatario',label:'Destinatário externo',tipo:'text',obrig:1,larg:'half'},
   {id:'maturidade',label:'Maturidade',tipo:'select',opcoes:['Em desenvolvimento','Protótipo','Validado','Em uso','Outra'],larg:'third'},
   {id:'pi',label:'Propriedade intelectual',tipo:'select',opcoes:['Não se aplica','Depósito','Concessão','Registro','Licenciamento'],larg:'third'},
   {id:'piId',label:'Nº do registro ou depósito',tipo:'text',larg:'third'},
   {id:'novidade',label:'Novidade ou melhoria significativa',tipo:'textarea',obrig:1,larg:'full'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',obrig:1,maxPal:150,larg:'full'},
   {id:'repercussao',label:'Repercussão e desdobramentos (evidência de uso, adoção, continuidade)',tipo:'textarea',larg:'full'},
   {id:'metrica',label:'Métrica disponível e unidade',tipo:'text',larg:'half',ajuda:'ex.: 3 empresas usando; não invente estimativas'},
   {id:'ods',label:'ODS relacionado(s)',tipo:'text',larg:'half'},
   {id:'comprovacao',label:'Comprovação (links, documentos)',tipo:'text',larg:'full'}
  ]},
 {id:'impacto', bloco:BLOCO_D, titulo:'Potenciais casos de impacto na sociedade', aba:'Casos de impacto',
  desc:'Ações com impacto social, educacional, tecnológico, econômico, sanitário, cultural, artístico, profissional, legal, ambiental ou científico.',
  hint:'São <b>candidatos a caso de impacto</b>: o programa seleciona 5. Produtos de até três ciclos são admitidos, mas o impacto deve ser medido no quadriênio 2025–2028. Não confunda alcance (quantas pessoas) com impacto (o que mudou).',
  resumo:['titulo','tipoImpacto','anoOrigem'],
  campos:[
   {id:'titulo',label:'Título do caso',tipo:'text',obrig:1,larg:'full'},
   {id:'produto',label:'Produto ou ação de origem (título ou ID já cadastrado)',tipo:'text',larg:'full'},
   {id:'autoria',label:'Autoria (docentes, discentes, egressos, parceiros e instituição)',tipo:'text',obrig:1,larg:'full'},
   {id:'dimensao',label:'Dimensão da ação',tipo:'multi',opcoes:['Ensino','Pesquisa/inovação','Extensão'],obrig:1,larg:'full'},
   {id:'tipoImpacto',label:'Tipo de impacto',tipo:'multi',opcoes:['Social','Educacional','Tecnológico','Econômico','Sanitário','Cultural','Artístico','Profissional','Legal','Ambiental/territorial','Científico','Outro'],obrig:1,larg:'full'},
   {id:'anoOrigem',label:'Ano de origem',tipo:'number',obrig:1,larg:'third'},
   {id:'periodo',label:'Período do impacto',tipo:'text',obrig:1,larg:'third',ajuda:'dentro de 2025–2028'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'beneficiarios',label:'Público beneficiado',tipo:'text',obrig:1,larg:'full'},
   {id:'mudanca',label:'Mudança observada',tipo:'textarea',obrig:1,larg:'full'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',obrig:1,maxPal:150,larg:'full'},
   {id:'repercussao',label:'Repercussão e desdobramentos',tipo:'textarea',larg:'full'},
   {id:'metrica',label:'Métrica disponível e unidade',tipo:'text',larg:'half',ajuda:'ex.: 300 professores formados; não invente estimativas'},
   {id:'ods',label:'ODS relacionado(s)',tipo:'text',larg:'half'},
   {id:'comprovacao',label:'Comprovação (links, documentos)',tipo:'text',larg:'full'}
  ]}
];

/* ATIVIDADES COLETIVAS — cada docente cadastra o que fez e indica o papel; a consolidação do programa
   junta os registros repetidos (mesma categoria, ano, título e início). */
const COLETIVAS = ['producaoBib','producaoTec','teses','formacao','internacional','convenios','solidariedade','projetos','eventos','premios','divulgacao','extensao','cursos','transferencia','impacto'];
const PAPEIS = {
  producaoBib:['Primeiro(a) autor(a)','Autor(a) correspondente','Coautor(a)'],
  producaoTec:['Autor(a) ou inventor(a) principal','Coautor(a) ou coinventor(a)'],
  teses:['Orientador(a)','Coorientador(a)'],
  formacao:['Responsável','Compartilha a atividade','Orientador(a)','Coorientador(a)','Supervisor(a)'],
  internacional:['Coordenador(a) ou responsável','Participante','Orientador(a) ou supervisor(a)','Membro'],
  eventos:['Organização','Comissão científica','Palestra ou conferência','Apresentação de trabalho','Participação (ouvinte)'],
  premios:['Premiado(a)','Orientador(a) do premiado','Membro da equipe premiada'],
  cursos:['Coordenador(a)','Ministrante'],
  transferencia:['Coordenador(a) ou responsável','Participante'],
  impacto:['Coordenador(a) ou responsável','Participante']
};
const PAPEL_CURTO_AREA = {'Primeiro(a) autor(a)':'1º autor','Autor(a) correspondente':'correspondente','Coautor(a)':'coautor','Responsável':'resp.','Compartilha a atividade':'compart.','Supervisor(a)':'superv.',
  'Coordenador(a) ou responsável':'coord.','Orientador(a) ou supervisor(a)':'orient.','Membro':'membro','Organização':'org.','Comissão científica':'com. científica','Palestra ou conferência':'palestra',
  'Apresentação de trabalho':'apresentação','Participação (ouvinte)':'ouvinte','Premiado(a)':'premiado','Orientador(a) do premiado':'orient.','Membro da equipe premiada':'equipe','Ministrante':'ministrante'};
/* Categorias cujos itens podem continuar valendo no ano seguinte */
const CONTINUAM = ['formacao','internacional','convenios','solidariedade','projetos','editorial','comites','extensao'];
/* O que o docente NÃO cadastra */
const FONTES = [
  '<b>Disciplinas oferecidas pelo seu programa, orientações e bancas internas</b>: CAPG/secretaria',
  '<b>Estratos Qualis e indicadores de produção</b>: calculados pelo programa'
];
const NAO_CADASTRAR = 'as disciplinas oferecidas pelo seu programa, orientações e bancas internas (CAPG), nem os estratos Qualis e indicadores, que o programa calcula';
/* INTERNACIONALIZAÇÃO NO PAINEL DO PROGRAMA — junta as atividades internacionais de todos os cards
   nas 4 dimensões da aba "Internacionalização" (ficha Interdisciplinar, item 3.1.1a).
   classificar(categoria, item) devolve o tipo da aba (ou null se a atividade não é internacional). */
const ehExterior = v => !!v && !/^(brasil|brazil|br)$/i.test(String(v).trim());
const INTERNACIONALIZACAO = {
  titulo: 'Internacionalização (ficha, item 3.1.1a)',
  dimensoes: INTERNACIONAL,
  classificar(c, it){
    const intl = v => v==='Internacional';
    switch(c){
      case 'internacional': return it.subtipo;
      case 'producaoBib': {
        const t = [];
        if((it.coautoria||[]).includes('Pesquisador(es) de instituição estrangeira') || ehExterior(it.paisExt)) t.push('Produção bibliográfica em coautoria com pesquisador de instituição estrangeira');
        if(intl(it.circulacao)) t.push(/livro|cap[ií]tulo/i.test(it.tipoProd||'') ? 'Livro ou capítulo publicado internacionalmente' : 'Publicação em periódico de inserção ou impacto internacional');
        return t; }
      case 'producaoTec': return it.coopIntl==='Sim' || ehExterior(it.paisExt) ? 'Produto técnico-tecnológico ou artístico-cultural em cooperação internacional' : null;
      case 'eventos':
        if(!(intl(it.abrangencia) || ehExterior(it.pais))) return null;
        if(/^organiza|comiss/i.test(it.papel||'')) return 'Organização de evento internacional';
        if(/palestra|confer/i.test(it.papel||'') && ehExterior(it.pais)) return 'Conferência ou palestra ministrada no exterior';
        return 'Participação em evento técnico-científico internacional';
      case 'pareceres':
        if(it.tipoPar==='Banca no exterior' || (/^Banca de/.test(it.tipoPar||'') && ehExterior(it.pais))) return 'Participação em banca acadêmica no exterior';
        if(it.tipoPar==='Banca no programa com examinador estrangeiro') return 'Banca no programa com examinador de instituição estrangeira';
        return ehExterior(it.pais) ? 'Revisão de publicação internacional' : null;
      case 'editorial': return intl(it.circulacao) || ehExterior(it.pais) ? 'Atuação em editoria ou corpo editorial de circulação internacional' : null;
      case 'comites': return intl(it.abrangencia) || it.tipoCom==='Representação internacional' || ehExterior(it.paisExt) ? 'Participação em diretoria ou comitê internacional' : null;
      case 'premios': return intl(it.ambito) || ehExterior(it.paisExt) ? 'Prêmio ou reconhecimento internacional' : null;
      case 'convenios':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        if(/empresa|governo|ONG|público-privada/i.test(it.natureza||'')) return 'Parceria com empresa ou organização governamental/não governamental estrangeira';
        if(/Projeto cooperativo/.test(it.natureza||'')) return 'Coordenação ou participação em projeto internacional';
        return 'Rede de pesquisa ou acordo internacional com reciprocidade';
      case 'projetos':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        if(it.tipoProj==='Edital submetido') return 'Submissão ou aprovação de edital internacional';
        if(/Apoio|infraestrutura/i.test(it.tipoProj||'')) return 'Captação de financiamento internacional para a pós-graduação';
        return 'Coordenação ou participação em projeto internacional';
    }
    return null;
  },
  pais: it => [it.pais, it.paisExt].find(ehExterior) || ''
};
/* Valores em R$ que o painel do docente soma por ano (null = sem esse indicador) */
const RECURSOS = {cat:'projetos', campo:'valor', rotulo:'Recursos em projetos'};

/* EXEMPLO — docente fictício (anos-base 2025 e 2026) */
const EXEMPLO_NOME = 'Docente Exemplo (simulação)', EXEMPLO_PROG = 'PPGEX – Programa Fictício de Exemplo';
const EXEMPLO = {
 producaoBib:[{titulo:'Modelagem fictícia de processos multifásicos', tipoProd:'Artigo em periódico', ano:2026, doi:'10.0000/exemplo.2026.001', veiculo:'Journal of Fictional Engineering', circulacao:'Internacional', paisExt:'Estados Unidos', linha:'Linha fictícia A', autores:'Docente Exemplo; Ana Teste da Silva; John Example', coautoria:['Discente(s)','Pesquisador(es) de instituição estrangeira'], destaque:'Sim', justDestaque:'Artigo com coautoria internacional e discente, base do projeto em rede.'}],
 producaoTec:[{titulo:'Software fictício de monitoramento de processos', tipoTec:'Software ou aplicativo', ano:2026, data:'2026-05-10', autores:'Docente Exemplo; Bruno Exemplo', registro:'BR 51 2026 000000-0', situacao:'Concedido ou registrado', titular:'UFSC', maturidade:'Validado', novidade:'Integra sensores de baixo custo a painéis em tempo real.', aplicacao:'Monitoramento em pequenas indústrias.', destaque:'Não'}],
 teses:[{titulo:'Tese fictícia sobre materiais sustentáveis', nivel:'Doutorado', ano:2026, discente:'Ana Teste da Silva', linha:'Linha fictícia A', contribuicao:['Relevância científica','Interdisciplinaridade'], bancaExterna:'Universidade Fictícia do Sul', link:'https://repositorio.exemplo/tese', justificativa:'Originalidade do problema e integração entre duas áreas.'}],
 formacao:[{descricao:'Fenômenos de Transporte (fictícia)', tipoForm:'Docência na graduação', curso:'Engenharia (fictícia)', inicio:'2026-03-01', fim:'2026-07-15', carga:72}],
 internacional:[{titulo:'Visita de pesquisa à Universidade do Porto', subtipo:'Atuação como visitante em IES, centro de pesquisa ou organização estrangeira', instituicao:'Universidade do Porto', pais:'Portugal', inicio:'2026-04-06', fim:'2026-04-24', financiamento:'CAPES-PrInt', reciprocidade:'Sim', resultado:'Plano de trabalho conjunto e artigo em preparação.'}],
 convenios:[{titulo:'Rede fictícia de pesquisa em energia', natureza:'Rede ou consórcio', parceiro:'Instituto Fictício de Energia', ambito:'Nacional', idAcordo:'23080.000000/2026-11', reciprocidade:'Sim', inicio:'2026-02-01', fim:'2028-01-31', atividades:'Coordenação do subprojeto de modelagem.'}],
 solidariedade:[{instituicao:'Universidade Federal Fictícia do Norte – PPG em Exemplo', tipoSol:'PROCAD', regiao:'Norte', inicio:'2026-03-01', fim:'2029-02-28', objetivo:'Coorientação e minicurso para programa em consolidação.', resultados:'2 coorientações iniciadas.'}],
 projetos:[{titulo:'Sensores de baixo custo para monitoramento ambiental (fictício)', tipoProj:'Projeto em rede', idProjeto:'SIGPEX 000000', agencia:'Agência Fictícia de Fomento', edital:'Chamada 01/2026', situacao:'Em andamento', inicio:'2026-03-01', fim:'2028-02-28', linha:'Linha fictícia A', areasParceiros:'Computação; Química', discentes:'Sim', valor:150000, resultados:'Protótipo validado em laboratório.'}],
 eventos:[{evento:'Simpósio Fictício de Engenharia', tituloTrab:'Conferência de abertura', instituicao:'UFSC', ano:2026, inicio:'2026-09-15', abrangencia:'Nacional', discentes:'Sim'}],
 pareceres:[{entidade:'Journal of Fictional Engineering', tipoPar:'Revisão de artigo', papelPar:'Revisor(a)', pais:'Países Baixos', ano:2026, quantidade:3}],
 editorial:[{periodico:'Revista Fictícia de Tecnologia', funcao:'Editor(a) associado(a)', circulacao:'Internacional', pais:'Brasil', issn:'0000-0000', inicio:'2025-01-01'}],
 comites:[{entidade:'Comitê assessor fictício de fundação de amparo', tipoCom:'Comitê de agência de fomento', funcaoCom:'Membro titular', abrangencia:'Regional', inicio:'2025-06-01', contribuicao:'Avaliação de propostas de pesquisa.'}],
 premios:[{premio:'Prêmio fictício de inovação', tipoPremio:'Prêmio tecnológico ou de inovação', concedente:'Associação Fictícia de Engenharia', objeto:'Software fictício de monitoramento', ano:2026, ambito:'Nacional'}],
 divulgacao:[{titulo:'Entrevista sobre sensores para monitorar rios', formato:'Entrevista', canal:'Rádio Universitária (fictícia)', publico:'Público geral', alcance:5000, ano:2026, data:'2026-05-12', discentes:'Não'}],
 extensao:[{titulo:'Robótica nas escolas (fictício)', tipoExt:'Ação em escola', idSigpex:'000001', parceiro:'Escola Estadual Fictícia', publico:'Estudantes do ensino médio', local:'Florianópolis', inicio:'2026-03-01', fim:'2026-11-30', resultados:'120 estudantes em oficinas.', ods:'ODS 4'}],
 cursos:[{titulo:'Minicurso fictício de análise de dados com Python', tipoCurso:'Capacitação em tecnologia, dados ou métodos', publico:'Profissionais da indústria', instituicao:'UFSC', ano:2026, inicio:'2026-06-08', carga:16, alcance:35, discentes:'Sim'}],
 transferencia:[{titulo:'Adoção do software de monitoramento por cooperativa (fictício)', produto:'Software fictício de monitoramento de processos', autoria:'Docente Exemplo; Bruno Exemplo; Cooperativa Fictícia', anoOrigem:2025, periodo:'2026', dataTransf:'2026-08-01', natureza:'Produto', modalidade:'Adoção de software, método, processo ou produto', destinatario:'Cooperativa Fictícia', maturidade:'Em uso', pi:'Registro', piId:'BR 51 2026 000000-0', novidade:'Primeira solução aberta de baixo custo para o setor.', justificativa:'Software em uso diário em 3 unidades da cooperativa.', metrica:'3 unidades em uso'}],
 impacto:[{titulo:'Monitoramento participativo de rios (fictício)', produto:'Sensores de baixo custo', autoria:'Docente Exemplo; discentes; prefeitura fictícia', dimensao:['Pesquisa/inovação','Extensão'], tipoImpacto:['Ambiental/territorial','Social'], anoOrigem:2024, periodo:'2025–2026', abrangencia:'Regional', beneficiarios:'Moradores de 4 bairros ribeirinhos', mudanca:'Prefeitura passou a usar os dados para alertas de cheia.', justificativa:'Dados abertos do projeto incorporados ao plano municipal de defesa civil.'}]
};
const CONTAGEM_EXEMPLO = {
  2025:{producaoBib:3, producaoTec:1, teses:1, formacao:2, internacional:1, convenios:1, solidariedade:0, projetos:1, eventos:2, pareceres:1, editorial:1, comites:1, premios:0, divulgacao:1, extensao:1, cursos:1, transferencia:0, impacto:1},
  2026:{producaoBib:5, producaoTec:2, teses:1, formacao:3, internacional:2, convenios:1, solidariedade:1, projetos:2, eventos:3, pareceres:2, editorial:1, comites:1, premios:1, divulgacao:2, extensao:2, cursos:1, transferencia:1, impacto:1}
};
const VARIA_EXEMPLO = {
  producaoBib:{titulo:['Modelagem fictícia de processos multifásicos','Sensores fictícios de baixo custo: uma revisão','Otimização fictícia de redes de distribuição','Capítulo fictício sobre materiais sustentáveis','Aprendizado de máquina fictício aplicado a processos'],
    tipoProd:['Artigo em periódico','Artigo em periódico','Trabalho completo em anais','Capítulo de livro','Artigo em periódico'], destaque:['Sim','Não','Não','Não','Não'],
    coautoria:[['Discente(s)','Pesquisador(es) de instituição estrangeira'],['Outro(s) docente(s) do programa'],['Discente(s)'],['Egresso(s)'],['Discente(s)','Pesquisador(es) de outra instituição do Brasil']],
    circulacao:['Internacional','Internacional','Nacional','Nacional','Internacional'], paisExt:['Estados Unidos','','','','']},
  producaoTec:{titulo:['Software fictício de monitoramento de processos','Protótipo fictício de sensor de turbidez'], tipoTec:['Software ou aplicativo','Protótipo']},
  formacao:{descricao:['Fenômenos de Transporte (fictícia)','TCC fictício sobre sensores','IC fictícia em modelagem'], tipoForm:['Docência na graduação','Orientação de TCC','Orientação de IC/IT (PIBIC/PIBITI)']},
  internacional:{titulo:['Visita de pesquisa à Universidade do Porto','Coorientação de doutorando da TU Delft (fictício)'], pais:['Portugal','Países Baixos'],
    subtipo:['Atuação como visitante em IES, centro de pesquisa ou organização estrangeira','Orientação ou coorientação de estudante estrangeiro']},
  eventos:{evento:['Simpósio Fictício de Engenharia','Congresso Internacional Fictício de Processos','Workshop Fictício de Dados Abertos'], abrangencia:['Nacional','Internacional','Regional']},
  pareceres:{entidade:['Journal of Fictional Engineering','Agência Fictícia de Fomento – Chamada Universal'], pais:['Países Baixos','Brasil']},
  premios:{ambito:['Internacional','Nacional']},
  projetos:{titulo:['Sensores de baixo custo para monitoramento ambiental (fictício)','Gêmeos digitais para pequenas indústrias (fictício)'], valor:[150000,90000], ambito:['Nacional','Internacional'], paisExt:['','Alemanha']},
  divulgacao:{titulo:['Entrevista sobre sensores para monitorar rios','Repositório aberto dos dados do projeto (fictício)'], formato:['Entrevista','Repositório aberto']},
  extensao:{titulo:['Robótica nas escolas (fictício)','Oficinas de dados para lideranças comunitárias (fictício)']}
};
function AJUSTE_EXEMPLO(c, it, ano, i){ if(c.id==='projetos' && ano===2025) it.valor = 60000; }
