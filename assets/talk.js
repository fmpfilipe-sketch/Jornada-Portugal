/* Conteúdo da apresentação. Partilhado pelo browser e pela API (UMD).
   Para editar textos, mexe só neste ficheiro. */
(function (root) {
  const TALK = {
    id: 'mateo',
    titulo: 'O Mateo quer estudar em Portugal',
    slides: [

      {
        type: 'title',
        pt: { kicker: 'Estudar Portugal', title: 'O Mateo quer estudar em Portugal', text: 'Três conselheiros, uma decisão. Hoje ajudas tu a escolher.' },
        es: { kicker: 'Estudar Portugal', title: 'Mateo quiere estudiar en Portugal', text: 'Tres consejeros, una decisión. Hoy ayudas tú a elegir.' },
        notes: 'Boa tarde. Peguem no telemóvel e leiam o código QR. Durante a sessão vão ser vocês a decidir por um rapaz chamado Mateo.'
      },

      {
        type: 'say', who: 'mateo', mood: 'happy',
        pt: { bubble: 'Olá!', text: 'Sou o Mateo, tenho 18 anos e vivo em Cuenca, no Equador. Quero estudar Engenharia Informática em Portugal.' },
        es: { bubble: '¡Hola!', text: 'Soy Mateo, tengo 18 años y vivo en Cuenca, Ecuador. Quiero estudiar Ingeniería Informática en Portugal.' },
        notes: 'Apresentar o Mateo. Acabou o bachillerato, a família apoia, e ele nunca saiu do Equador.'
      },

      {
        type: 'vote', q: 'q1', kind: 'poll',
        pt: { title: 'Se fosses o Mateo, em quem confiavas mais para preparar esta mudança?', explain: 'Guardamos esta resposta. No fim fazemos a mesma pergunta.' },
        es: { title: 'Si fueras Mateo, ¿en quién confiarías más para preparar este cambio?', explain: 'Guardamos esta respuesta. Al final haremos la misma pregunta.' },
        options: [
          { id: 'a', pt: 'Numa agência do meu país', es: 'En una agencia de mi país' },
          { id: 'b', pt: 'Numa ferramenta de inteligência artificial', es: 'En una herramienta de inteligencia artificial' },
          { id: 'c', pt: 'Em quem vive e trabalha em Portugal', es: 'En quien vive y trabaja en Portugal' },
          { id: 'd', pt: 'Na família e nos amigos', es: 'En la familia y los amigos' }
        ],
        notes: 'Primeira votação, sem resposta certa. Comentar o resultado sem o desvalorizar e dizer que voltamos a esta pergunta no fim.'
      },

      {
        type: 'cast',
        pt: { title: 'Três portas onde o Mateo pode bater', text: 'Uma agência que promete muito. Uma máquina que responde a tudo e não responde por nada. E uma equipa que vive em Portugal.' },
        es: { title: 'Tres puertas donde Mateo puede tocar', text: 'Una agencia que promete mucho. Una máquina que responde a todo y no responde por nada. Y un equipo que vive en Portugal.' },
        lines: {
          agencia: { pt: 'Mando-te para Portugal em três meses! Tudo incluído, tudo garantido.', es: '¡Te mando a Portugal en tres meses! Todo incluido, todo garantizado.' },
          ia: { pt: 'Claro! Aqui tens uma lista de 27 passos para estudar em Portugal…', es: '¡Claro! Aquí tienes una lista de 27 pasos para estudiar en Portugal…' },
          ep: { pt: 'Moro cá. Conheço as universidades, os prazos e as ruas onde vais viver.', es: 'Vivo aquí. Conozco las universidades, los plazos y las calles donde vas a vivir.' }
        },
        notes: 'Apresentar os três: Don Garantizado (agência no Equador), o ChatBot e a Inês, da Estudar Portugal, em Lisboa. A partir daqui, em cada ronda, ouvimos primeiro a agência e a IA.'
      },

      /* REFLEXÃO 1 · simples ou complicado */
      {
        type: 'vote', q: 'r1', kind: 'poll', reflect: true,
        pt: {
          title: 'Vir estudar para Portugal: é um projeto simples ou complicado?',
          explain: 'Escolher o curso, candidatar-se, aprender a língua, apostilar documentos, pedir o visto, encontrar casa, tirar o NIF, abrir conta, pedir a autorização de residência. Nenhum destes passos é impossível. Feitos fora de ordem, ou com a informação errada, saem caros. Vamos percorrê-los com o Mateo.',
          ines: 'Ninguém tem de fazer isto sozinho, nem às cegas.'
        },
        es: {
          title: 'Venir a estudiar a Portugal: ¿es un proyecto simple o complicado?',
          explain: 'Elegir la carrera, postular, aprender el idioma, apostillar documentos, pedir la visa, encontrar vivienda, sacar el NIF, abrir una cuenta, pedir el permiso de residencia. Ninguno de estos pasos es imposible. Hechos en desorden, o con la información equivocada, salen caros. Vamos a recorrerlos con Mateo.',
          ines: 'Nadie tiene que hacer esto solo, ni a ciegas.'
        },
        options: [
          { id: 'a', pt: 'Simples: basta escolher o curso e comprar o bilhete', es: 'Simple: basta elegir la carrera y comprar el pasaje' },
          { id: 'b', pt: 'Complicado: são muitos passos e muitos papéis', es: 'Complicado: son muchos pasos y muchos papeles' },
          { id: 'c', pt: 'Simples, se tiver quem me guie pela ordem certa', es: 'Simple, si tengo quien me guíe en el orden correcto' },
          { id: 'd', pt: 'Tão complicado que tenho medo de começar', es: 'Tan complicado que me da miedo empezar' }
        ],
        notes: 'Não comentar quem tem razão. Deixar a lista de passos no ecrã alguns segundos: a sala percebe sozinha o tamanho do projeto.'
      },

      /* RONDA 1 · curso */
      {
        type: 'scene', round: 1,
        pt: { title: 'Escolher o curso', text: 'O Mateo quer Informática. Antes de escolher, pede conselho.' },
        es: { title: 'Elegir la carrera', text: 'Mateo quiere Informática. Antes de elegir, pide consejo.' },
        lines: {
          agencia: { pt: 'Tenho a universidade perfeita para ti. Vaga garantida! Só pagas hoje a inscrição: 900 dólares.', es: 'Tengo la universidad perfecta para ti. ¡Plaza garantizada! Solo pagas hoy la inscripción: 900 dólares.' },
          ia: { pt: 'Segundo os rankings internacionais, estas são as 10 melhores universidades portuguesas para Informática…', es: 'Según los rankings internacionales, estas son las 10 mejores universidades portuguesas para Informática…' }
        },
        notes: 'Ler as duas falas com teatralidade. Perguntar à sala se alguém já recebeu uma proposta assim.'
      },
      {
        type: 'vote', q: 'q2', kind: 'quiz', correct: 'c', round: 1,
        pt: {
          title: 'Antes de pagar seja o que for, o que deve o Mateo confirmar?',
          explain: 'Em Portugal, cada universidade e cada politécnico abre o seu próprio concurso para estudantes internacionais, com vagas, prazos, provas e propinas próprios. Ninguém de fora pode garantir uma vaga. E um ranking mundial não diz se o curso aceita o teu bachillerato nem quanto vais pagar.',
          ines: 'Antes de pagares a alguém, lemos juntos o edital de cada instituição.'
        },
        es: {
          title: 'Antes de pagar cualquier cosa, ¿qué debe confirmar Mateo?',
          explain: 'En Portugal, cada universidad y cada politécnico abre su propio concurso para estudiantes internacionales, con plazas, plazos, pruebas y costos propios. Nadie de afuera puede garantizar una plaza. Y un ranking mundial no te dice si la carrera acepta tu bachillerato ni cuánto vas a pagar.',
          ines: 'Antes de pagarle a nadie, leemos juntos la convocatoria de cada institución.'
        },
        options: [
          { id: 'a', from: 'agencia', pt: 'Nada. Se a vaga está garantida, pago já', es: 'Nada. Si la plaza está garantizada, pago ya' },
          { id: 'b', from: 'ia', pt: 'Qual é a universidade mais bem colocada nos rankings', es: 'Cuál es la universidad mejor ubicada en los rankings' },
          { id: 'c', from: 'ep', pt: 'Se a instituição tem candidaturas abertas para estudantes internacionais, o que exige e quanto custa a propina', es: 'Si la institución tiene postulaciones abiertas para estudiantes internacionales, qué exige y cuánto cuesta la matrícula anual (propina)' }
        ],
        notes: 'Depois de revelar: a vaga depende do concurso da instituição, não de quem vende. Mostrar que o ranking não responde à pergunta que importa.'
      },

      /* RONDA 2 · língua */
      {
        type: 'scene', round: 2,
        pt: { title: 'A língua', text: 'O Mateo fala espanhol e um pouco de inglês. Português, nunca estudou.' },
        es: { title: 'El idioma', text: 'Mateo habla español y un poco de inglés. Portugués, nunca estudió.' },
        lines: {
          agencia: { pt: 'Português? Calma, é quase igual ao espanhol. Lá toda a gente te percebe.', es: '¿Portugués? Tranquilo, es casi igual al español. Allá todos te entienden.' },
          ia: { pt: 'Dica: em Portugal diga «ônibus» e «celular». As aulas costumam ser em inglês.', es: 'Consejo: en Portugal di «ônibus» y «celular». Las clases suelen ser en inglés.' }
        },
        notes: 'Brincar com o «ônibus»: a IA mistura o português do Brasil com o de Portugal.'
      },
      {
        type: 'vote', q: 'q3', kind: 'quiz', correct: 'c', round: 2,
        pt: {
          title: 'Em que língua vão ser as aulas da licenciatura do Mateo?',
          explain: 'A maior parte das licenciaturas em Portugal é dada em português, e o de cá soa muito diferente do do Brasil: aqui anda-se de autocarro e liga-se do telemóvel. A Estudar Portugal tem cursos de português pensados para quem chega da América Latina.',
          ines: 'Quem percebe as aulas desde a primeira semana não perde o primeiro semestre.'
        },
        es: {
          title: '¿En qué idioma serán las clases de la carrera de Mateo?',
          explain: 'La mayoría de las licenciaturas en Portugal se dictan en portugués, y el de aquí suena muy distinto al de Brasil: aquí se anda en «autocarro» y se llama desde el «telemóvel». Estudar Portugal tiene cursos de portugués pensados para quien llega de América Latina.',
          ines: 'Quien entiende las clases desde la primera semana no pierde el primer semestre.'
        },
        options: [
          { id: 'a', from: 'agencia', pt: 'Em espanhol: é parecido e os professores percebem', es: 'En español: es parecido y los profesores entienden' },
          { id: 'b', from: 'ia', pt: 'Em inglês: as universidades são internacionais', es: 'En inglés: las universidades son internacionales' },
          { id: 'c', from: 'ep', pt: 'Quase sempre em português, e muitas instituições pedem um nível mínimo comprovado', es: 'Casi siempre en portugués, y muchas instituciones piden un nivel mínimo comprobado' }
        ],
        notes: 'Há mestrados e alguns cursos em inglês, mas na licenciatura o normal é português. Falar dos cursos de português da Estudar Portugal.'
      },

      /* RONDA 3 · documentos */
      {
        type: 'scene', round: 3,
        pt: { title: 'Os documentos', text: 'Diploma do bachillerato, certificado de notas, passaporte. Tudo emitido no Equador.' },
        es: { title: 'Los documentos', text: 'Título de bachiller, récord de notas, pasaporte. Todo emitido en Ecuador.' },
        lines: {
          agencia: { pt: 'Manda-me fotocópias pelo WhatsApp e eu trato de tudo.', es: 'Mándame fotocopias por WhatsApp y yo me encargo de todo.' },
          ia: { pt: 'Traduza todos os documentos para inglês e reconheça-os no consulado.', es: 'Traduce todos los documentos al inglés y reconócelos en el consulado.' }
        },
        notes: 'Perguntar quem já tratou de uma apostila. Normalmente ninguém sabe ao certo.'
      },
      {
        type: 'vote', q: 'q4', kind: 'quiz', correct: 'c', round: 3,
        pt: {
          title: 'Para o diploma e as notas do Equador valerem em Portugal, o que costuma ser pedido?',
          explain: 'O Equador e Portugal fazem parte da Convenção da Apostila de Haia, por isso os documentos equatorianos são legalizados com a apostila, tratada no Equador antes de viajar. Cada instituição diz se aceita documentos em espanhol ou se quer tradução. Errar aqui custa semanas.',
          ines: 'Damos ao Mateo a lista certa para a instituição dele, e não uma lista genérica.'
        },
        es: {
          title: 'Para que el título y las notas de Ecuador tengan validez en Portugal, ¿qué se suele pedir?',
          explain: 'Ecuador y Portugal forman parte de la Convención de la Apostilla de La Haya, así que los documentos ecuatorianos se legalizan con la apostilla, que se tramita en Ecuador antes de viajar. Cada institución indica si acepta documentos en español o si pide traducción. Equivocarse aquí cuesta semanas.',
          ines: 'Le damos a Mateo la lista correcta para su institución, no una lista genérica.'
        },
        options: [
          { id: 'a', from: 'agencia', pt: 'Fotocópias simples chegam', es: 'Basta con fotocopias simples' },
          { id: 'b', from: 'ia', pt: 'Tradução de tudo para inglês', es: 'Traducción de todo al inglés' },
          { id: 'c', from: 'ep', pt: 'Apostila de Haia nos originais e, se a instituição pedir, tradução para português', es: 'Apostilla de La Haya en los originales y, si la institución lo pide, traducción al portugués' }
        ],
        notes: 'A apostila trata-se no Equador. Depois de chegar a Portugal já é tarde e caro.'
      },

      /* RONDA 4 · visto */
      {
        type: 'scene', round: 4,
        pt: { title: 'O visto', text: 'O Mateo foi aceite. Agora precisa de autorização para viver em Portugal.' },
        es: { title: 'La visa', text: 'Mateo fue admitido. Ahora necesita autorización para vivir en Portugal.' },
        lines: {
          agencia: { pt: 'O visto sai rápido. Pagas mais 500 dólares e numa semana tens tudo.', es: 'La visa sale rápido. Pagas 500 dólares extra y en una semana la tienes.' },
          ia: { pt: 'Para obter o visto de estudante, faça o pedido no SEF, o Serviço de Estrangeiros e Fronteiras.', es: 'Para obtener la visa de estudiante, solicítala en el SEF, el Servicio de Extranjeros y Fronteras.' }
        },
        notes: 'Momento forte: a IA dá uma resposta segura e desatualizada.'
      },
      {
        type: 'vote', q: 'q5', kind: 'quiz', correct: 'c', round: 4,
        pt: {
          title: 'O que é verdade sobre o visto de estudo do Mateo?',
          explain: 'O SEF foi extinto em outubro de 2023 e as autorizações de residência passaram para a AIMA. Um chatbot treinado com informação antiga não sabe isso. O visto é decidido pelo Estado português, não há pagamentos «extra» que o acelerem, e entrar como turista para resolver depois é o caminho mais curto para ter problemas.',
          ines: 'Preparamos o pedido peça a peça, com os documentos que os serviços consulares pedem hoje.'
        },
        es: {
          title: '¿Qué es verdad sobre la visa de estudio de Mateo?',
          explain: 'El SEF fue extinguido en octubre de 2023 y los permisos de residencia pasaron a la AIMA. Un chatbot entrenado con información vieja no lo sabe. La visa la decide el Estado portugués, no hay pagos «extra» que la aceleren, y entrar como turista para arreglarlo después es el camino más corto hacia los problemas.',
          ines: 'Preparamos la solicitud pieza por pieza, con los documentos que los servicios consulares piden hoy.'
        },
        options: [
          { id: 'a', from: 'agencia', pt: 'Com um pagamento extra, sai numa semana', es: 'Con un pago extra, sale en una semana' },
          { id: 'b', from: 'ia', pt: 'Pede-se ao SEF', es: 'Se solicita al SEF' },
          { id: 'c', from: 'ep', pt: 'Pede-se aos serviços consulares de Portugal, com carta de admissão, meios de subsistência, seguro e alojamento', es: 'Se solicita en los servicios consulares de Portugal, con carta de admisión, medios de subsistencia, seguro y alojamiento' },
          { id: 'd', pt: 'Entra como turista e trata de tudo em Portugal', es: 'Entra como turista y lo arregla todo en Portugal' }
        ],
        notes: 'Sublinhar a diferença entre ter informação e ter informação atual. SEF extinto a 29 de outubro de 2023, substituído pela AIMA.'
      },

      /* REFLEXÃO 2 · confiar na IA */
      {
        type: 'vote', q: 'r2', kind: 'poll', reflect: true,
        pt: {
          title: 'Devo confiar na informação que a IA me dá?',
          explain: 'A IA é ótima para começar a pesquisar e para tirar dúvidas gerais. O problema é que responde com a mesma segurança quando acerta e quando erra, como acabámos de ver com o SEF. Num processo com prazos e documentos oficiais, cada resposta tem de ser confirmada por quem lida com isto todos os dias.',
          ines: 'Usa a IA para fazer perguntas. Para decidir, fala com quem está cá.'
        },
        es: {
          title: '¿Debo confiar en la información que me da la IA?',
          explain: 'La IA es muy buena para empezar a investigar y resolver dudas generales. El problema es que responde con la misma seguridad cuando acierta y cuando se equivoca, como acabamos de ver con el SEF. En un proceso con plazos y documentos oficiales, cada respuesta debe confirmarla alguien que trabaja con esto todos los días.',
          ines: 'Usa la IA para hacer preguntas. Para decidir, habla con quien está aquí.'
        },
        options: [
          { id: 'a', pt: 'Sim, sabe mais do que qualquer pessoa', es: 'Sí, sabe más que cualquier persona' },
          { id: 'b', pt: 'Sim, mas confirmo com quem conhece a realidade', es: 'Sí, pero lo confirmo con quien conoce la realidad' },
          { id: 'c', pt: 'Não, nunca uso IA', es: 'No, nunca uso IA' },
          { id: 'd', pt: 'Depende do assunto', es: 'Depende del tema' }
        ],
        notes: 'Não demonizar a IA: a sala usa-a todos os dias. A mensagem é que a IA não responde pelas consequências.'
      },

      /* RONDA 5 · casa */
      {
        type: 'scene', round: 5,
        pt: { title: 'A casa', text: 'O Mateo encontrou um anúncio: T1 em Lisboa por 350 € por mês. O senhorio está fora do país e pede a caução por transferência antes de mostrar a casa.' },
        es: { title: 'La vivienda', text: 'Mateo encontró un anuncio: departamento en Lisboa por 350 € al mes. El dueño está fuera del país y pide la garantía por transferencia antes de mostrar el lugar.' },
        lines: {
          agencia: { pt: 'Esquece isso. Temos uma residência parceira: 700 € por mês. Pagas seis meses adiantados e está feito.', es: 'Olvida eso. Tenemos una residencia asociada: 700 € al mes. Pagas seis meses por adelantado y listo.' },
          ia: { pt: 'O preço médio de um quarto em Lisboa ronda os 350 €. Esse anúncio parece uma boa oportunidade!', es: 'El precio promedio de una habitación en Lisboa ronda los 350 €. ¡Ese anuncio parece una buena oportunidad!' }
        },
        notes: 'A burla do senhorio emigrado aparece todos os anos em setembro.'
      },
      {
        type: 'vote', q: 'q6', kind: 'quiz', correct: 'c', round: 5,
        pt: {
          title: 'O que deve o Mateo fazer?',
          explain: 'Um T1 em Lisboa a 350 € é sinal de burla. O senhorio que «está fora» e pede a caução antes da visita é um esquema que se repete todos os anos com estudantes. O contrato de arrendamento é comunicado às Finanças pelo senhorio, e o Mateo vai precisar dele para a autorização de residência. Às vezes a melhor opção nem fica em Lisboa.',
          ines: 'Sabemos quanto custa um quarto em Lisboa, em Coimbra ou em Leiria, e confirmamos a casa antes de alguém pagar.'
        },
        es: {
          title: '¿Qué debe hacer Mateo?',
          explain: 'Un departamento en Lisboa a 350 € es señal de estafa. El dueño que «está fuera» y pide la garantía antes de la visita es un esquema que se repite cada año con estudiantes. El contrato de arriendo lo comunica el dueño a Hacienda (Finanças), y Mateo lo va a necesitar para su permiso de residencia. A veces la mejor opción ni siquiera está en Lisboa.',
          ines: 'Sabemos cuánto cuesta una habitación en Lisboa, en Coimbra o en Leiria, y confirmamos la vivienda antes de que alguien pague.'
        },
        options: [
          { id: 'a', from: 'ia', pt: 'Transfere já: o preço bate com a média que a IA deu', es: 'Transfiere ya: el precio coincide con el promedio que dio la IA' },
          { id: 'b', from: 'agencia', pt: 'Fica com a residência da agência e paga os seis meses', es: 'Se queda con la residencia de la agencia y paga los seis meses' },
          { id: 'c', from: 'ep', pt: 'Não paga nada sem a casa ser vista, por ele ou por alguém de confiança, e sem contrato escrito', es: 'No paga nada sin que la vivienda sea vista, por él o por alguien de confianza, y sin contrato escrito' }
        ],
        notes: 'Falar das cidades médias: custo de vida mais baixo e universidades e politécnicos com boa oferta.'
      },

      /* REFLEXÃO 3 · a internet chega? */
      {
        type: 'vote', q: 'r3', kind: 'poll', reflect: true,
        pt: {
          title: 'A informação está toda na internet. Chega para um projeto tão importante na minha vida?',
          explain: 'A informação existe, mas está espalhada: sites das universidades, serviços consulares, AIMA, Finanças, fóruns, grupos de Facebook. Parte está desatualizada e parte foi escrita para quem vem do Brasil. O difícil é saber o que se aplica ao teu caso, e por que ordem.',
          ines: 'O nosso trabalho é juntar as peças certas para o teu caso.'
        },
        es: {
          title: 'La información está toda en internet. ¿Alcanza para un proyecto tan importante en mi vida?',
          explain: 'La información existe, pero está dispersa: sitios de las universidades, servicios consulares, AIMA, Finanças, foros, grupos de Facebook. Una parte está desactualizada y otra fue escrita para quien viene de Brasil. Lo difícil es saber qué se aplica a tu caso, y en qué orden.',
          ines: 'Nuestro trabajo es juntar las piezas correctas para tu caso.'
        },
        options: [
          { id: 'a', pt: 'Chega: está tudo online', es: 'Alcanza: está todo en línea' },
          { id: 'b', pt: 'Ajuda, mas falta alguém que a confirme e adapte ao meu caso', es: 'Ayuda, pero falta alguien que la confirme y la adapte a mi caso' },
          { id: 'c', pt: 'Há tanta que já não sei em qual acreditar', es: 'Hay tanta que ya no sé en cuál creer' },
          { id: 'd', pt: 'Não sei por onde começar', es: 'No sé por dónde empezar' }
        ],
        notes: 'Ligar à burla da casa: o anúncio também estava na internet.'
      },

      /* RONDA 6 · NIF */
      {
        type: 'scene', round: 6,
        pt: { title: 'Os papéis em Portugal', text: 'O Mateo quer abrir conta no banco, assinar o contrato da casa e ter telemóvel português.' },
        es: { title: 'Los trámites en Portugal', text: 'Mateo quiere abrir una cuenta en el banco, firmar el contrato de la vivienda y tener un celular portugués.' },
        lines: {
          agencia: { pt: 'Papelada em Portugal? Isso resolve-se lá.', es: '¿Papeleo en Portugal? Eso se arregla allá.' },
          ia: { pt: 'O primeiro passo é tirar o seu CPF na Receita Federal.', es: 'El primer paso es sacar tu CPF en la Receita Federal.' }
        },
        notes: 'O CPF é brasileiro. A IA volta a misturar os dois países.'
      },
      {
        type: 'vote', q: 'q7', kind: 'quiz', correct: 'c', round: 6,
        pt: {
          title: 'De que número vai o Mateo precisar para quase tudo: casa, banco, telemóvel?',
          explain: 'O NIF é o número fiscal português e pedem-no quase em todo o lado: no contrato de arrendamento, no banco, no tarifário do telemóvel. CPF é do Brasil. Há uma ordem certa para tratar dos papéis, e quem a conhece poupa semanas.',
          ines: 'O NIF pode ficar tratado antes de o Mateo apanhar o avião.'
        },
        es: {
          title: '¿Qué número va a necesitar Mateo para casi todo: vivienda, banco, celular?',
          explain: 'El NIF es el número fiscal portugués y te lo piden casi en todas partes: en el contrato de arriendo, en el banco, en el plan del celular. El CPF es de Brasil. Hay un orden correcto para los trámites, y quien lo conoce ahorra semanas.',
          ines: 'El NIF puede quedar listo antes de que Mateo tome el avión.'
        },
        options: [
          { id: 'a', from: 'ia', pt: 'CPF', es: 'CPF' },
          { id: 'b', from: 'agencia', pt: 'O número do passaporte chega para tudo', es: 'El número de pasaporte alcanza para todo' },
          { id: 'c', from: 'ep', pt: 'NIF, o número de identificação fiscal', es: 'NIF, el número de identificación fiscal' },
          { id: 'd', pt: 'Número de utente do SNS', es: 'Número de usuario del SNS (salud)' }
        ],
        notes: 'Explicar a sequência: NIF, conta bancária, contrato, autorização de residência.'
      },

      /* RONDA 7 · trabalho */
      {
        type: 'scene', round: 7,
        pt: { title: 'Trabalhar enquanto estuda', text: 'A família do Mateo faz contas. Será que ele consegue pagar parte das despesas a trabalhar?' },
        es: { title: 'Trabajar mientras estudia', text: 'La familia de Mateo saca cuentas. ¿Podrá él pagar parte de los gastos trabajando?' },
        lines: {
          agencia: { pt: 'Lá trabalhas e pagas tudo. Ganhas 2.000 € por mês sem esforço.', es: 'Allá trabajas y pagas todo. Ganas 2.000 € al mes sin esfuerzo.' },
          ia: { pt: 'Estudantes estrangeiros não podem trabalhar em Portugal.', es: 'Los estudiantes extranjeros no pueden trabajar en Portugal.' }
        },
        notes: 'Duas respostas opostas, as duas erradas.'
      },
      {
        type: 'vote', q: 'q8', kind: 'quiz', correct: 'c', round: 7,
        pt: {
          title: 'O Mateo pode trabalhar enquanto estuda?',
          explain: 'Quem tem autorização de residência para estudo pode trabalhar, desde que o trabalho seja compatível com os estudos e cumpra as regras. Mas, para o visto, o Mateo tem de provar meios de subsistência antes de vir, e esse valor tem como referência o salário mínimo nacional. Ganhar 2.000 € por mês a estudar não é realista.',
          ines: 'Fazemos as contas com a família antes de o Mateo vir: propina, casa, comida e transportes.'
        },
        es: {
          title: '¿Puede Mateo trabajar mientras estudia?',
          explain: 'Quien tiene permiso de residencia para estudios puede trabajar, siempre que el trabajo sea compatible con los estudios y cumpla las reglas. Pero, para la visa, Mateo debe probar medios de subsistencia antes de viajar, y ese monto toma como referencia el salario mínimo nacional. Ganar 2.000 € al mes mientras estudia no es realista.',
          ines: 'Hacemos las cuentas con la familia antes de que Mateo viaje: matrícula, vivienda, comida y transporte.'
        },
        options: [
          { id: 'a', from: 'ia', pt: 'Não. É proibido', es: 'No. Está prohibido' },
          { id: 'b', from: 'agencia', pt: 'Sim, e o ordenado paga o curso e a casa', es: 'Sí, y el sueldo paga la carrera y la vivienda' },
          { id: 'c', from: 'ep', pt: 'Sim, em part-time e dentro das regras, mas sem contar com isso para pagar os estudos', es: 'Sí, a tiempo parcial y dentro de las reglas, pero sin contar con eso para pagar los estudios' }
        ],
        notes: 'Ser honesto com as famílias sobre os custos dá confiança. É isso que a sala deve levar daqui.'
      },

      /* REFLEXÃO 4 · quem me ajuda a conhecer Portugal */
      {
        type: 'vote', q: 'r4', kind: 'poll', reflect: true,
        pt: {
          title: 'Quem me pode ajudar a conhecer como as coisas funcionam em Portugal?',
          explain: 'Conhecer um país é saber como funciona a secretaria de uma universidade, quanto custa um quarto em setembro, que documento a AIMA está a pedir este mês. Isto não vem num folheto: aprende-se a viver cá e a acompanhar estudantes, ano após ano.',
          ines: 'Estamos em Lisboa e é isto que fazemos todos os dias.'
        },
        es: {
          title: '¿Quién me puede ayudar a conocer cómo funcionan las cosas en Portugal?',
          explain: 'Conocer un país es saber cómo funciona la secretaría de una universidad, cuánto cuesta una habitación en septiembre, qué documento está pidiendo la AIMA este mes. Eso no viene en un folleto: se aprende viviendo aquí y acompañando estudiantes, año tras año.',
          ines: 'Estamos en Lisboa y esto es lo que hacemos todos los días.'
        },
        options: [
          { id: 'a', pt: 'Quem me vende o serviço a partir do Equador', es: 'Quien me vende el servicio desde Ecuador' },
          { id: 'b', pt: 'Um chatbot', es: 'Un chatbot' },
          { id: 'c', pt: 'Quem vive em Portugal e acompanha estudantes como eu', es: 'Quien vive en Portugal y acompaña a estudiantes como yo' },
          { id: 'd', pt: 'Vou descobrindo quando lá chegar', es: 'Lo iré descubriendo cuando llegue' }
        ],
        notes: 'Pergunta de ponte para a última ronda. Não insistir no resultado.'
      },

      /* RONDA 8 · quando corre mal */
      {
        type: 'scene', round: 8, mood: 'worried',
        pt: { title: 'Quando alguma coisa corre mal', text: 'Outubro. O Mateo já está em Portugal. A universidade pede um documento novo e o agendamento na AIMA ainda não tem data.' },
        es: { title: 'Cuando algo sale mal', text: 'Octubre. Mateo ya está en Portugal. La universidad le pide un documento nuevo y la cita en la AIMA todavía no tiene fecha.' },
        lines: {
          agencia: { pt: '«O número que marcou não está disponível.»', es: '«El número que usted marcó no está disponible.»' },
          ia: { pt: 'Lamento a situação. Aqui ficam 12 sugestões gerais que podem ajudar…', es: 'Lamento la situación. Aquí tienes 12 sugerencias generales que pueden ayudar…' }
        },
        notes: 'Pausa. Deixar a sala rir com a agência e depois perguntar a sério: quem atende o telefone nesta altura?'
      },
      {
        type: 'vote', q: 'q9', kind: 'quiz', correct: 'c', round: 8,
        pt: {
          title: 'Quem é que o Mateo quer ao lado dele agora?',
          explain: 'Informação, o Mateo tem de sobra. Precisa de alguém que responda por ela: que ligue para a secretaria, conheça os prazos e esteja no mesmo fuso horário que a universidade. A Estudar Portugal continua a acompanhar o estudante depois de ele aterrar.',
          ines: 'Estou a dez minutos de distância. Ligo já para a secretaria.'
        },
        es: {
          title: '¿A quién quiere Mateo a su lado ahora?',
          explain: 'Información, Mateo tiene de sobra. Necesita a alguien que responda por ella: que llame a la secretaría, conozca los plazos y esté en el mismo huso horario que la universidad. Estudar Portugal sigue acompañando al estudiante después de que aterriza.',
          ines: 'Estoy cerca. Llamo ahora mismo a la secretaría.'
        },
        options: [
          { id: 'a', from: 'agencia', pt: 'A agência, que já recebeu e mudou de número', es: 'La agencia, que ya cobró y cambió de número' },
          { id: 'b', from: 'ia', pt: 'O chatbot, que responde sempre mas não telefona a ninguém', es: 'El chatbot, que siempre responde pero no llama a nadie' },
          { id: 'c', from: 'ep', pt: 'Alguém em Portugal, que conhece a universidade e fala com ela no mesmo dia', es: 'Alguien en Portugal, que conoce la universidad y habla con ella el mismo día' }
        ],
        notes: 'Esta é a mensagem central da sessão. Ligar à frase final: ter informação não é o mesmo que ter garantias.'
      },


      {
        type: 'say', who: 'mateo', mood: 'joy', anim: 'jump', joy: true,
        pt: { bubble: ['Consegui!', 'Consegui!', 'Consegui!'], text: 'Começo as aulas em setembro. Já tenho casa, NIF e um português que toda a gente percebe. E o melhor de tudo: a minha família sente-se segura e tranquila. Obrigado, Portugal! 😄' },
        es: { bubble: ['¡Lo logré!', '¡Lo logré!', '¡Lo logré!'], text: 'Empiezo las clases en septiembre. Ya tengo vivienda, NIF y un portugués que todos entienden. Y lo mejor de todo: mi familia se siente segura y tranquila. ¡Gracias a Portugal! 😄' },
        notes: 'Final feliz do Mateo. Fazer a pausa antes da última votação.'
      },

      {
        type: 'vote', q: 'q10', kind: 'poll', repeatOf: 'q1',
        pt: { title: 'E agora? Em quem confiavas mais para preparar esta mudança?', explain: 'Vamos comparar com a primeira resposta.' },
        es: { title: '¿Y ahora? ¿En quién confiarías más para preparar este cambio?', explain: 'Vamos a comparar con la primera respuesta.' },
        options: [
          { id: 'a', pt: 'Numa agência do meu país', es: 'En una agencia de mi país' },
          { id: 'b', pt: 'Numa ferramenta de inteligência artificial', es: 'En una herramienta de inteligencia artificial' },
          { id: 'c', pt: 'Em quem vive e trabalha em Portugal', es: 'En quien vive y trabaja en Portugal' },
          { id: 'd', pt: 'Na família e nos amigos', es: 'En la familia y los amigos' }
        ],
        notes: 'Mesma pergunta do início, sem comentar antes de votarem.'
      },

      {
        type: 'compare', compare: ['q1', 'q10'],
        pt: { title: 'Antes e depois', a: 'No início', b: 'Agora' },
        es: { title: 'Antes y después', a: 'Al inicio', b: 'Ahora' },
        notes: 'Comentar a diferença. Se não mudou, dizer que é sinal de que a sala já sabia.'
      },

      {
        type: 'lesson',
        pt: { title: 'Ter informação não é o mesmo que ter garantias.', text: 'A agência tinha argumentos e a IA tinha respostas. Nenhuma das duas conhecia Portugal por dentro.' },
        es: { title: 'Tener información no es lo mismo que tener garantías.', text: 'La agencia tenía argumentos y la IA tenía respuestas. Ninguna de las dos conocía Portugal por dentro.' },
        notes: 'Frase para ficar. Dizer devagar.'
      },

      {
        type: 'end',
        pt: { title: 'Obrigado!', text: 'Estudar Portugal - Lisboa, Portugal', link: 'estudarportugal.com' },
        es: { title: '¡Gracias!', text: 'Estudar Portugal - Lisboa, Portugal', link: 'estudarportugal.com' },
        notes: 'Convidar a sala a falar com a equipa no fim. Deixar este ecrã durante as perguntas.'
      }
    ]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = TALK;
  else root.TALK = TALK;
})(typeof window !== 'undefined' ? window : this);
