---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8899cc5725472c58462fd51588aa7377265da0088fd596ffd2d4397632ff4258
title: Utilização do conteúdo do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c2eda8d7f034cc62c49ec4fe52f4d30b8da4f04ad2755b1c3ceab38f3134f37
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[Pular para o conteúdo principal](#main-content)

# Utilização do conteúdo do Tableau

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

A utilização do conteúdo refere-se ao uso efetivo das visualizações de dados para decisões comerciais, mas o recurso Tráfego para exibições sozinho não fornece uma visão completa. Ao visualizar esses dados, coloque-os no contexto da quantidade esperada de utilizadores documentada na guia Casos de uso do [Planificador do Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_pt-BR.xlsx). As implantações do Tableau Server usarão o repositório do Tableau Server para [criar exibições personalizadas](https://help.tableau.com/current/server/pt-br/adminview_postgres.htm) com [informações do Tableau Server](https://github.com/tableau/community-tableau-server-insights). Os administradores de site do Tableau Cloud têm acesso a fontes de dados selecionadas, com o nome de [informações administrativas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

Por exemplo, se uma fonte de dados publicada tiver um público de 500 usuários que devem usá-la pelo menos uma vez por dia, esperamos que o painel Tráfego para exibições mostre aproximadamente 10.000 visualizações em um mês (20 dias úteis \* 500 usuários). Agora, se 250 pessoas visualizarem o painel duas vezes por dia, você terá 50% de engajamento, o que é um indicativo que ajudará você a entender se as informações são relevantes, se há uma lacuna de habilidades ou se metade do público ainda não se deu conta de que existe um painel os ajudará a realizar seu trabalho.

Para o conteúdo publicado no Tableau Server, cada criador de conteúdo também pode revisar a utilização do seu conteúdo na dica da ferramenta sparkline, passando o mouse sobre a miniatura da pasta de trabalho ou selecionando Quem visualizou esta exibição no menu. No Tableau Cloud, você pode entender quem acessou uma visualização usando a fonte de dados de informações administrativas de eventos do TS. Para saber mais sobre as informações administrativas do Tableau Cloud, consulte [Explorar as fontes de dados](https://help.tableau.com/current/online/pt-ber/adminview_insights.htm#explore-the-data-sources).

![Uma dica de ferramenta mostrando a utilização do conteúdo.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_272x170.png) ![A opção de menu Quem viu isto para visualizar a utilização do conteúdo.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_1_257x164.png)

Utilização do conteúdo

1. Em um site ou projeto, qual é o tráfego da visualização? (Mensal) — Entender a tendência de uso de um site e projeto ajudará você a compreender o crescimento ou se atividades adicionais junto à comunidade poderão educar os usuários sobre o conteúdo disponível. Abaixo, você pode ver que o tráfego no projeto representado em vermelho caiu drasticamente, enquanto as cores restantes na parte inferior mantêm-se estáveis. Use eventos do TS nas informações do Tableau Server e nas informações administrativas do Tableau Cloud.

![Um gráfico de linhas exibe o tráfego de exibição por projeto ao longo de seis meses.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_2.png)

1. Como o tráfego de visualização nos últimos 180 dias se compara aos últimos 30 dias? (Mensal) — As visualizações com tráfego reduzido devem ser revisadas e arquivadas com base no limite de atividades dentro de um determinado período. Se o conteúdo for publicado, mas não visualizado, ele consome recursos do sistema e potencialmente dificulta a localização de conteúdos mais relevantes pelos usuários. No exemplo abaixo, apenas três painéis (laranja) foram acessados nos últimos 30 dias. Use o conteúdo do TS nas Informações do Tableau Server. Observação: as informações administrativas do Tableau Cloud incluem 90 dias de dados. Para o Tableau Cloud, você deve medir as exibições acessadas nos últimos 90 dias versus 30 dias usando eventos do TS.

![Um gráfico de barras horizontais exibe o número de exibições nos últimos 180 e 30 dias.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_3.png)

1. Qual é o tamanho do público-alvo de uma pasta de trabalho em relação aos eventos de acesso? (Mensal) — Ao identificar casos de uso para conteúdo novo, você deve estimar o tamanho do público para uma pasta de trabalho específica. Ao comparar a contagem distinta de consumidores com o número de eventos de acesso, você pode entender o impacto do conteúdo. O conteúdo no canto inferior esquerdo (público reduzido/tráfego reduzido) deve ser revisado e removido se não for mais útil. Use eventos do TS nas informações do Tableau Server e nas informações administrativas do Tableau Cloud.

![Um gráfico de bolhas que visualiza a relação entre público e exibições.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_4_318x255.png)

1. Qual é o tamanho do público-alvo de uma fonte de dados em relação aos eventos de acesso? (Mensal) — Da mesma forma que no exemplo anterior, ao identificar casos de uso para conteúdo novo, você deve estimar o tamanho do público para uma fonte de dados específica. Ao comparar a contagem distinta de consumidores com o número de eventos de acesso, você pode entender o impacto do conteúdo. O conteúdo no canto inferior esquerdo (público reduzido/tráfego reduzido) deve ser revisado e removido se não for mais útil. Use eventos do TS nas informações do Tableau Server e nas informações administrativas do Tableau Cloud.

![Um gráfico de bolhas representa visualmente a conexão entre o público e o acesso à fonte de dados.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_5_304x284.png)

1. Quais são os criadores/proprietários do conteúdo? (Mensal) — Usuários que criam e compartilham conteúdo estão colocando em prática a visão de análise moderna da sua organização. Para entender quem está publicando no Tableau, revise o projeto, a pasta de trabalho e os proprietários de fontes de dados certificadas e não certificadas. Use usuários do TS nas informações do Tableau Server e nas informações administrativas do Tableau Cloud.

![Um gráfico de barras exibe a contagem de projetos próprios, pastas de trabalho, fontes de dados certificadas e fontes de dados para cada usuário.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_content_utilization_6.png)