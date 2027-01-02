---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea6091050d9253490397b98cf0c9245fd31168b3a1c4cfacb1dfd261fef5720b
title: "Tutorial: Introdução ao Tableau Desktop"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ada50409634ff65fedb79e67759c70875b8d4280252a85086708efe9253d9849
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[Pular para o conteúdo principal](#main-content)

# Tutorial: Introdução ao Tableau Desktop

##### Saiba como conectar-se aos dados, criar visualizações de dados, apresentar suas descobertas e compartilhar suas ideias e informações com outras pessoas.

Este tutorial apresenta recursos e funções do Tableau Desktop. Ao longo deste tutorial, você criará várias visualizações em uma pasta de trabalho do Tableau. As etapas que você executará e a pasta de trabalho na qual você trabalhará são baseadas em uma história de um funcionário que trabalha na matriz de uma grande cadeia de varejo. A história se desenvolve conforme você segue respondendo perguntas sobre os negócios e seu desempenho.

Você aprenderá como se conectar a dados no Tableau Desktop; criar, apresentar e compartilhar exibições úteis e aplicar recursos importantes ao longo do caminho. Reserve de uma a três horas para concluir as etapas.

## Esta é a história...

Suponha que você é funcionário de uma grande cadeia de varejo. Seu gerente acaba de receber o relatório trimestral de vendas e observou que as vendas parecem melhores para alguns produtos do que para outros e o lucro em algumas áreas não está tão bem quanto esperado. Sua chefe está interessada em resultados: é seu trabalho observar as vendas e a rentabilidade geral para ver se consegue encontrar o que está gerando esses números.

Ela também pediu que você identificasse áreas a serem aprimoradas e que apresentasse suas descobertas para a equipe. A equipe pode analisar seus resultados e agir para melhorar as vendas e a lucratividade das linhas de produto da empresa.

Você usará o Tableau Desktop para criar uma exibição simples dos dados de seu produto, mapear as vendas e a lucratividade do produto por região, criará um painel com suas descobertas e criará uma história para apresentar. Em seguida, você compartilhará suas descobertas na Web para que os membros remotos da equipe possam ver.

Expanda as seções **Saiba mais** para obter exemplos e informações de histórico. Dê uma chance:

Saiba mais: conexão com dados

Da primeira vez, use a fonte de dados Exemplo - Superloja. (Mostraremos como). Depois que você se familiarizar com a funcionalidade principal do Tableau Desktop, use estas etapas em seus próprios dados.

Se você precisar baixar o conjunto de dados Superloja, poderá acessá-lo na página [Dados de exemplo do Tableau Public](https://public.tableau.com/app/learn/sample-data).

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="etapas">Etapas</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-connect.htm" class="xref">Etapa 1: conectar aos seus dados</a></h5><div class="mobile-hide">Saiba tudo sobre a página Inicial e como se conectar aos seus dados.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-connect.htm" class="link">VÁ PARA A ETAPA</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-drag.htm" class="xref">Etapa 2: arrastar e soltar para uma ter uma visão preliminar</a></h5><div class="mobile-hide">Conheça o espaço de trabalho do Tableau, aprenda a linguagem do Tableau e comece a examinar seus dados.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-drag.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-focus.htm" class="xref">Etapa 3: Concentrar-se em seus resultados</a></h5><div class="mobile-hide">Faça perguntas mais detalhadas e use ferramentas adicionais para refinar sua exibições e obter informações sobre os seus dados.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-focus.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-explore.htm" class="xref">Etapa 4:&nbsp;explorar seus dados geograficamente</a></h5><div class="mobile-hide">Saiba como dispôr seus dados em um mapa para ver se é possível observar alguma tendência.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-explore.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-drilldown.htm" class="xref">Etapa 5: Analisar os detalhes</a></h5><div class="mobile-hide">Analise os detalhes de seus dados e descubra como criar um filtro de Principais.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-drilldown.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-build.htm" class="xref">Etapa 6: criar um painel para mostrar suas informações</a></h5><div class="mobile-hide">Saiba como criar e formatar um painel para exibir a visualização criada por você.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-build.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-story.htm" class="xref">Etapa 7: Criar uma história para apresentar</a></h5><div class="mobile-hide">Saiba como criar e formatar uma história para apresentar suas descobertas.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-story.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-share.htm" class="xref">Etapa 8: compartilhar suas descobertas</a></h5><div class="mobile-hide">Compartilhe suas descobertas com sua organização no Tableau Server ou no Tableau Cloud, ou compartilhe-as com o mundo no Tableau Public.</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-share.htm" class="link">VÁ PARA A ETAPA</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm" class="xref">Biblioteca de aprendizado</a></h5><div class="mobile-hide">Agora que você é um astro dos dados, continue aprendendo com esses recursos adicionais.</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/pt-br/get-started-tutorial-next.htm" class="link">IR PARA A BIBLIOTECA</a></p></td></tr></tbody></table>