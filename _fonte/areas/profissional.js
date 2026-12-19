/* =====================================================================
   CONFIGURAÇÃO — edite apenas este bloco
   Uma página por área. Esta é a dos programas profissionais (mestrado e doutorado profissionais).
   Categorias e campos: planilha "Menu-base docente - PPGs profissionais" (base: ficha profissional de
   Ciências Biológicas II, cotejada com Farmácia, Saúde Coletiva e Ciência de Alimentos).
   ===================================================================== */
const CONFIG = {
  area: 'profissional',                           // identifica a área nos arquivos gerados
  titulo: 'Sistema Coleta Programas Profissionais',
  complemento: '(todas as áreas)',                // aparece ao lado do título, em fonte menor
  subtitulo: 'Pró-Reitoria de Pós-Graduação – UFSC',
  colegio: 'Mestrados e doutorados profissionais',
  modalidade: 'Programas profissionais',
  quadrienio: '2025–2028',
  anos: [2025, 2026, 2027, 2028],
  anoPadrao: 2026,
  prazo: '',              // ex.: '15/12/2026' (aparece no topo; '' oculta)
  emailDestino: '',       // deixe '' : cada docente envia à secretaria do seu programa
  programas: [],          // sugestões ao digitar o programa. Vazia = texto livre
  vinculos: ['Permanente','Colaborador','Visitante'],   // vínculo do docente com o programa (campo obrigatório)
  // Senha do painel do programa: '' = sem senha (abre direto).
  senhaHash: '',
  // Paleta da página: azul-marinho com detalhe âmbar (diferente do azul-petróleo de Ciências da Vida)
  cores: {
    marca:'#1F4E8C',      // títulos e faixa
    pri:'#1A4378',        // botões e links (contraste AA com branco)
    'pri-2':'#E8EFF8',    // fundos de destaque
    'borda-azul':'#AFC3E0',
    broto:'#E0A33A',      // âmbar: fim da faixa e borda dos avisos
    salvia:'#5C7FB0',     // transição da faixa
    bg:'#F3F6FA', line:'#D9E2EE'
  },
  proposito: 'Ela reúne, num só lugar, as atividades dos docentes que os programas profissionais precisam para a Plataforma Sucupira da CAPES, com foco nos setores profissionais e na aplicação do conhecimento: 18 categorias em quatro blocos. Indicações de destaque, de trabalhos de conclusão e de casos de impacto são candidaturas: a seleção final é do programa.'
};

/* =====================================================================
   CATEGORIAS — planilha da PROPG (18 categorias em 4 blocos)
   tipo: text | textarea | number | date | year | select | radio | multi | pessoas
   larg: full | half | third · grupos: {Grupo:[opções]} mostra a lista agrupada
   ===================================================================== */
