---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1d95d6830f314d4d25ce63e5b441e439dad5a976c3dd5698ac7611c120844ad
title: Práticas visuais recomendadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_visual_best_practices.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d50e2d7b36ae1ccdb0eff7b6c755e5e6b358a3d09bef39d4b08d9d60c1d1630f
description: Blueprint visual best practices for chart choice, layout, color, titles, and tooltips that drive action.
---
[Pular para o conteúdo principal](#main-content)

# Práticas visuais recomendadas

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Práticas recomendadas de análise visual são essenciais para o desenvolvimento de visualizações informativas que levam seu público a agir. Um painel é bem-sucedido quando as pessoas podem usá-lo facilmente para obter respostas. Mesmo um belo painel com uma fonte de dados interessante pode se tornar inútil se seu público não puder usá-lo para descobrir informações.

Pense não só como analista, mas também como designer e consumidor. Os painéis devem ter elementos interativos detectáveis e previsíveis, seguir um layout lógico e sensato e ter um design simplificado que facilita decisões complexas. Você não deve supor que as pessoas saibam automaticamente o que é necessário para se comunicar de maneira clara e eficaz com os dados. Confira os seguintes links para whitepapers que você pode compartilhar em sua intranet de capacitação:

- [Manual de orientação sobre análise visual](https://www.tableau.com/pt-br/learn/whitepapers/tableau-visual-guidebook)
- [Qual gráfico é o correto para você?](https://www.tableau.com/pt-br/learn/whitepapers/which-chart-or-graph-is-right-for-you)
- [Do bom ao ótimo](https://www.tableau.com/pt-br/learn/whitepapers/good-enough-great-quick-guide-better-data-visualizations)
- [Como projetar pastas de trabalho eficientes](https://www.tableau.com/pt-br/learn/whitepapers/designing-efficient-workbooks)

Uma lista de livros de especialistas em visualização de dados renomados está disponível no apêndice. Adicionar esses whitepapers e livros aos recursos da sua comunidade de análise pode ajudar no processo de compreensão e internalização das práticas recomendadas de análise visual.

## Público

As melhores visualizações têm um objetivo claro e funcionam para o público pretendido. É importante saber o que você está tentando dizer e para quem está dizendo. O seu público é especialista no assunto ou esse será um tópico novo para eles? Que tipos de dicas eles precisarão? Pensar nessas perguntas antes de começar ajudará você a criar um painel bem-sucedido. Vamos supor que você precise apresentar dados e KPIs agregados e resumidos para um público executivo, em vez de transações no nível de linha.

## Contexto

É importante que suas visualizações tenham contexto. Títulos, legendas, unidades e comentários ajudam o público a entender melhor sua exibição de dados. Sempre busque contar histórias com seus dados e suas visualizações. Entenda que boas histórias são muito mais do que apenas dados e considere o seguinte:

- Preocupe-se com a estética e saiba que o que é efetivo geralmente é afetivo. Ou seja, uma exibição eficaz pode gerar uma resposta emocional e uma comunicação genuína com seu público.
- Certifique-se de que suas exibições sejam coerentes esteticamente e bonitas de ver, pois elas representam quem você é e quais são suas prioridades.
- Use elementos interativos que permitem que seu público-alvo trabalhe com os dados, responda a perguntas e chegue a conclusões por conta própria. Isso aumenta a credibilidade dos seus dados.
- Crie exibições vívidas e memoráveis. Fique atento à estrutura e ao contexto.

## Escolha dos gráficos

A [escolha dos gráficos](https://www.tableau.com/pt-br/learn/whitepapers/which-chart-or-graph-is-right-for-you) deve depender da pergunta que você está tentando responder ou de uma informação específica que você está tentando comunicar. Normalmente, é preciso abrir concessões, pois diferentes tipos de gráficos têm suas próprias vantagens e desvantagens. Você deve sempre se perguntar se o tipo de gráfico escolhido transmite melhor a mensagem que você está tentando compartilhar e se ela pode ser facilmente compreendida pelo seu público. Esta tabela explica os tipos de gráfico no painel Mostre-me do Tableau e quando usar cada um deles. Isso deve ser publicado em sua intranet de capacitação para instruir novos usuários.

<table class="table--plain"><thead><tr><th><p>Gráfico</p></th><th><p>Descrição</p></th></tr></thead><tbody><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de linhas com três linhas."></p></td><td><p><b>Linha</b> — Exibe tendências nos dados ao longo do tempo.</p><p>Exemplos: variação do preço de ações em um período de cinco anos, visualizações de páginas em um site durante um mês, crescimento da receita por trimestre.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_1.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de barras com quatro barras."></p></td><td><p><b>Barra</b> — Compara dados entre categorias.</p><p>Exemplos: quantidade de camisas de diferentes tamanhos, tráfego on-line por site de origem ou porcentagem de despesas por departamento.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_2.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um mapa de variações com quadrados verdes e laranja de vários tamanhos."></p></td><td><p><b>Mapa de variações</b> — Mostra o relacionamento entre dois fatores.</p><p>Exemplos: análises de segmentação do mercado-alvo, adoção de produtos entre regiões, oportunidades de vendas por representante individual.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_3.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um mapa de variações com três linhas e duas colunas."></p></td><td><p><b>Tabela de destaque</b> — Fornece informações detalhadas sobre mapas de variações.</p><p>Exemplos: a porcentagem de um mercado para diferentes segmentos, números de vendas em uma região específica, população de cidades em anos diferentes.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_4.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um mapa de variações com retângulos azuis e vermelhos de vários tamanhos."></p></td><td><p><b>Mapa de árvore</b> — Exibe dados hierárquicos como uma proporção de um todo.</p><p>Exemplos: uso de armazenamento em computadores, gerenciamento da quantidade e da prioridade de casos de suporte técnico, comparação de orçamentos fiscais entre anos.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_5.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Uma grade com retângulos vermelhos e laranja de vários tamanhos."></p></td><td><p><b>Gantt</b> — Exibe a duração de um evento ao longo do tempo.</p><p>Exemplos: linha do tempo de um projeto, duração do uso de uma máquina, disponibilidade dos jogadores em uma equipe.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_6.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de barras com 3 barras."></p></td><td><p><b>Marcador</b> — Avalia o desempenho de uma métrica em comparação a uma meta.</p><p>Exemplos: avaliações das quotas de vendas, despesas reais versus orçamento, espectros de desempenho (ótimo/bom/ruim).<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_7.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de dispersão com marcas em forma de cruz e círculo."></p></td><td><p><b>Gráfico de dispersão</b> — Investiga a relação entre diferentes variáveis.</p><p>Exemplos: a probabilidade de desenvolver câncer de pulmão entre homens e mulheres de diferentes idades, padrões de compra de smartphones entre usuários por dentro e por fora das últimas novidades na tecnologia, custos de envio de diferentes categorias de produtos para diferentes regiões do mundo.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_8.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de barras que exibe uma curva de sino."></p></td><td><p><b>Histograma</b> — Explica a distribuição dos seus dados.</p><p>Exemplos: número de clientes por tamanho da empresa, desempenho dos alunos em um exame, frequência de um defeito de produto.</p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_9.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um mapa mundial com marcas vermelhas e rosas."></p></td><td><p><b>Mapa de símbolos</b> — Usados para totais em vez de taxas. Atenção: pequenas diferenças podem ser difíceis de distinguir.</p><p>Exemplos: quantidade de clientes em diferentes áreas geográficas.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_10.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um mapa de área com regiões vermelhas e rosas."></p></td><td><p><b>Mapa de áreas</b> — Usados para taxas em vez de totais. Utilizam geografia básica sensível.</p><p>Exemplos: taxas de uso da Internet em determinadas áreas geográficas, preços de casas em diferentes bairros.<br></p></td></tr><tr><td><p><img src="https://help.tableau.com/current/blueprint/pt-br/Img/bp_visual_best_practices_11.png" style="visibility: visible;mso-wrap-style: square;width: 56px;height: 42px;" alt="Um gráfico de caixas estreitas."></p></td><td><p><b>Caixas estreitas</b> — Exibem a distribuição de um conjunto em dados específicos.</p><p>Exemplos: compreender rapidamente os dados, detectar padrões tendenciosos nos dados, identificar exceções nos dados.<br></p></td></tr></tbody></table>

## Layout

A maneira como o público-alvo “lê” seu painel é uma preocupação relevante. O objetivo do seu painel é ajudar a conduzir o olhar do leitor por várias visualizações de forma coordenada e contar a história por trás de cada informação. Seu painel precisa de um “fluxo” coerente e dispor diferentes informações em um layout que faça sentido. Quanto melhores forem os seus painéis, mais facilmente os usuários descobrirão o que está havendo, por que e o que há de mais importante. Reflita sobre como você está conduzindo o olhar do visualizador pelo painel. Está mostrando ao usuário para onde olhar a seguir?

A teoria do design tem muitos conselhos a oferecer sobre a melhor forma de obter sucesso nesse sentido. O layout é um componente essencial de qualquer design de painel bem-sucedido. Aqui estão alguns conceitos que você quer considerar ao criar visualizações:

- Jornal ou layout Z — O conteúdo mais importante é colocado na parte superior ou esquerda de uma visualização, de modo que os usuários sigam para a direita e para baixo para obter conteúdo mais específico.
- Espaço em branco — Usa o espaço negativo (pontos em branco) e de preenchimento para destacar seções da sua visualização. Evite usar “linhas de grade” grossas, como você veria em uma tabela.
- Tamanho — As partes mais importantes do conteúdo (KPIs, visualizações resumidas e por aí vai) devem ser maiores do que outros itens.
- Tipo de dispositivo — Com painéis para dispositivos específicos, você pode criar a melhor experiência de visualização possível em computadores desktop, laptops, tablets e telefones.

## Cor

A cor é um dos recursos estéticos mais poderosos, porque capta a atenção. É a primeira coisa que notamos e pode destacar imediatamente informações específicas ou identificar exceções, mas não é um recurso de design ilimitado.

O uso eficaz da cor é fundamental para criar visualizações de dados de qualidade: tipos de cores (alerta x destaque), criação de paletas de cores personalizadas e consistência são os principais aspectos a serem incorporados aos seus padrões.

O uso correto das cores é fundamental para criar histórias com dados coerentes e impactantes. Os principais fatores que devem ser levados em consideração para qualquer painel bem-sucedido são:

- Gerenciamento de opções de cores — As cores primárias que compõem a maior parte do design devem ser neutras. Usando técnicas como escala de cinza, você maximiza a possibilidade de contraste e visibilidade dos seus pontos controlados por dados. As cores adicionais (destaques, ênfases e alertas) devem refletir a marca. Qualquer cor adicional deve ser usada com parcimônia para chamar atenção a mensagens importantes nos dados.
- Tipos de cores — Entenda quando usar padrões de cores sequenciais, divergentes, categóricos, de destaque ou de alerta.
- [Paletas de cor personalizadas](https://help.tableau.com/current/pro/desktop/pt-br/formatting_create_custom_colors.htm) — Crie suas próprias paletas empresariais para proporcionar uma sensação de uniformidade e que possam servir de orientação para novos usuários.
- Consistência — Verifique suas visualizações para garantir que uma cor (por exemplo, vermelho) não signifique três coisas diferentes. Cores semelhantes e repetidas podem sugerir uma relação que não existe.
- Acessibilidade — lembre-se de considerar o daltonismo no processo de design.

## Títulos e subtítulos

Os títulos são uma maneira fácil de tornar seu painel mais fácil de digerir para o seu público. Você também pode adicionar mais contexto com subtítulos que descrevem como interagir com a planilha ou o painel. Essa é uma maneira eficaz e simples de facilitar a navegação pelos painéis. Neste exemplo, a pergunta atrai o público e depois diz a ele como responder à pergunta usando o painel.

![https://cdns.tblsft.com/sites/default/files/blog/4\_51.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_visual_best_practices_12.png)

Títulos e subtítulos eficazes

Da mesma forma, alterando o título do filtro para algo mais intuitivo, você orienta os visualizadores sobre como interagir com um painel.

![https://cdnl.tblsft.com/sites/default/files/blog/2\_114.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_changing_your_filter_215x89.png)

Exemplo de filtro

## Dicas de ferramenta

As dicas de ferramentas orientam os usuários, destacando informações importantes. Neste exemplo, Condado e Estado são destacados por um efeito de negrito e por uma mudança de cor, e não precisamos dividir ainda mais nosso gráfico de dispersão. É possível adicionar dimensões e medidas importantes e relacionadas à dica de ferramenta. Isso ajuda a poupar espaço e a despoluir o painel para que os visualizadores possam se concentrar mais em obter informações, e menos em interpretar a visualização.

![https://cdnl.tblsft.com/sites/default/files/blog/7\_25.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_changing_your_filter_1.png)

Dica de ferramenta eficaz

Se o visualizador perceber algo interessante na dica de ferramenta, ele poderá interagir diretamente com ela e ver o restante da visualização ganhar vida, destacando marcas e exceções relacionadas.

![https://cdnl.tblsft.com/sites/default/files/blog/8\_20.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_viewer_notices.png)

## Fontes

A tipografia é importante. Pode ser tentador usar vários tipos e tamanhos de fonte em um painel. Em vez disso, defina uma hierarquia clara para sua tipografia. Neste exemplo, há fontes distintas nos níveis superior, médio e inferior. A fonte no nível médio é azul para ser o foco da atenção do visualizador. A cor chama a atenção para o nível mais importante (que não necessariamente é a fonte do nível superior).

![Um exemplo de fontes de nível superior, médio e baixo.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_viewer_notices_1_422x279.png)

Fontes de nível superior, médio e inferior (Cortesia do livro The Big Book of Dashboards)

A seleção da fonte deve servir para reforçar uma hierarquia visual dentro da sua visualização usando tamanho, negrito, cor e tipo.

- Tamanho — elementos maiores transmitem importância quando são vistos. Reserve suas fontes de maior tamanho para KPIs, títulos e por aí vai
- Negrito — elementos em negrito transmitem importância quando são vistos. Você pode variar o uso de negrito em sua visualização em conjunto com o tamanho. Por exemplo, o título e os KPIs podem estar ambos numa fonte de 24 pontos, mas colocar seus KPIs em negrito dará destaque a eles, o que fará com que os usuários os vejam primeiro.
- Cor — geralmente é melhor não fugir muito dos tons de cinza e preto em seus títulos, textos e KPIs. Você pode destacar seus KPIs adicionando cores a eles, mas será preciso equilibrá-las às outras cores usadas na sua visualização. Nosso olhar é atraído por cores escuras, por isso é aconselhável clarear seus títulos para eles não competirem pela atenção dos usuários.

## Tamanho do painel

Por padrão, os painéis do Tableau estão configurados para usar um tamanho fixo. Se você mantiver essa configuração, não se esqueça de criar a visualização no tamanho em que ela será exibida. Você também pode definir Tamanho como Automático, de modo que o Tableau adapte automaticamente as dimensões gerais de uma visualização com base no tamanho da tela. Isso significa que, se você criar um painel de 1300 x 700 pixels, o Tableau o redimensionará para telas menores. O resultado, no entanto, pode ser visualizações comprimidas ou com barras de rolagem. O recurso de dimensionamento Intervalo ajuda a evitar isso.

![Um painel mostra configurações para tamanho mínimo e máximo.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_viewer_notices_2_163x265.png)

Intervalo de tamanho do painel

Se você estiver usando o Tableau Desktop para criar painéis, também pode criar layouts para dispositivo específicos. Por exemplo, para que o painel contenha um conjunto de exibições e objetos em tablets e mostre outro conjunto em celulares. Consulte [Criar layouts de painel para tipos de dispositivo diferentes](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_dsd_create.htm) para instruções passo a passo.

## Interatividade do painel

Ao criar um painel, você deve considerar seu público-alvo e como comunicar a ele que é possível interagir com o painel. Usuários experientes sabem clicar e experimentar, mas novos usuários podem não ter o conhecimento ou a confiança necessários. Seu trabalho é ajudá-los a tomar essas decisões conscientemente, não por acidente.

É importante que todas as opções de interatividade estejam claras para os usuários, mesmo que isso signifique criar legendas para instruí-los a clicar ou passar o mouse para obter mais informações. Adicione interatividade aos seus dados usando filtros, dicas de ferramenta e [ações](https://help.tableau.com/current/pro/desktop/pt-br/actions.htm). Os filtros são a maneira mais óbvia de interagir com um painel. Os usuários também podem interagir com suas visualizações selecionando marcas e passando o mouse para ver as dicas de ferramentas. As ações que você configura podem responder com navegação e alterações na exibição. Esta tabela enumera as maneiras de criar interatividade em seus painéis.

<table class="table--plain"><thead><tr><th><p>Tipo</p></th><th><p>Descrição</p></th></tr></thead><tbody><tr><td><p>Destaque e ações de destaque</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Localize dados de interesse com facilidade sem sair do contexto.</li><li style="list-style-type: disc;">Veja outras marcas com atributos compartilhados.</li><li style="list-style-type: disc;">Encontre dados relacionados entre planilhas.</li></ul></td></tr><tr><td><p>Filtragem e ações de filtro</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Concentre-se nos dados que deseja analisar.</li><li style="list-style-type: disc;">Controle o contexto dos dados.</li><li style="list-style-type: disc;">Exiba dados relevantes e remova dados desnecessários.</li></ul></td></tr><tr><td><p>Parâmetros</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Explore cenários hipotéticos.</li><li style="list-style-type: disc;">Personalize suas exibições.</li><li style="list-style-type: disc;">Aumente a flexibilidade do painel.</li></ul></td></tr><tr><td><p>Conjuntos e ações de conjuntos</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Atualize de forma dinâmica os membros de um conjunto.</li><li style="list-style-type: disc;">Compare partes com o todo.</li><li style="list-style-type: disc;">Detalhe hierarquias.</li><li style="list-style-type: disc;">Atualize um cálculo interagindo com os dados.</li></ul></td></tr><tr><td><p>Dicas de ferramenta</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Obtenha detalhes por demanda.</li><li style="list-style-type: disc;">Mantenha seu painel minimalista.</li><li style="list-style-type: disc;">Insira uma visualização em uma dica de ferramenta.</li></ul></td></tr><tr><td><p>Ações de URL</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Incorpore conteúdo externo em um painel.</li><li style="list-style-type: disc;">Obtenha informações mais aprofundadas sob demanda.</li><li style="list-style-type: disc;">Forneça links para sites da Web aos usuários.</li></ul></td></tr><tr><td><p>Navegação do painel</p></td><td><ul style="list-style-type: disc;margin-left: 19pt;"><li style="list-style-type: disc;">Guie os usuários pela sua pasta de trabalho.</li><li style="list-style-type: disc;">Direcione usuários para conteúdos adicionais.</li></ul></td></tr></tbody></table>

Ao criar painéis, considere como e por que você incorpora interatividade a eles. As seguintes perguntas podem ajudar:

- Por que um visualizador precisa interagir com o painel?
- Quais informações extras poderão ser obtidas com essa interatividade?

## Criar com o desempenho em mente

Quando falamos de [desempenho](https://help.tableau.com/current/pro/desktop/pt-br/performance_tips.htm), queremos dizer a velocidade na qual você pode trabalhar no Tableau. Isso pode significar a velocidade da análise de dados — por exemplo, se você trabalha no Tableau Desktop em um grande banco de dados corporativo que leva uma eternidade para ser executado em tempo real quando você o acessa remotamente. Também pode significar simplesmente a velocidade de carregamento de visualizações ou painéis que você acessa no seu computador, no Tableau Server ou no Tableau Cloud.

Desempenho e eficiência devem ser tratados como parte do processo de design, não como algo secundário. A responsividade é um fator de sucesso importante para os usuários finais quando eles visualizam relatórios e painéis. Por isso, agilizar ao máximo a execução de suas pastas de trabalho deixa os usuários mais satisfeitos.

São vários os fatores que tornam uma pasta de trabalho “eficiente”. Alguns deles são técnicos e outros mais direcionados aos usuários, mas, geralmente, uma pasta de trabalho eficiente é:

- Simples — a pasta de trabalho é fácil de criar e será fácil de manter no futuro? Ela aproveita os princípios da análise visual para comunicar claramente a mensagem de seu autor e dos dados?
- Flexível — a pasta de trabalho é capaz de responder às várias perguntas que os usuários desejam fazer ou apenas a uma pergunta? Ela envolve o usuário em uma experiência interativa ou é apenas um relatório estático?
- Rápida — a pasta de trabalho responde às perguntas dos usuários com a agilidade necessária? Isso inclui o tempo de abertura, de atualização e de resposta à interação. Essa avaliação pode ser um pouco subjetiva, mas, em geral, queremos que pastas de trabalho forneçam uma exibição de informações inicial e respondam às interações do usuário em segundos.

O desempenho de um painel é afetado pelo seguinte:

- O design visual do painel e da planilha. Por exemplo, a quantidade de elementos, a quantidade de pontos de dados, o uso de filtros e ações e por aí vai.
- Os cálculos; por exemplo, quais tipos de cálculos existem, onde eles são executados e por aí vai
- As consultas; por exemplo, a quantidade de dados retornada, o impacto do SQL personalizado e por aí vai
- As conexões de dados e as fontes de dados subjacentes.
- Algumas diferenças entre o Tableau Desktop e o Tableau Server ou o Tableau Cloud.
- Outros fatores do ambiente, como a configuração e a capacidade do hardware para o Tableau Server.

Para mais informações, consulte [Como criar pastas de trabalho eficientes](https://www.tableau.com/pt-br/learn/whitepapers/designing-efficient-workbooks).

## Acessibilidade

Para tornar suas visualizações acessíveis ao maior número possível de pessoas, ou se você trabalha em um ambiente sujeito aos requisitos da Seção 508 dos EUA ou a outras leis e regulamentos relacionados à acessibilidade, você pode usar o Tableau para criar visualizações de dados em conformidade com as Diretrizes de acessibilidade para conteúdo da Web (WCAG 2.0 AA). Isso inclui a criação de exibições acessíveis a usuários que usam leitores de tela, teclados em braille, navegação somente via teclado e assim por diante. Consulte [Criar exibições de dados para acessibilidade](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_overview.htm) para mais informações. Recursos adicionais estão disponíveis na publicação [“Perguntas frequentes: Acessibilidade”](https://community.tableau.com/s/question/0D54T00000C6nsjSAB/faq-accessibility) nos Fóruns da comunidade do Tableau.