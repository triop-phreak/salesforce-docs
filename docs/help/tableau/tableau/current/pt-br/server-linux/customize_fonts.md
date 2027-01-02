---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2e73c946189bea6703b899b672553a6361970baeacffbaee9a781ab14d695b0
title: Usar fontes personalizadas no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950c7c57eff8b3835d9ebb044093870536ce9d9b3fb5b377995d75748f231c11
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Usar fontes personalizadas no Tableau Server

É possível usar fontes personalizadas com o Tableau Server. Quando você faz isso, a maneira mais segura de garantir que os usuários tenham a experiência pretendida é mantendo o seguinte em mente:

\-- As fontes precisam ser instaladas no computador onde o Tableau Server é executado. Depois de instalar as fontes, reinicie o Tableau Server para usar as novas fontes.
- As fontes precisam ser instaladas em qualquer computador cliente que será conectado ao Tableau Server. Você precisa ter as fontes instaladas localmente para que o navegador as exiba corretamente.
- Como prática recomendada, use "fontes seguras para a Web" que são instaladas por padrão em todos os principais navegadores. Isso aumenta a probabilidade delas serem exibidas corretamente nas máquinas dos clientes.
- Navegadores diferentes renderizam as mesmas fontes de maneiras diferentes, de modo que até quando o navegador do cliente tem a fonte personalizada instalada, ela pode ficar diferente quando visualizada em navegadores distintos. Isso pode ser especialmente perceptível com comentários ou títulos em que o espaçamento específico é usado para um efeito não intencional.

**Observação:** para obter mais informações sobre a instalação de fontes no Linux, consulte a documentação e o suporte da sua distribuição Linux.