const BLOCO_A = 'A. Formação e produção', BLOCO_B = 'B. Pesquisa e cooperação', BLOCO_C = 'C. Inserção acadêmica e profissional', BLOCO_D = 'D. Impacto e transformação profissional';
const SIM_NAO = ['Sim','Não'];
const ABRANG = ['Local','Regional','Nacional','Internacional'];
const COAUTORIA = ['Outro(s) docente(s) do programa','Discente(s)','Egresso(s) (até 5 anos da defesa)','Profissional(is) do setor-alvo','Pesquisador(es) de outra instituição do Brasil','Pesquisador(es) de instituição estrangeira'];
const SETORES = ['Serviços de saúde/SUS','Setor público','Setor privado','Setor produtivo ou indústria','Setor educacional','Setor agroalimentar','Cooperativa','ONG ou associação','Comunidade','Outro'];
const destaqueCampos = [
  {id:'destaque',label:'Indicar como potencial destaque?',tipo:'radio',opcoes:SIM_NAO,larg:'half',ajuda:'1 por ano de atuação, até 4 no quadriênio, com pelo menos 2 PTT no conjunto; a seleção é do programa'},
  {id:'justDestaque',label:'Justificativa do destaque (se indicado)',tipo:'textarea',larg:'full'}
];
/* Aba "Internacionalização": 4 dimensões (B 3.1.1), 22 tipos */
const INTERNACIONAL = {
  'Mobilidade e formação': ['Atuação como visitante em instituição, serviço ou centro de pesquisa estrangeiro','Missão de pesquisa, ensino ou trabalho técnico no exterior','Estágio pós-doutoral ou formação docente no exterior','Recepção/colaboração com pesquisador ou profissional estrangeiro','Orientação/coorientação de tese em cotutela','Supervisão de mobilidade ou intercâmbio discente'],
  'Cooperação e fomento': ['Participação em convênio oficial com instituição estrangeira','Coordenação/participação em projeto de cooperação internacional','Participação em rede científica ou profissional internacional','Parceria tecnológica com empresa, laboratório ou serviço estrangeiro','Captação de recursos de agência internacional','Participação em edital internacional'],
  'Produção e inovação': ['Artigo em coautoria com grupo estrangeiro','PTT desenvolvido em cooperação internacional','Transferência de conhecimento/tecnologia a instituição estrangeira'],
  'Inserção e reconhecimento': ['Participação em comitê internacional de agência de fomento','Atuação em diretoria de sociedade científica internacional','Editor ou membro de corpo editorial de periódico internacional','Comissão organizadora de congresso internacional','Conferência/palestra ou apresentação em evento internacional','Prêmio ou reconhecimento internacional','Outra interação internacional relevante ao perfil profissional']
};
/* Tipos que só existem no card de Internacionalização (o resto vem marcado nos outros cards) */
const INTL_CARD = {
  'Mobilidade e formação': INTERNACIONAL['Mobilidade e formação'],
  'Inserção e reconhecimento': ['Outra interação internacional relevante ao perfil profissional']
};
const CATEGORIAS = [
 /* ---------------- A. Formação e produção ---------------- */
 {id:'producaoBib', bloco:BLOCO_A, titulo:'Produção bibliográfica e potenciais destaques', aba:'Produção bibliográfica',
  desc:'Artigos científicos, de revisão, técnicos ou de divulgação, livros, capítulos e outros tipos admitidos pela área.',
  hint:'Os artigos contam por percentis, calculados pelo programa: não confunda outras produções com artigos elegíveis. Destaques: 1 por ano de atuação, até 4, com pelo menos 2 produtos técnico-tecnológicos no conjunto.',
  resumo:['titulo','tipoProd','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoProd',label:'Tipo',tipo:'select',opcoes:['Artigo científico','Artigo de revisão','Artigo técnico ou de divulgação','Livro','Capítulo de livro','Outro tipo admitido pela área'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'doi',label:'DOI ou ISBN',tipo:'text',larg:'third'},
   {id:'veiculo',label:'Periódico ou editora',tipo:'text',larg:'half'},
   {id:'linha',label:'Linha ou projeto',tipo:'text',larg:'half'},
   {id:'autores',label:'Autores, na ordem de autoria',tipo:'text',larg:'full'},
   {id:'coautoria',label:'Coautoria com',tipo:'multi',opcoes:COAUTORIA,larg:'full'},
   {id:'paisExt',label:'País do grupo estrangeiro',tipo:'text',larg:'third',ajuda:'se houver coautor do exterior'},
   {id:'tcc',label:'Relação com trabalho de conclusão (título ou discente)',tipo:'text',larg:'half'},
   ...destaqueCampos
  ]},
 {id:'ptt', bloco:BLOCO_A, titulo:'Produtos técnico-tecnológicos e potenciais destaques', aba:'Produtos técnico-tecnológicos',
  desc:'Patentes, software, protocolos/POP, testes ou diagnósticos, fármacos ou vacinas em desenvolvimento, produtos e processos, bases de dados, material didático, ferramentas gerenciais, modelos de negócio, notas técnicas, tecnologia social e inovação agroalimentar.',
  hint:'<b>Cadastre o produto uma vez</b> e atualize a situação (depósito, concessão, licenciamento): eventos da mesma propriedade intelectual não são produtos novos. A adoção e a transferência ao setor vão no card "Inovação, transferência e implementação". A classificação e os estratos seguem a tabela oficial da área, aplicada pelo programa.',
  resumo:['titulo','tipoPtt','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoPtt',label:'Tipo do PTT',tipo:'select',opcoes:['Patente de produto ou processo','Software','Protocolo ou POP','Teste ou diagnóstico','Fármaco ou vacina em desenvolvimento','Produto ou processo não patenteável','Base de dados','Manual ou material didático','Ferramenta gerencial','Modelo de negócio','Nota técnica','Tecnologia social','Inovação agroalimentar','Startup','Outro admitido pela área'],obrig:1,larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'idProduto',label:'ID (registro, NIT, INPI)',tipo:'text',larg:'third'},
   {id:'linha',label:'Linha ou projeto de pesquisa',tipo:'text',obrig:1,larg:'half'},
   {id:'autores',label:'Autoria (docentes, discentes, egressos e externos)',tipo:'text',obrig:1,larg:'full'},
   {id:'coautoria',label:'Coautoria com',tipo:'multi',opcoes:COAUTORIA,larg:'full'},
   {id:'setor',label:'Setor-alvo',tipo:'select',opcoes:SETORES,larg:'third'},
   {id:'estagio',label:'Estágio de desenvolvimento',tipo:'select',opcoes:['Em desenvolvimento','Protótipo','Validado','Disponível','Implantado ou adotado'],larg:'third'},
   {id:'registroPI',label:'Propriedade intelectual',tipo:'select',opcoes:['Não se aplica','Depósito','Concessão','Registro','Licenciamento'],larg:'third'},
   {id:'problema',label:'Problema profissional atendido',tipo:'textarea',larg:'full',ajuda:'obrigatório se indicar como destaque'},
   {id:'inovacao',label:'Inovação e aplicabilidade',tipo:'textarea',larg:'full'},
   {id:'coopIntl',label:'Em cooperação internacional?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'paisExt',label:'País do parceiro estrangeiro',tipo:'text',larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'},
   ...destaqueCampos
  ]},
 {id:'tccs', bloco:BLOCO_A, titulo:'Trabalhos de conclusão orientados com potencial de destaque', aba:'Trabalhos de conclusão',
  desc:'Dissertações, teses ou equivalentes que você orientou, de natureza aplicada, com solução inovadora ou produto/processo vinculado à defesa.',
  hint:'Somente trabalhos que você orientou ou coorientou. O programa seleciona os 4 melhores do quadriênio, com justificativa de até 250 palavras cada; não é preciso indicar 4 por docente.',
  resumo:['titulo','nivel','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'nivel',label:'Nível',tipo:'select',opcoes:['Mestrado profissional','Doutorado profissional'],obrig:1,larg:'third'},
   {id:'ano',label:'Ano da defesa',tipo:'year',obrig:1,larg:'third'},
   {id:'discente',label:'Discente',tipo:'text',larg:'third'},
   {id:'linha',label:'Linha de pesquisa',tipo:'text',larg:'half'},
   {id:'produto',label:'Produto associado (PTT)',tipo:'text',larg:'half'},
   {id:'problema',label:'Problema profissional',tipo:'textarea',larg:'full'},
   {id:'inovacao',label:'Originalidade, inovação e adequação ao nível',tipo:'textarea',larg:'full'},
   {id:'justificativa',label:'Justificativa',tipo:'textarea',obrig:1,maxPal:250,larg:'full'},
   {id:'evidencia',label:'Evidência (repositório, link)',tipo:'text',larg:'full'}
  ]},
 {id:'formacao', bloco:BLOCO_A, titulo:'Formação profissional e integração com ensino e serviço', aba:'Formação e serviço',
  desc:'Formação em serviço, orientação de projeto aplicado, coorientação profissional, atividade curricular inovadora, formação em ética, integridade científica e biossegurança, orientação de IC/IT/TCC e docência na graduação.',
  hint:'Registre a sua atuação, não a grade de disciplinas do programa (que vem do CAPG). <b>Não informe dados de pacientes.</b>',
  resumo:['descricao','tipoForm','inicio'],
  campos:[
   {id:'descricao',label:'Atividade (título, disciplina ou projeto)',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoForm',label:'Tipo',tipo:'select',opcoes:['Formação em serviço','Orientação de projeto aplicado','Coorientação profissional','Atividade curricular inovadora','Formação em ética, integridade científica e biossegurança','Orientação de IC/IT','Orientação de TCC','Docência na graduação'],obrig:1,larg:'half'},
   {id:'instituicao',label:'Instituição ou setor profissional',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'vinculoCurricular',label:'Vínculo curricular',tipo:'text',larg:'half'},
   {id:'resultado',label:'Produto ou resultado',tipo:'textarea',larg:'full'}
  ]},

 /* ---------------- B. Pesquisa e cooperação ---------------- */
 {id:'internacional', bloco:BLOCO_B, titulo:'Internacionalização: mobilidade e formação', aba:'Mobilidade internacional',
  desc:'Visitante em instituição ou serviço estrangeiro, missões no exterior, pós-doutorado ou formação docente no exterior, recepção de estrangeiros, cotutela e supervisão de mobilidade discente.',
  hint:'<b>O resto da internacionalização não é cadastrado aqui</b>: marque no próprio card (coautoria com grupo estrangeiro, PTT em cooperação, convênios e projetos internacionais, transferência a instituição estrangeira, eventos, editoria, comitês e prêmios internacionais). O painel do programa junta tudo nas quatro dimensões. Mobilidade discente só quando ligada à sua orientação.',
  resumo:['titulo','subtipo','inicio'],
  campos:[
   {id:'titulo',label:'Título ou descrição (instituição, objetivo…)',tipo:'text',obrig:1,larg:'full'},
   {id:'subtipo',label:'Tipo',tipo:'select',grupos:INTL_CARD,obrig:1,larg:'full'},
   {id:'instituicao',label:'Instituição ou serviço estrangeiro',tipo:'text',larg:'half'},
   {id:'pais',label:'País',tipo:'text',obrig:1,larg:'third'},
   {id:'setor',label:'Setor',tipo:'select',opcoes:SETORES,larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'financiamento',label:'Financiamento',tipo:'text',larg:'half'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'convenios', bloco:BLOCO_B, titulo:'Convênios, acordos e parcerias com setores profissionais', aba:'Convênios e parcerias',
  desc:'Parcerias com serviços de saúde/SUS, órgãos públicos, empresas, indústrias farmacêutica ou de alimentos, laboratórios, cooperativas, ONGs e associações; redes de pesquisa ou serviços; cooperação interinstitucional.',
  hint:'Registre a sua participação efetiva e a interação, não o cadastro institucional. Indique se o acordo está firmado, se é uma parceria ativa sem acordo formal ou se ainda está em tratativa.',
  resumo:['titulo','natureza','inicio'],
  campos:[
   {id:'titulo',label:'Acordo ou parceria',tipo:'text',obrig:1,larg:'full'},
   {id:'organizacao',label:'Organização parceira',tipo:'text',obrig:1,larg:'half'},
   {id:'natureza',label:'Natureza do parceiro',tipo:'select',opcoes:['Serviço de saúde/SUS','Órgão público','Setor produtivo ou empresa','Indústria farmacêutica','Indústria de alimentos','Laboratório','Cooperativa','ONG','Associação','Rede de pesquisa ou serviços','Cooperação interinstitucional'],obrig:1,larg:'half'},
   {id:'situacao',label:'Situação',tipo:'select',opcoes:['Acordo firmado','Parceria ativa sem acordo formal','Em tratativa'],larg:'third'},
   {id:'idAcordo',label:'ID do acordo',tipo:'text',larg:'third'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País do parceiro (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início da vigência',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim da vigência',tipo:'date',larg:'third'},
   {id:'problema',label:'Problema ou demanda do parceiro',tipo:'textarea',larg:'full'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'solidariedade', bloco:BLOCO_B, titulo:'Mobilidade nacional, solidariedade e cooperação territorial', aba:'Solidariedade e território',
  desc:'Missões, docência ou visita técnica, estágio pós-doutoral, recepção de visitante, apoio a programa ou serviço em outra região, cooperação local, regional e nacional, interiorização e formação solidária.',
  hint:'É preciso evidência de ação sua, não apenas vínculo.',
  resumo:['instituicao','modalidade','inicio'],
  campos:[
   {id:'instituicao',label:'Instituição ou setor beneficiado',tipo:'text',obrig:1,larg:'full'},
   {id:'modalidade',label:'Modalidade',tipo:'select',opcoes:['Missão','Docência ou visita técnica','Estágio pós-doutoral','Recepção de visitante','Apoio a PPG ou serviço em outra região','Cooperação local','Cooperação regional','Cooperação nacional','Interiorização','Formação solidária'],obrig:1,larg:'half'},
   {id:'territorio',label:'Território (município ou região)',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'contribuicao',label:'Sua contribuição',tipo:'textarea',obrig:1,larg:'full'},
   {id:'resultados',label:'Resultados',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'projetos', bloco:BLOCO_B, titulo:'Projetos aplicados, inovação, fomento e captação de recursos', aba:'Projetos e fomento',
  desc:'Projetos científicos, tecnológicos ou de inovação, projetos demandados por setor profissional, editais submetidos ou aprovados, bolsas PQ/DT, patrocínio ou financiamento de empresa ou agência.',
  hint:'Ligue o projeto à demanda profissional e à participação discente. Um projeto coletivo é contado uma vez, mesmo que vários docentes o cadastrem: não multiplique o valor. Valor de bolsa pessoal não é obrigatório.',
  resumo:['titulo','tipoProj','inicio'],
  campos:[
   {id:'titulo',label:'Projeto',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoProj',label:'Tipo',tipo:'select',opcoes:['Projeto científico','Projeto tecnológico','Projeto de inovação','Projeto demandado por setor profissional','Edital submetido','Edital aprovado','Bolsa PQ/DT ou similar','Patrocínio ou financiamento de empresa','Financiamento de agência'],obrig:1,larg:'half'},
   {id:'idProjeto',label:'ID do projeto (SIGPEX ou agência)',tipo:'text',larg:'third'},
   {id:'setorDemandante',label:'Setor demandante',tipo:'text',larg:'half'},
   {id:'agencia',label:'Agência ou empresa',tipo:'text',larg:'half'},
   {id:'edital',label:'Edital',tipo:'text',larg:'third'},
   {id:'situacao',label:'Situação',tipo:'select',opcoes:['Submetido','Aprovado','Em andamento','Concluído','Não aprovado'],larg:'third'},
   {id:'ambito',label:'Âmbito (agência ou parceria)',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'linha',label:'Linha de pesquisa',tipo:'text',larg:'half'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'valor',label:'Valor total do projeto (R$)',tipo:'number',passo:'0.01',larg:'third',ajuda:'quando pertinente'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'}
  ]},

 /* ---------------- C. Inserção acadêmica e profissional ---------------- */
 {id:'eventos', bloco:BLOCO_C, titulo:'Organização e participação em eventos científicos e profissionais', aba:'Eventos',
  desc:'Congressos, seminários, workshops técnicos, jornadas profissionais e eventos para o setor-alvo: organização, comissão científica, conferência ou palestra, apresentação de trabalho e participação.',
  hint:'Escolha o seu papel: organização, conferência, apresentação e presença são diferentes. Participar de evento não é, por si, produto técnico.',
  resumo:['evento','ano','abrangencia'],
  campos:[
   {id:'evento',label:'Nome do evento',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoEv',label:'Tipo de evento',tipo:'select',opcoes:['Congresso','Seminário','Workshop técnico','Jornada profissional','Evento para o setor-alvo','Outro'],larg:'third'},
   {id:'instituicao',label:'Instituição promotora',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Data',tipo:'date',larg:'third'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third',ajuda:'em branco se no Brasil'},
   {id:'publicoEv',label:'Público',tipo:'select',opcoes:['Acadêmico','Profissional','Misto'],larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'link',label:'Link',tipo:'text',larg:'full'}
  ]},
 {id:'pareceres', bloco:BLOCO_C, titulo:'Pareceres, avaliações e bancas externas', aba:'Pareceres e bancas',
  desc:'Pareceres científicos, avaliação de projetos e editais, avaliações técnicas especializadas, bancas externas e pareceres para agências, órgãos reguladores ou entidades profissionais.',
  hint:'<b>Não informe teor confidencial.</b> Nota técnica registrada como produto vai em Produtos técnico-tecnológicos; aqui você pode indicar o vínculo.',
  resumo:['entidade','natureza','ano'],
  campos:[
   {id:'entidade',label:'Entidade',tipo:'text',obrig:1,larg:'full'},
   {id:'natureza',label:'Natureza',tipo:'select',opcoes:['Parecer científico','Avaliação de projeto ou edital','Avaliação técnica especializada','Banca externa','Parecer para agência de fomento','Parecer para órgão regulador','Parecer para entidade profissional'],obrig:1,larg:'half'},
   {id:'papelPar',label:'Papel',tipo:'select',opcoes:['Parecerista','Avaliador(a)','Membro de banca','Presidente de banca'],larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'quantidade',label:'Quantidade',tipo:'number',larg:'third'},
   {id:'vinculoPtt',label:'Produto técnico vinculado (se houver)',tipo:'text',larg:'half'},
   {id:'evidencia',label:'Evidência não sigilosa',tipo:'text',larg:'half'}
  ]},
 {id:'editorial', bloco:BLOCO_C, titulo:'Atuação editorial',
  desc:'Editor(a)-chefe, associado(a) ou convidado(a), membro de corpo ou conselho editorial, edição temática de periódico.',
  hint:'Revisão pontual de artigo vai em Pareceres.',
  resumo:['veiculo','funcao','inicio'],
  campos:[
   {id:'veiculo',label:'Periódico',tipo:'text',obrig:1,larg:'full'},
   {id:'funcao',label:'Função',tipo:'select',opcoes:['Editor(a)-chefe','Editor(a) associado(a)','Editor(a) convidado(a)','Corpo ou conselho editorial','Edição temática'],obrig:1,larg:'half'},
   {id:'issn',label:'ISSN ou link',tipo:'text',larg:'half'},
   {id:'circulacao',label:'Circulação',tipo:'select',opcoes:['Nacional','Internacional'],larg:'third'},
   {id:'pais',label:'País',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'relevancia',label:'Relevância do periódico para a área',tipo:'text',larg:'full'}
  ]},
 {id:'comites', bloco:BLOCO_C, titulo:'Comitês, conselhos e representações profissionais', aba:'Comitês e conselhos',
  desc:'Comitês de agências de fomento, conselhos profissionais, diretorias de sociedades científicas, comissões públicas ou regulatórias, comitês técnicos ou científicos, conselhos de saúde e comissões setoriais.',
  hint:'Registre a sua atuação efetiva.',
  resumo:['entidade','tipoCom','inicio'],
  campos:[
   {id:'entidade',label:'Entidade',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCom',label:'Tipo',tipo:'select',opcoes:['Comitê de agência de fomento','Conselho profissional','Diretoria de sociedade científica','Comissão pública ou regulatória','Comitê técnico ou científico','Conselho de saúde ou comissão setorial','Outro'],obrig:1,larg:'half'},
   {id:'funcaoCom',label:'Função',tipo:'text',obrig:1,larg:'half'},
   {id:'abrangencia',label:'Abrangência',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'contribuicao',label:'Contribuição',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'premios', bloco:BLOCO_C, titulo:'Prêmios, distinções e reconhecimentos', aba:'Prêmios e distinções',
  desc:'Prêmios científicos, de inovação, tecnológicos ou profissionais; trabalho orientado premiado; reconhecimento de serviço ou empresa; distinções nacionais e internacionais.',
  hint:'Relacione ao produto ou atividade premiada. Indicação ou participação não é prêmio.',
  resumo:['premio','concedente','ano'],
  campos:[
   {id:'premio',label:'Nome do prêmio ou distinção',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoPremio',label:'Tipo',tipo:'select',opcoes:['Prêmio científico','Prêmio de inovação','Prêmio tecnológico','Prêmio profissional','Trabalho orientado premiado','Reconhecimento de serviço ou empresa','Distinção'],larg:'half'},
   {id:'concedente',label:'Instituição concedente',tipo:'text',obrig:1,larg:'half'},
   {id:'objeto',label:'Objeto premiado (produto ou atividade)',tipo:'text',larg:'full'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'ambito',label:'Âmbito',tipo:'select',opcoes:['Regional','Nacional','Internacional'],larg:'third'},
   {id:'paisExt',label:'País (se internacional)',tipo:'text',larg:'third'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},

 /* ---------------- D. Impacto e transformação profissional ---------------- */
 {id:'divulgacao', bloco:BLOCO_D, titulo:'Divulgação, popularização da ciência e Ciência Aberta', aba:'Divulgação e Ciência Aberta',
  desc:'Palestras públicas, vídeos, podcasts, entrevistas, feiras, museus e exposições, rádio e TV, conteúdo de divulgação, comunicação com o setor-alvo, repositórios e dados abertos, ciência cidadã.',
  hint:'Ciência Aberta é uma alternativa, não uma obrigação. <b>Não exponha dados pessoais, clínicos ou resultados sob sigilo.</b>',
  resumo:['titulo','formato','ano'],
  campos:[
   {id:'titulo',label:'Título ou assunto',tipo:'text',obrig:1,larg:'full'},
   {id:'formato',label:'Formato',tipo:'select',opcoes:['Palestra pública','Vídeo','Podcast','Entrevista','Feira','Museu ou exposição','Rádio ou TV','Conteúdo de divulgação','Comunicação com o setor-alvo','Repositório ou dados abertos','Ciência cidadã','Outro'],obrig:1,larg:'half'},
   {id:'canal',label:'Canal ou veículo',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'alcance',label:'Alcance',tipo:'number',larg:'third'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'data',label:'Data',tipo:'date',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'licenca',label:'Licença (dados abertos)',tipo:'text',larg:'third'},
   {id:'link',label:'Link',tipo:'text',larg:'full'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'}
  ]},
 {id:'extensao', bloco:BLOCO_D, titulo:'Extensão, promoção da saúde, inclusão e sustentabilidade', aba:'Extensão e promoção da saúde',
  desc:'Campanhas de prevenção, educação em saúde, ações comunitárias, promoção de acesso à saúde, educação básica, segurança alimentar, sustentabilidade, equidade, acessibilidade e diversidade, ações com comunidades rurais.',
  hint:'Registre a sua contribuição e os resultados. Informe o público de forma agregada: <b>sem CPF nem prontuários</b>.',
  resumo:['titulo','tipoExt','inicio'],
  campos:[
   {id:'titulo',label:'Ação',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoExt',label:'Tipo',tipo:'select',opcoes:['Campanha de prevenção','Educação em saúde','Ação comunitária','Promoção de acesso à saúde','Educação básica','Segurança alimentar','Sustentabilidade','Equidade, acessibilidade e diversidade','Ação com comunidades rurais','Outro'],obrig:1,larg:'half'},
   {id:'idSigpex',label:'ID SIGPEX',tipo:'text',larg:'third'},
   {id:'parceiro',label:'Parceiro ou setor',tipo:'text',larg:'half'},
   {id:'publico',label:'Público (agregado)',tipo:'text',larg:'half'},
   {id:'territorio',label:'Território',tipo:'text',larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'ods',label:'ODS (opcional)',tipo:'text',larg:'third'},
   {id:'resultado',label:'Resultado',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'cursos', bloco:BLOCO_D, titulo:'Cursos, capacitações e educação permanente', aba:'Cursos e capacitações',
  desc:'Formação continuada, educação permanente em saúde, capacitação de equipes e gestores, oficinas técnicas, treinamento de profissionais de laboratório, indústria ou setor agroalimentar, cursos para professores ou agentes comunitários.',
  hint:'Distinga formação profissional externa (aqui), disciplina regular (Formação) e divulgação. Se já está no SIGPEX, informe o que ele não tem.',
  resumo:['titulo','tipoCurso','ano'],
  campos:[
   {id:'titulo',label:'Título',tipo:'text',obrig:1,larg:'full'},
   {id:'tipoCurso',label:'Tipo',tipo:'select',opcoes:['Formação continuada','Educação permanente em saúde','Capacitação de equipes e gestores','Oficina técnica','Treinamento de profissionais de laboratório','Treinamento para indústria ou setor agroalimentar','Curso para professores ou agentes comunitários','Outro'],obrig:1,larg:'half'},
   {id:'instituicao',label:'Instituição',tipo:'text',larg:'half'},
   {id:'publico',label:'Público',tipo:'text',larg:'half'},
   {id:'ano',label:'Ano',tipo:'year',obrig:1,larg:'third'},
   {id:'inicio',label:'Início',tipo:'date',larg:'third'},
   {id:'fim',label:'Fim',tipo:'date',larg:'third'},
   {id:'carga',label:'Carga horária (h)',tipo:'number',larg:'third'},
   {id:'alcance',label:'Participantes',tipo:'number',larg:'third'},
   {id:'aplicacao',label:'Aplicação prática',tipo:'textarea',larg:'full'},
   {id:'resultado',label:'Avaliação ou resultado',tipo:'textarea',larg:'full'},
   {id:'evidencia',label:'Evidência (link ou documento)',tipo:'text',larg:'full'}
  ]},
 {id:'transferencia', bloco:BLOCO_D, titulo:'Inovação, transferência e implementação no setor profissional', aba:'Transferência e implementação',
  desc:'Adoção de protocolo, processo ou tecnologia; implantação de teste ou diagnóstico; transferência de método ou software; licenciamento; startup ou spin-off; consultoria e assessoria; implantação de política pública; solução de gestão; tecnologia social ou agroalimentar.',
  hint:'Separe o produto desenvolvido (card PTT), a transferência, o uso e o impacto. Interesse declarado não prova impacto. Não há limite de palavras nem número fixo de casos nesta área.',
  resumo:['titulo','modalidade','dataTransf'],
  campos:[
   {id:'titulo',label:'Título da transferência ou implementação',tipo:'text',obrig:1,larg:'full'},
   {id:'produto',label:'PTT ou ação de origem (título ou ID já cadastrado)',tipo:'text',larg:'full'},
   {id:'modalidade',label:'Modalidade',tipo:'select',opcoes:['Adoção de protocolo, processo ou tecnologia','Implantação de teste ou diagnóstico','Transferência de método ou software','Licenciamento','Startup ou spin-off','Consultoria ou assessoria','Implantação de política pública','Solução de gestão','Tecnologia social ou agroalimentar','Outra'],obrig:1,larg:'half'},
   {id:'estagio',label:'Estágio de aplicação',tipo:'select',opcoes:['Oferta (ainda não adotado)','Em implantação','Adotado ou em uso','Com impacto observado'],larg:'half'},
   {id:'destinatario',label:'Destinatário externo',tipo:'text',obrig:1,larg:'half'},
   {id:'setor',label:'Setor',tipo:'select',opcoes:SETORES,larg:'third'},
   {id:'paisExt',label:'País (se destinatário estrangeiro)',tipo:'text',larg:'third'},
   {id:'dataTransf',label:'Data da transferência',tipo:'date',larg:'third'},
   {id:'discentes',label:'Com participação de discentes?',tipo:'radio',opcoes:SIM_NAO,larg:'third'},
   {id:'problema',label:'Problema atendido',tipo:'textarea',larg:'full'},
   {id:'resultado',label:'Resultados observados e beneficiários (agregados)',tipo:'textarea',larg:'full'},
   {id:'comprovacao',label:'Comprovação de uso ou interesse declarado (link, declaração, contrato)',tipo:'text',obrig:1,larg:'full'}
  ]},
 {id:'impacto', bloco:BLOCO_D, titulo:'Potenciais casos de impacto na sociedade', aba:'Casos de impacto',
  desc:'Casos com impacto econômico, social, político, ambiental, cultural, científico, tecnológico, em saúde e bem-estar, em ensino e aprendizagem ou em melhoria de processo ou serviço profissional.',
  hint:'São <b>candidatos</b>: o programa escolhe até 3 casos. A origem pode estar em até dois quadriênios anteriores, mas o impacto deve ser demonstrado em 2025–2028. Diferencie expectativa, entrega, adoção e transformação efetiva. Não informe dados de pacientes ou beneficiários.',
  resumo:['titulo','dimensao','anoOrigem'],
  campos:[
   {id:'titulo',label:'Título do caso',tipo:'text',obrig:1,larg:'full'},
   {id:'acoes',label:'Conjunto de ações e produtos (títulos ou IDs e datas)',tipo:'textarea',obrig:1,larg:'full'},
   {id:'autoria',label:'Autoria coletiva (docentes, discentes, egressos, técnicos e parceiros)',tipo:'text',obrig:1,larg:'full'},
   {id:'linha',label:'Linha, missão e setor profissional atendido',tipo:'text',obrig:1,larg:'full'},
   {id:'dimensao',label:'Dimensão do impacto',tipo:'multi',opcoes:['Econômico','Social','Político','Ambiental','Cultural','Científico','Tecnológico','Saúde e bem-estar','Ensino e aprendizagem','Melhoria de processo ou serviço profissional'],obrig:1,larg:'full'},
   {id:'problema',label:'Problema, demanda e contexto (situação anterior)',tipo:'textarea',obrig:1,larg:'full'},
   {id:'beneficiarios',label:'Beneficiários e atores externos (agregados)',tipo:'text',obrig:1,larg:'full'},
   {id:'anoOrigem',label:'Ano de origem',tipo:'number',obrig:1,larg:'third'},
   {id:'periodo',label:'Período do impacto',tipo:'text',obrig:1,larg:'third',ajuda:'dentro de 2025–2028'},
   {id:'abrangencia',label:'Abrangência territorial',tipo:'select',opcoes:ABRANG,larg:'third'},
   {id:'mudanca',label:'Mudança observada e contribuição do programa',tipo:'textarea',obrig:1,larg:'full'},
   {id:'metrica',label:'Métrica e unidade (com fonte e período)',tipo:'text',larg:'full',ajuda:'não invente valores'},
   {id:'evidencia',label:'Evidências e repercussões (link, declaração externa)',tipo:'text',obrig:1,larg:'full'},
   {id:'justificativa',label:'Justificativa do destaque',tipo:'textarea',larg:'full'}
  ]}
];

/* ATIVIDADES COLETIVAS — cada docente cadastra o que fez e indica o papel; a consolidação do programa
   junta os registros repetidos (mesma categoria, ano, título e início). */
const COLETIVAS = ['producaoBib','ptt','tccs','formacao','internacional','convenios','solidariedade','projetos','eventos','premios','divulgacao','extensao','cursos','transferencia','impacto'];
const PAPEIS = {
  producaoBib:['Primeiro(a) autor(a)','Autor(a) correspondente','Coautor(a)'],
  ptt:['Autor(a) ou inventor(a) principal','Coautor(a) ou coinventor(a)'],
  tccs:['Orientador(a)','Coorientador(a)'],
  formacao:['Responsável','Orientador(a)','Coorientador(a)','Supervisor(a)','Participante'],
  internacional:['Coordenador(a) ou responsável','Participante','Orientador(a) ou supervisor(a)'],
  eventos:['Organização','Comissão científica','Conferência ou palestra','Apresentação de trabalho','Participação (ouvinte)'],
  premios:['Premiado(a)','Orientador(a) do trabalho premiado','Membro da equipe premiada'],
  cursos:['Coordenador(a)','Ministrante'],
  transferencia:['Coordenador(a) ou responsável','Participante','Aplicação'],
  impacto:['Coordenador(a) ou responsável','Participante']
};
const PAPEL_CURTO_AREA = {'Primeiro(a) autor(a)':'1º autor','Autor(a) correspondente':'correspondente','Coautor(a)':'coautor','Responsável':'resp.','Supervisor(a)':'superv.',
  'Coordenador(a) ou responsável':'coord.','Orientador(a) ou supervisor(a)':'orient.','Organização':'org.','Comissão científica':'com. científica','Conferência ou palestra':'palestra',
  'Apresentação de trabalho':'apresentação','Participação (ouvinte)':'ouvinte','Premiado(a)':'premiado','Orientador(a) do trabalho premiado':'orient.','Membro da equipe premiada':'equipe','Ministrante':'ministrante','Aplicação':'aplicação'};
/* Categorias cujos itens podem continuar valendo no ano seguinte */
const CONTINUAM = ['formacao','internacional','convenios','solidariedade','projetos','editorial','comites','extensao'];
/* O que o docente NÃO cadastra */
const FONTES = [
  '<b>Disciplinas oferecidas pelo seu programa, orientações e bancas internas</b>: CAPG/secretaria',
  '<b>Percentis dos artigos, estratos de PTT e indicadores</b>: calculados pelo programa'
];
const NAO_CADASTRAR = 'as disciplinas oferecidas pelo seu programa, orientações e bancas internas (CAPG), nem percentis, estratos e indicadores, que o programa calcula';

/* INTERNACIONALIZAÇÃO NO PAINEL DO PROGRAMA — junta as atividades internacionais de todos os cards
   nas 4 dimensões da aba "Internacionalização" (B 3.1.1). classificar() devolve o(s) tipo(s) da aba ou null. */
const ehExterior = v => !!v && !/^(brasil|brazil|br)$/i.test(String(v).trim());
const INTERNACIONALIZACAO = {
  titulo: 'Internacionalização (ficha, item 3.1.1)',
  dimensoes: INTERNACIONAL,
  classificar(c, it){
    const intl = v => v==='Internacional';
    switch(c){
      case 'internacional': return it.subtipo;
      case 'producaoBib': return (it.coautoria||[]).includes('Pesquisador(es) de instituição estrangeira') || ehExterior(it.paisExt) ? 'Artigo em coautoria com grupo estrangeiro' : null;
      case 'ptt': return it.coopIntl==='Sim' || ehExterior(it.paisExt) ? 'PTT desenvolvido em cooperação internacional' : null;
      case 'transferencia': return ehExterior(it.paisExt) ? 'Transferência de conhecimento/tecnologia a instituição estrangeira' : null;
      case 'convenios':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        if(/Rede/.test(it.natureza||'')) return 'Participação em rede científica ou profissional internacional';
        if(/empresa|Indústria|Laboratório|Serviço de saúde/i.test(it.natureza||'')) return 'Parceria tecnológica com empresa, laboratório ou serviço estrangeiro';
        return 'Participação em convênio oficial com instituição estrangeira';
      case 'projetos':
        if(!(intl(it.ambito) || ehExterior(it.paisExt))) return null;
        if(/^Edital/.test(it.tipoProj||'')) return 'Participação em edital internacional';
        if(/financiamento|Patrocínio/i.test(it.tipoProj||'')) return 'Captação de recursos de agência internacional';
        return 'Coordenação/participação em projeto de cooperação internacional';
      case 'eventos':
        if(!(intl(it.abrangencia) || ehExterior(it.pais))) return null;
        if(/^organiza|comiss/i.test(it.papel||'')) return 'Comissão organizadora de congresso internacional';
        if(/palestra|confer|apresenta/i.test(it.papel||'')) return 'Conferência/palestra ou apresentação em evento internacional';
        return null;
      case 'editorial': return intl(it.circulacao) || ehExterior(it.pais) ? 'Editor ou membro de corpo editorial de periódico internacional' : null;
      case 'comites':
        if(!(intl(it.abrangencia) || ehExterior(it.paisExt))) return null;
        if(it.tipoCom==='Comitê de agência de fomento') return 'Participação em comitê internacional de agência de fomento';
        if(it.tipoCom==='Diretoria de sociedade científica') return 'Atuação em diretoria de sociedade científica internacional';
        return 'Outra interação internacional relevante ao perfil profissional';
      case 'premios': return intl(it.ambito) || ehExterior(it.paisExt) ? 'Prêmio ou reconhecimento internacional' : null;
    }
    return null;
  },
  pais: it => [it.pais, it.paisExt].find(ehExterior) || ''
};
/* Valores em R$ que o painel do docente soma por ano (null = sem esse indicador) */
const RECURSOS = {cat:'projetos', campo:'valor', rotulo:'Recursos em projetos'};

/* EXEMPLO — docente fictício (anos-base 2025 e 2026) */
const EXEMPLO_NOME = 'Docente Exemplo (simulação)', EXEMPLO_PROG = 'PPGEX – Programa Profissional Fictício';
const EXEMPLO = {
 producaoBib:[{titulo:'Avaliação fictícia de protocolo de cuidado na atenção básica', tipoProd:'Artigo científico', ano:2026, doi:'10.0000/exemplo.2026.010', veiculo:'Revista Fictícia de Saúde', linha:'Linha fictícia de cuidado', autores:'Docente Exemplo; Ana Teste da Silva', coautoria:['Discente(s)'], tcc:'Dissertação de Ana Teste da Silva', destaque:'Sim', justDestaque:'Resultado direto de dissertação aplicada no serviço.'}],
 ptt:[{titulo:'Protocolo fictício de triagem nutricional', tipoPtt:'Protocolo ou POP', ano:2026, idProduto:'NIT-0000', linha:'Linha fictícia de cuidado', autores:'Docente Exemplo; Ana Teste da Silva; enfermeira do serviço', coautoria:['Discente(s)','Profissional(is) do setor-alvo'], setor:'Serviços de saúde/SUS', estagio:'Implantado ou adotado', registroPI:'Não se aplica', problema:'Falta de triagem padronizada nas unidades.', inovacao:'Instrumento curto validado para uso em 5 minutos.', destaque:'Sim', justDestaque:'Adotado por 4 unidades de saúde.'}],
 tccs:[{titulo:'Dissertação fictícia sobre triagem nutricional', nivel:'Mestrado profissional', ano:2026, discente:'Ana Teste da Silva', linha:'Linha fictícia de cuidado', produto:'Protocolo fictício de triagem nutricional', problema:'Triagem nutricional inexistente na atenção básica.', inovacao:'Instrumento adaptado à realidade local.', justificativa:'Gerou produto adotado pelo serviço e artigo publicado.'}],
 formacao:[{descricao:'Formação em serviço fictícia em vigilância nutricional', tipoForm:'Formação em serviço', instituicao:'Secretaria Municipal de Saúde (fictícia)', publico:'Equipes de saúde da família', inicio:'2026-03-01', fim:'2026-07-15', discentes:'Sim', resultado:'40 profissionais formados.'}],
 internacional:[{titulo:'Visita técnica a serviço de saúde em Lisboa (fictício)', subtipo:'Atuação como visitante em instituição, serviço ou centro de pesquisa estrangeiro', instituicao:'Serviço fictício de saúde de Lisboa', pais:'Portugal', setor:'Serviços de saúde/SUS', inicio:'2026-04-06', fim:'2026-04-24', financiamento:'Agência fictícia', resultado:'Troca de protocolos e projeto conjunto em preparação.'}],
 convenios:[{titulo:'Parceria fictícia com a Secretaria Municipal de Saúde', organizacao:'Secretaria Municipal de Saúde (fictícia)', natureza:'Serviço de saúde/SUS', situacao:'Acordo firmado', idAcordo:'23080.000000/2026-11', ambito:'Nacional', inicio:'2026-02-01', fim:'2028-01-31', problema:'Demanda por qualificação da triagem nutricional.', resultados:'Protocolo implantado em 4 unidades.'}],
 solidariedade:[{instituicao:'Rede de saúde de município do interior (fictício)', modalidade:'Interiorização', territorio:'Oeste de SC (fictício)', publico:'Profissionais de saúde', inicio:'2026-05-01', fim:'2026-11-30', contribuicao:'Oficinas e apoio técnico à implantação do protocolo.'}],
 projetos:[{titulo:'Triagem nutricional na atenção básica (fictício)', tipoProj:'Projeto demandado por setor profissional', idProjeto:'SIGPEX 000000', setorDemandante:'Secretaria Municipal de Saúde', agencia:'Agência Fictícia de Fomento', edital:'Chamada PPSUS (fictícia)', situacao:'Em andamento', ambito:'Nacional', inicio:'2026-03-01', fim:'2028-02-28', linha:'Linha fictícia de cuidado', discentes:'Sim', valor:120000, resultado:'Protocolo validado e implantado.'}],
 eventos:[{evento:'Jornada Fictícia de Saúde Coletiva', tipoEv:'Jornada profissional', instituicao:'UFSC', ano:2026, inicio:'2026-09-15', abrangencia:'Regional', publicoEv:'Profissional', discentes:'Sim'}],
 pareceres:[{entidade:'Agência Fictícia de Fomento', natureza:'Avaliação de projeto ou edital', papelPar:'Avaliador(a)', ano:2026, ambito:'Nacional', quantidade:4}],
 editorial:[{veiculo:'Revista Fictícia de Saúde', funcao:'Editor(a) associado(a)', issn:'0000-0000', circulacao:'Nacional', pais:'Brasil', inicio:'2025-01-01'}],
 comites:[{entidade:'Conselho Municipal de Saúde (fictício)', tipoCom:'Conselho de saúde ou comissão setorial', funcaoCom:'Conselheiro(a) representante da universidade', abrangencia:'Local', inicio:'2025-06-01', contribuicao:'Parecer sobre o plano municipal de alimentação.'}],
 premios:[{premio:'Prêmio fictício de inovação no SUS', tipoPremio:'Prêmio de inovação', concedente:'Associação Fictícia de Saúde Pública', objeto:'Protocolo fictício de triagem nutricional', ano:2026, ambito:'Nacional'}],
 divulgacao:[{titulo:'Vídeo fictício sobre alimentação na primeira infância', formato:'Vídeo', canal:'Canal do programa (fictício)', publico:'Famílias', alcance:8000, ano:2026, data:'2026-05-12', discentes:'Sim'}],
 extensao:[{titulo:'Educação alimentar em escolas rurais (fictício)', tipoExt:'Segurança alimentar', idSigpex:'000001', parceiro:'Escolas rurais do município (fictício)', publico:'Cerca de 300 estudantes', territorio:'Zona rural (fictícia)', inicio:'2026-03-01', fim:'2026-11-30', discentes:'Sim', ods:'ODS 2, ODS 3', resultado:'Cardápios revisados em 6 escolas.'}],
 cursos:[{titulo:'Capacitação fictícia de agentes comunitários em triagem nutricional', tipoCurso:'Curso para professores ou agentes comunitários', instituicao:'Secretaria Municipal de Saúde (fictícia)', publico:'Agentes comunitários de saúde', ano:2026, inicio:'2026-06-08', carga:16, alcance:45, aplicacao:'Uso imediato do protocolo nas visitas domiciliares.'}],
 transferencia:[{titulo:'Implantação do protocolo de triagem na rede municipal (fictício)', produto:'Protocolo fictício de triagem nutricional', modalidade:'Adoção de protocolo, processo ou tecnologia', estagio:'Adotado ou em uso', destinatario:'Secretaria Municipal de Saúde (fictícia)', setor:'Serviços de saúde/SUS', dataTransf:'2026-08-01', discentes:'Sim', problema:'Ausência de triagem padronizada.', resultado:'4 unidades usando o protocolo; cerca de 1.200 triagens no semestre.', comprovacao:'Portaria municipal fictícia nº 00/2026'}],
 impacto:[{titulo:'Triagem nutricional na rede de atenção básica (fictício)', acoes:'Dissertação (2025), protocolo (2026), formação em serviço (2026), implantação (2026)', autoria:'Docente Exemplo; Ana Teste da Silva; equipes da Secretaria Municipal', linha:'Linha fictícia de cuidado; setor: atenção básica do SUS', dimensao:['Saúde e bem-estar','Melhoria de processo ou serviço profissional'], problema:'Não havia triagem nutricional padronizada nas unidades.', beneficiarios:'Usuários de 4 unidades de saúde', anoOrigem:2025, periodo:'2026', abrangencia:'Local', mudanca:'Triagem passou a ser rotina e os encaminhamentos aumentaram.', metrica:'1.200 triagens no 2º semestre de 2026 (dados agregados da secretaria)', evidencia:'Portaria municipal fictícia nº 00/2026'}]
};
const CONTAGEM_EXEMPLO = {
  2025:{producaoBib:2, ptt:1, tccs:1, formacao:2, internacional:0, convenios:1, solidariedade:0, projetos:1, eventos:2, pareceres:1, editorial:1, comites:1, premios:0, divulgacao:1, extensao:1, cursos:1, transferencia:0, impacto:0},
  2026:{producaoBib:4, ptt:2, tccs:1, formacao:2, internacional:1, convenios:2, solidariedade:1, projetos:2, eventos:3, pareceres:1, editorial:1, comites:1, premios:1, divulgacao:2, extensao:2, cursos:1, transferencia:1, impacto:1}
};
const VARIA_EXEMPLO = {
  producaoBib:{titulo:['Avaliação fictícia de protocolo de cuidado na atenção básica','Revisão fictícia sobre triagem nutricional','Nutritional screening in primary care: a pilot (fictício)','Capítulo fictício sobre educação alimentar'],
    tipoProd:['Artigo científico','Artigo de revisão','Artigo científico','Capítulo de livro'], coautoria:[['Discente(s)'],['Egresso(s) (até 5 anos da defesa)'],['Discente(s)','Pesquisador(es) de instituição estrangeira'],[]], paisExt:['','','Espanha',''], destaque:['Sim','Não','Não','Não']},
  ptt:{titulo:['Protocolo fictício de triagem nutricional','Aplicativo fictício de acompanhamento nutricional'], tipoPtt:['Protocolo ou POP','Software'], coopIntl:['Não','Sim'], paisExt:['','Espanha']},
  formacao:{descricao:['Formação em serviço fictícia em vigilância nutricional','Orientação fictícia de projeto aplicado'], tipoForm:['Formação em serviço','Orientação de projeto aplicado']},
  convenios:{titulo:['Parceria fictícia com a Secretaria Municipal de Saúde','Parceria fictícia com cooperativa de alimentos'], natureza:['Serviço de saúde/SUS','Cooperativa']},
  projetos:{titulo:['Triagem nutricional na atenção básica (fictício)','Rede ibero-americana de nutrição comunitária (fictício)'], valor:[120000,60000], ambito:['Nacional','Internacional'], paisExt:['','Espanha'], tipoProj:['Projeto demandado por setor profissional','Edital aprovado']},
  eventos:{evento:['Jornada Fictícia de Saúde Coletiva','Congreso Iberoamericano Ficticio de Nutrición','Workshop técnico fictício para a indústria'], abrangencia:['Regional','Internacional','Local'], pais:['','Espanha','']},
  divulgacao:{titulo:['Vídeo fictício sobre alimentação na primeira infância','Dados abertos fictícios da triagem (agregados)'], formato:['Vídeo','Repositório ou dados abertos']},
  extensao:{titulo:['Educação alimentar em escolas rurais (fictício)','Campanha fictícia de prevenção da anemia'], tipoExt:['Segurança alimentar','Campanha de prevenção']}
};
function AJUSTE_EXEMPLO(c, it, ano, i){ if(c.id==='projetos' && ano===2025) it.valor = 70000; }
