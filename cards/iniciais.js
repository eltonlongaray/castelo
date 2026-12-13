// === BLOCO 1: CONTEÚDO INICIAL DOS CARDS DA MARCA (mapa holístico, cards 02 a 09) ===
// Só é usado UMA vez: quando a tabela cards_marca ainda está vazia, a página grava estes textos.
// Depois disso, o que vale é o que está no banco (editado pelo Elton e pela Larissa).
// Formato do texto: "### " = subtítulo · "- " = item · "**x**" = negrito · linha em branco = novo parágrafo.
window.CARDS_INICIAIS = [
{ id: "01", ordem: 1, secao: "Identidade de marca", titulo: "Teste de arquétipo, habilidades e paixões", conteudo:
`### Teste de arquétipos
1. **Heroína** → Destino: o porquê
2. **Maga** → Veículo: o quê, as ferramentas
3. **Cuidadora** → Jeito: o como

No teste, a Cuidadora ficou em 1º, e a Heroína e a Maga empataram. A ordem acima é a do papel de cada uma na marca da mentoria.

### Habilidades e paixões
Comunicar, cuidar, acolher, escuta ativa, perceber.` },

{ id: "02", ordem: 2, secao: "Identidade de marca", titulo: "Fontes, representações, cores e superpoderes", conteudo:
`### Fontes e representações
**Principal: Maga (Veículo, o quê e as ferramentas)**
Fontes fora do comum, com um toque místico. Imagens: incenso, cristais, céu noturno. Não é obrigatório usar esses elementos: o importante é criar o clima.

**Secundário: Cuidadora (Jeito, o como: + resultado = + acolhimento)**
Fontes finas e delicadas, sans serif ou manuscritas, sem negrito. Imagens: campo de lavanda, hortelã, chá quentinho, vela aromatizada, cobertor aconchegante.

**Atmosfera: Heroína (Destino, o porquê)**
O e-book da Lila não traz fontes nem imagens pra Heroína. Sugestão: contraste forte, com o preto ao lado do nude.

**Representações da marca hoje:** mãos, toque, ambiente quente, velas, natureza, luz.

### Cores
- **Maga:** roxo, lilás e azul de céu noturno.
- **Cuidadora:** azul, amarelo, verde e rosa, em tons pastéis.
- **Heroína:** o e-book não traz.
- **Cores da marca (12/12):** tons de pele, pastéis, com suas variações e o branco. Nude rosado #EBB8A3, pêssego claro #F6D9CC, salmão suave #E09A80, vermelho cobre #B5503C (destaques, a cor da Heroína) e creme #F5EDDA (fundo). O cacau escuro #3B2B27 entra só nas letras e no contraste, no lugar do preto puro. Títulos em Cormorant Garamond, textos em Karla.
- **O que inspira as cores:** café, cacau, terra e pétalas de flor rosadas que clareiam até o branco, como a flor de lótus.
- **Na prática:** 60% do espaço com os fundos claros, 30% com o nude e o salmão, 10% com o cobre nos destaques.

### Superpoderes
- **Maga:** visão, fazer acontecer, liderança, cura, transformação, intuição.
- **Cuidadora:** compaixão, generosidade, acolhimento, leveza, aconchego, suavidade.
- **Heroína:** coragem, disciplina, foco, perseverança, resultado.

**Superpoderes da marca dela:** acolhimento, leveza, transformação, intuição, coragem e liderança.` },

{ id: "03", ordem: 3, secao: "Identidade de marca", titulo: "Público-alvo e como posso ajudar", conteudo:
`### Público-alvo
Massoterapeuta que já sabe fazer massagem, já fez cursos e já atende, mas ainda não transformou a profissão em algo que dê segurança financeira e realização. Sente que tem potencial e está perdida no próximo passo. *(palavras da Larissa, 04/09)*

A comunicação fala com mulheres; homens não são excluídos.

### Quem a Larissa quer atrair
Pessoas parecidas com ela, que gostariam de ter o estilo de vida que ela leva. Ela gosta de viajar. Mesmo quem não quer viajar quer mais tempo pra si, pra família e se sentir menos cansada.

### Como posso ajudar
Escrever depois do card 10.` },

{ id: "04", ordem: 4, secao: "Mecanismo de vendas", titulo: "Problemas, dificuldades, medos e desejos", conteudo:
`**Dor nº 1: falta de constância.** A agenda oscila e a renda também.

### Problema → desejo
- Não consegue conquistar clientes → Ter clientes novas chegando
- Poucas clientes fiéis → Ter clientes fixas o ano todo
- Renda imprevisível no fim do mês → Saber quanto vai entrar
- Cliente acha caro → Ter o trabalho valorizado à altura do que entrega e cobrar o que vale sem medo
- Posta e não gera atendimento → Divulgar sem perder tempo
- Gasta com anúncio e curso sem retorno → Investir só no que funciona
- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia com leveza e terminar o dia com energia
- Só trabalha e não vive → Ter tempo pra ela, pra família e pra viajar
- Falta de direção → Saber qual é o próximo passo

### Medos
Do novo, e de não ser boa o suficiente. *(Larissa)*` },

{ id: "05", ordem: 5, secao: "Mecanismo de vendas", titulo: "Problemas externos, internos e filosóficos", conteudo:
`### Externo
Investe em curso, anúncio e Instagram, mas a agenda continua oscilando e as clientes fiéis são poucas.

### Interno
Ela sabe que merece ser valorizada, mas a cliente não enxerga tudo o que ela estudou. De tanto ouvir que está caro, começa a duvidar de si mesma. Aí vem o medo: do novo, e de não ser boa o suficiente.

A culpa não é dela: ninguém ensinou como mostrar esse valor.

### Filosófico
"Eu não deveria ter que virar outra pessoa, nem passar a vida pagando curso e correndo atrás de cliente, pra viver do que eu amo." *(ideia da Larissa, 09/12, juntada com as respostas das colegas em 13/12)*` },

{ id: "06.1", ordem: 6, secao: "Mecanismo de vendas", titulo: "Desvendando as crenças", conteudo:
`As perguntas que mostram no que a massoterapeuta acredita. Perguntar **sem exemplo embaixo**: na primeira pesquisa, várias respostas repetiram os exemplos.

### Já têm resposta
- O que uma massoterapeuta precisa pra viver bem da massagem? **(8 colegas)**
- O que você já tentou e não deu o resultado que queria? **(8 colegas)**
- O que você acha injusto na profissão? **(8 colegas)**
- O que mais atrapalha pra ter uma agenda constante? **(1 colega)**
- O que te impede de saber quanto vai ganhar no fim do mês? **(1 colega)**
- Quando uma cliente não volta, por que isso acontece? **(2 colegas)**

### Ainda sem resposta
- Você já tem agenda constante e clientes fixas?
- Por que você acha que as clientes acham caro?
- O que você pensa sobre fazer mais um curso de técnica?
- Em uma palavra, o que é mais importante pra viver de massagem?

As 3 perguntas da agenda, do ganho e da cliente que não volta já estão no formulário da pesquisa das colegas.` },

{ id: "06.2", ordem: 7, secao: "Mecanismo de vendas", titulo: "Crenças", conteudo:
`*Respostas reais das colegas (25 e 26/11 e 08 e 09/12).*

### O que precisa pra viver bem da massagem?
Rotina organizada; clientes fixos; saber fidelizar e divulgar; cliente fiel o ano todo; saber cobrar, gostar do que faz e buscar conhecimento sempre; planejamento e uma carta de clientes fiéis; que as pessoas saibam o bem que a massagem faz.

### O que já tentou e não deu o resultado que queria?
Instagram; aplicativo de massagem e parceria; divulgação e tráfego; divulgação paga; muitos cursos; "clientes fiéis são construídos com o tempo".

### Divulgar no Instagram?
"Não gosto e não tenho ideias"; "sinto que me falta mais foco nisso".

### O que acha injusto na profissão?
Cliente achar caro; muito profissional cobrando pouco; trabalhar o dia todo pra pagar contas; sexualizar o atendimento.

### O que atrapalha pra ter uma agenda constante?
"Trabalho mal feito": fazer pela metade, como uma drenagem de pós-operatório só no local, sem fazer o corpo todo.

### O que impede de saber quanto vai ganhar?
"Tempo e como calcular. Na verdade, sentar e fazer."

### Por que a cliente não volta?
"Trabalho mal feito"; "pela demanda do dia a dia dela, de como é a rotina da cliente".

### Da crença antiga pra crença nova
- "Preciso de mais uma técnica." → Viver de massagem é outra habilidade, e ela também se aprende.
- "Preciso postar o tempo todo." → Conteúdo só ajuda quando a cliente entende o teu valor.
- "A cliente acha caro e pronto." → Ela ainda não enxergou tudo o que tem por trás do preço.
- "Cliente fiel só vem com o tempo." → Cliente fiel vem da conexão que ela sente contigo.
- "Se eu fizer um bom trabalho, a cliente volta sozinha." → A técnica é o começo. Ela volta pela conexão: quando se sente olhada por inteiro, acolhida e cuidada.
- "A cliente não volta por causa da correria dela." → A rotina corrida é justamente o que ela precisa olhar. Quando a sessão vira o momento dela consigo mesma, ela abre espaço na agenda.
- "Saber quanto vou ganhar é sentar e fazer a conta." → A conta ajuda, mas a renda só fica previsível com a agenda previsível. E a melhor forma de prever o futuro é criar ele a partir de hoje.

### Ainda sem crença nova
- "Não gosto de Instagram e não tenho ideias."
- "Sexualizam o atendimento."` },

{ id: "07", ordem: 8, secao: "Mecanismo de vendas", titulo: "Qual problema eu resolvo?", conteudo:
`### A frase
A massoterapeuta está gastando tempo, dinheiro e energia em técnica nova e divulgação, porque ninguém mostrou pra ela o que faz a cliente enxergar o seu valor, ficar e voltar.

### As perguntas
- **Qual pode ser a solução?** Aprender a viver de massagem: organizar o trabalho pra ter constância sem se esgotar.
- **Que outras soluções existem no mercado?** Cursos de técnica, cursos genéricos de Instagram e cursos genéricos de tráfego pago.
- **Por que não funcionam?** Cada uma cuida só de um pedaço. O curso de técnica melhora a massagem, mas não traz previsibilidade financeira na tua agenda. O curso genérico é feito para diversos tipos de negócio. Até pode trazer gente, mas não a cliente premium, que fica e valoriza o teu trabalho.
- **Qual pode ser a tua única solução?** Cuidar do atendimento inteiro, na ordem certa: ambiente, posicionamento, atração, conexão e acompanhamento.

### O eixo X e Y
- **X (visão completa do atendimento):** não tem, é só mais uma → profissional única e valorizada.
- **Y (especialidade):** solução confusa e incompleta → clara e completa.

### Por que a solução vai funcionar?
Porque não é dom nem fama, é organização, e isso se aprende. Cada passo prepara o próximo: o ambiente mostra o valor, o posicionamento diz pra quem é, a atração traz a pessoa certa, a conexão faz ela se sentir cuidada e o acompanhamento mostra a evolução dela. E quem ensina vive de massagem, com agenda cheia e clientes que não trocam ela por preço.` },

{ id: "08", ordem: 9, secao: "Mecanismo de vendas", titulo: "Mecanismo do problema", conteudo:
`**Em uma frase:** por que ela vive pra massagem, e o resto da vida fica pra depois.

### Origem: Formação pela Metade (Só Te Ensinaram a Técnica)
O problema começa na formação, e a culpa não é tua. Tu aprendeu a fazer massagem, mas ninguém te ensinou a viver dela: ter uma agenda que se sustenta sem tomar conta da tua vida. Sem isso, tu faz o que te ensinaram: atende mais, estuda mais uma técnica e deixa o lazer e o bom viver pra quando sobrar tempo. Quase nunca sobra. E a massagem, que faz tão bem pra quem recebe, vai ficando pesada pra quem faz.

### Consequência 1: Só Mais Uma (A Comparação por Preço)
Tu sabe o que estudou e sabe que merece ser valorizada, por isso não baixa o teu preço. Só que a cliente não enxerga isso. Sem um ambiente que mostre o teu valor e sem um posicionamento claro, ela não faz ideia de todo o conhecimento que existe por trás do que tu cobra. Então compara o que consegue comparar: o teu preço com o de quem cobra R$ 60.

### Consequência 2: Canoa Furada (Tirando Água com Balde)
Pra compensar, tu tenta de tudo: mais uma técnica nova, um anúncio, conteúdo novo no Instagram o tempo todo. É como tirar água com um balde de uma canoa furada. Tu te esforça pra não afundar de vez, mas a água continua entrando. O dinheiro e o tempo vão embora, e o cansaço fica.

### Consequência 3: Relação Descartável (A Agenda que Nunca Firma)
A cliente chega, é atendida e vai embora. O corpo foi cuidado, mas a conexão não aconteceu. Sem uma recepção que marque e sem acompanhamento depois da sessão, não nasce vínculo. Pra ti, ela vira só mais um horário. Pra ela, tu é fácil de trocar. Aí tu recomeça do zero: uma semana cheia, outra vazia, sem saber quanto vai entrar no fim do mês.

### Em resumo: O Preço de Continuar Assim
- Formação pela Metade → Sabe a técnica, mas não aprendeu a viver dela com equilíbrio.
- Só Mais Uma → Sabe o valor que tem, mas a cliente não enxerga.
- Canoa Furada → Muito esforço pra não afundar, e o buraco continua aberto.
- Relação Descartável → A cliente não fica, agenda e renda oscilam.` },

{ id: "09", ordem: 10, secao: "Mecanismo de vendas", titulo: "Mecanismo da solução", conteudo:
`**Em uma frase:** o caminho pra viver da massagem e ter tempo pra si.

### Origem: A Metade que Faltava (Aprender a Viver de Massagem)
A saída não é um balde maior. É consertar o buraco da canoa, e o buraco é a metade que a formação não te deu. Tu já sabe cuidar do corpo da cliente. Agora aprende a cuidar do caminho inteiro que ela faz contigo:
- **O que ela vê:** ambiente e posicionamento.
- **Como ela chega:** atração.
- **Por que ela volta:** conexão e acompanhamento.

Com esse caminho organizado, tu para de apagar incêndio e assume o controle da tua agenda.

### Passo 1: Valor à Primeira Vista (Ambiente e Posicionamento)
Antes de chamar mais gente, tu prepara o que a cliente vai encontrar. O ambiente vem primeiro, porque mostra o teu valor antes de tu falar de preço.
- Montar um ambiente pro público premium, em que cada detalhe passa cuidado.
- Definir pra quem tu trabalha, o que te diferencia e o que tu não aceita.
- Mostrar o conhecimento que existe por trás do valor que tu cobra.

Quando a cliente enxerga a diferença, o preço deixa de ser a única comparação.

### Passo 2: Buraco Tapado, Remo na Mão (Atração com Direção)
Primeiro tu tapa o buraco: deixa pronto o ambiente, o posicionamento e o jeito de receber a cliente. Depois larga o balde e pega o remo. Aí divulgar fica mais simples: tu te posiciona como "edição limitada", de forma única e diferenciada, pra pessoa certa.
- Criar menos conteúdo, e cada um com um objetivo claro.
- Atrair quem procura o melhor para si, e não só o menor preço.
- Anunciar só quando está tudo pronto pra receber quem chega, já sabendo qual é o próximo passo.

O esforço que ia embora no balde agora faz a canoa andar.

### Passo 3: Vínculo que Fica (Conexão e Acompanhamento)
A pessoa certa chegou. Agora ela precisa se sentir olhada por inteiro, da chegada até depois da sessão.
- **Olhar por inteiro:** entender o estado em que ela chegou e o estilo de vida por trás da queixa, não só o incômodo do dia. Fazer ela se olhar mais e dar atenção pra onde ela menos olha: pra si mesma.
- **Um espaço que acolhe:** a maca, a música, os aromas, o som da água e a luz, tudo pra ela se sentir acolhida e amada por si mesma.
- **O ir além:** mostrar a evolução dela a cada sessão e deixar 2 ou 3 exercícios pra fazer ao acordar. Depois, perguntar como ela está se sentindo e que efeito os exercícios estão fazendo. Quando ela parar naquela postura que machuca a coluna, é de ti que ela vai lembrar.

Tu vira a âncora e o espelho dela: reflete como ela está por fora e por dentro. É daí que vem a constância.

**O que a Larissa já faz hoje depois da sessão:** manda mensagem no outro dia perguntando como a cliente está, segue ela no Instagram e vai interagindo com os stories, sem forçar, só pra manter a conexão.

### Em resumo: A Nova Realidade (Massagem Leve pra Quem Recebe e pra Quem Faz)
- A Metade que Faltava → Sabe a técnica e sabe viver dela.
- Valor à Primeira Vista → A cliente enxerga o valor antes do preço.
- Buraco Tapado, Remo na Mão → Menos esforço perdido, mais gente certa chegando.
- Vínculo que Fica → Cliente que volta, agenda e renda mais constantes.

Leve não é se poupar no atendimento. É estar com a bateria cheia, com energia e disposição pra cuidar da cliente e ainda aproveitar o teu momento: um tempo só teu, com a tua família ou naquela viagem que tu vive adiando.` },
];

