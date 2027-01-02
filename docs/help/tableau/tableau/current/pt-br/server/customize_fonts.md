---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e9c87778e6229a2407dfe1408232cfffba8891809b1b1616f3ed6ef65e1dff1
title: Usar fontes personalizadas no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/pt-br/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1c857df35d730d69ba5f99cd0427b096ff72ca36b0dfc9f69589dc05c50de01
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Usar fontes personalizadas no Tableau Server

É possível usar fontes personalizadas com o Tableau Server. Quando você faz isso, a maneira mais segura de garantir que os usuários tenham a experiência pretendida é mantendo o seguinte em mente:

\-- As fontes precisam ser instaladas no computador onde o Tableau Server é executado. Nos servidores Windows, instale as fontes para todos os usuários (selecione Instalar para todos os usuários). Depois de instalar as fontes, reinicie o Tableau Server para usar as novas fontes.
- As fontes precisam ser instaladas em qualquer computador cliente que será conectado ao Tableau Server. Você precisa ter as fontes instaladas localmente para que o navegador as exiba corretamente.
- Como prática recomendada, use "fontes seguras para a Web" que são instaladas por padrão em todos os principais navegadores. Isso aumenta a probabilidade delas serem exibidas corretamente nas máquinas dos clientes.
- Navegadores diferentes renderizam as mesmas fontes de maneiras diferentes, de modo que até quando o navegador do cliente tem a fonte personalizada instalada, ela pode ficar diferente quando visualizada em navegadores distintos. Isso pode ser especialmente perceptível com comentários ou títulos em que o espaçamento específico é usado para um efeito não intencional.

**Observação:** para obter mais informações sobre a instalação de fontes no Windows, consulte a [Base de dados de conhecimento da Microsoft](https://support.microsoft.com/pt-br/kb/314960).