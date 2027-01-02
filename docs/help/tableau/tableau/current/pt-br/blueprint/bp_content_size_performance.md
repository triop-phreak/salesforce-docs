---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1059089596591ff9a788c46054cb3178378f1d4419ace2cae29be01a86f70010
title: Tamanho e desempenho do conteúdo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d17114811fdaeae465f64eeb6492a75ab965fedad06a69e9ec8e50ed35c3055
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Pular para o conteúdo principal](#main-content)

# Tamanho e desempenho do conteúdo

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

O desempenho é uma responsabilidade compartilhada no Tableau Server e no Tableau Cloud, devido aos efeitos cumulativos que painéis lentos e atualizações de extração demoradas podem ter em todo o sistema. Baseando-se nos limites de desempenho definidos, você deve trabalhar com os usuários para melhorar o desempenho, alinhando-o às expectativas. Os painéis abaixo podem ser encontrados nas [exibições administrativas padrão](https://help.tableau.com/current/blueprint/pt-br/bp_administrative_views.htm#default-administrative-views) no Tableau Server e no Tableau Cloud. Para acessar as exibições administrativas no Tableau Server ou no Tableau Cloud, sua [função no site](https://help.tableau.com/current/server/pt-br/users_site_roles.htm) deve ser definida como Administrador do servidor ou Creator (Administrador de site).  

1. Qual é a distribuição do tamanho de pastas de trabalho e de fontes de dados? (Semanalmente)

![https://help.tableau.com/current/server/pt-br/Img/adminview\_space.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_content_size_performance.png)

1. Somente no Tableau Server: quanto tempo demora para as exibições carregarem? (Semanalmente) — Você definiu uma expectativa de tempo de carregamento para identificar quando uma pasta de trabalho está carregando muito lentamente? Você tem um procedimento de exceção em vigor?

![https://help.tableau.com/current/server/pt-br/Img/adminview\_loadtime.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_content_size_performance_1.png)

1. Como está o desempenho das extrações? (Semanalmente) — Verifique os sucessos e falhas das extrações e determine se você está enfrentando demoras na atualização de extrações.

![https://help.tableau.com/current/server/pt-br/Img/adminview\_extract.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_content_size_performance_2.png)

1. Somente Tableau Cloud: como está o desempenho dos clientes do Bridge? (Semanalmente)

![https://help.tableau.com/current/online/pt-br/Img/adminview\_bridge\_extracts.png](/tableau/current/pt-br/blueprint/pt-br/Img/adminview_bridge_extracts.png)

1. As assinaturas são entregues no prazo? (Semanalmente)

![https://help.tableau.com/current/server/pt-br/Img/adminview\_nonextract.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_content_size_performance_3.png)

## Aceleradores do Tableau

Os [Aceleradores do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/accelerators.htm) são painéis predefinidos projetados para ajudar você a começar rapidamente suas análises de dados. Nossa coleção de Aceleradores inclui dois painéis que os administradores podem usar para melhorar os tempos de carregamento do painel em escala. [Para saber mais, veja o blog do Tableau](https://www.tableau.com/pt-br/blog/how-improve-dashboard-load-times-people-and-processes).  
  
Acesse o conjunto completo de Aceleradores no [Tableau Exchange](https://exchange.tableau.com/) e no Tableau Desktop. Além disso, alguns Aceleradores estão disponíveis para uso ao criar uma pasta de trabalho no Tableau Cloud.