// === BLOCO 2: TROCAS SEGURAS ===
// Card que já existe no banco só é trocado se o texto dele ainda for EXATAMENTE o original
// (ou seja, ninguém editou). Se alguém editou, fica como está.
window.CARDS_TROCAS = [
  { id: "02", de: `- **Superpoder:** "eu acolho e transformo".
- **Representações:** mãos, toque, ambiente quente, velas, natureza, luz.
- **Cores e fontes:** rever junto com o brand book (card 14). Preto não é cor da marca, só fundo ou contraste.` },
  { id: "02", de: "### Fontes e representações\n**Principal: Maga (Veículo, o quê e as ferramentas)**\nFontes fora do comum, com um toque místico. Imagens: incenso, cristais, céu noturno. Não é obrigatório usar esses elementos: o importante é criar o clima.\n\n**Secundário: Cuidadora (Jeito, o como: + resultado = + acolhimento)**\nFontes finas e delicadas, sans serif ou manuscritas, sem negrito. Imagens: campo de lavanda, hortelã, chá quentinho, vela aromatizada, cobertor aconchegante.\n\n**Atmosfera: Heroína (Destino, o porquê)**\nO e-book da Lila não traz fontes nem imagens pra Heroína. Sugestão: contraste forte, com o preto ao lado do nude.\n\n**Representações da marca hoje:** mãos, toque, ambiente quente, velas, natureza, luz.\n\n### Cores\n- **Maga:** roxo, lilás e azul de céu noturno.\n- **Cuidadora:** azul, amarelo, verde e rosa, em tons pastéis.\n- **Heroína:** o e-book não traz.\n- **Cores da marca hoje:** rosa e nude. Títulos em Cormorant Garamond, textos em Karla.\n- **Sugestão:** o preto entra só como contraste (textos e detalhes), junto com o nude, sem virar cor principal. Dá a firmeza da Heroína sem perder a delicadeza da Cuidadora.\n\n### Superpoderes\n- **Maga:** visão, fazer acontecer, liderança, cura, transformação, intuição.\n- **Cuidadora:** compaixão, generosidade, acolhimento, leveza, aconchego, suavidade.\n- **Heroína:** coragem, disciplina, foco, perseverança, resultado.\n\n**Superpoderes da marca dela:** acolhimento, leveza, transformação, intuição, coragem e liderança." },
  { id: "04", de: "**Dor nº 1: falta de constância.** A agenda oscila e a renda também.\n\n### Problema → desejo\n- Não consegue conquistar clientes → Ter clientes novas chegando\n- Poucas clientes fiéis → Ter clientes fixas o ano todo\n- Renda imprevisível no fim do mês → Saber quanto vai entrar\n- Cliente acha caro → Cobrar o valor certo sem medo\n- Posta e não gera atendimento → Divulgar sem perder tempo\n- Gasta com anúncio e curso sem retorno → Investir só no que funciona\n- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia\n- Falta de direção → Saber qual é o próximo passo\n\n### Medos\nDo novo, e de não ser boa o suficiente. *(Larissa)*" },
  { id: "04", de: "**Dor nº 1: falta de constância.** A agenda oscila e a renda também.\n\n### Problema → desejo\n- Não consegue conquistar clientes → Ter clientes novas chegando\n- Poucas clientes fiéis → Ter clientes fixas o ano todo\n- Renda imprevisível no fim do mês → Saber quanto vai entrar\n- Cliente acha caro → Cobrar o valor certo e ser valorizada\n- Posta e não gera atendimento → Divulgar sem perder tempo\n- Gasta com anúncio e curso sem retorno → Investir só no que funciona\n- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia\n- Falta de direção → Saber qual é o próximo passo\n\n### Medos\nDo novo, e de não ser boa o suficiente. *(Larissa)*" },
  { id: "04", de: "**Dor nº 1: falta de constância.** A agenda oscila e a renda também.\n\n### Problema → desejo\n- Não consegue conquistar clientes → Ter clientes novas chegando\n- Poucas clientes fiéis → Ter clientes fixas o ano todo\n- Renda imprevisível no fim do mês → Saber quanto vai entrar\n- Cliente acha caro → Ter o trabalho valorizado à altura do que entrega e cobrar o que vale sem medo\n- Posta e não gera atendimento → Divulgar sem perder tempo\n- Gasta com anúncio e curso sem retorno → Investir só no que funciona\n- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia\n- Falta de direção → Saber qual é o próximo passo\n\n### Medos\nDo novo, e de não ser boa o suficiente. *(Larissa)*" },
  { id: "04", de: "**Dor nº 1: falta de constância.** A agenda oscila e a renda também.\n\n### Problema → desejo\n- Não consegue conquistar clientes → Ter clientes novas chegando\n- Poucas clientes fiéis → Ter clientes fixas o ano todo\n- Renda imprevisível no fim do mês → Saber quanto vai entrar\n- Cliente acha caro → Ter o trabalho valorizado à altura do que entrega e cobrar o que vale sem medo\n- Posta e não gera atendimento → Divulgar sem perder tempo\n- Gasta com anúncio e curso sem retorno → Investir só no que funciona\n- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia e terminar o dia com leveza e energia\n- Falta de direção → Saber qual é o próximo passo\n\n### Medos\nDo novo, e de não ser boa o suficiente. *(Larissa)*" },
  { id: "04", de: "**Dor nº 1: falta de constância.** A agenda oscila e a renda também.\n\n### Problema → desejo\n- Não consegue conquistar clientes → Ter clientes novas chegando\n- Poucas clientes fiéis → Ter clientes fixas o ano todo\n- Renda imprevisível no fim do mês → Saber quanto vai entrar\n- Cliente acha caro → Ter o trabalho valorizado à altura do que entrega e cobrar o que vale sem medo\n- Posta e não gera atendimento → Divulgar sem perder tempo\n- Gasta com anúncio e curso sem retorno → Investir só no que funciona\n- Trabalha o dia todo pra pagar conta → Trabalhar umas 6 horas por dia com leveza e terminar o dia com energia\n- Falta de direção → Saber qual é o próximo passo\n\n### Medos\nDo novo, e de não ser boa o suficiente. *(Larissa)*" },
];
