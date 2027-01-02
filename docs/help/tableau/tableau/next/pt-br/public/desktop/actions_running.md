---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c55949c0a4760e40c2a8a30c27129f273f50b3a9a92c2498675cd89e39731024
title: Execução de ações
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a79941392219b5db2efd969d519396f495872630117e759f12985e94a13c06e
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Execução de ações

Dependendo de como a ação é criada, é possível usar um destes três métodos para executar uma ação:

- Focalizar - repouse o ponteiro sobre uma marca na exibição para executar a ação. Esta opção é ideal para ações de destaque e filtro em um painel.
- Selecionar - clique em uma marca na exibição para executar a ação. Esta opção é ideal para todos os tipos de ações.
- Menu - no Tableau Desktop, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) em uma marca selecionada na exibição e selecione uma opção no menu de contexto. No Tableau Server ou Tableau Cloud, clique com o botão esquerdo (clique em Mac) em uma marca selecionada na exibição para ver o menu de contexto. Esta opção é ideal para ações de filtro e URL.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Focalizar</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Selecionar</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/pt-br/Img/actions2.png" style="text-align: center;" alt="Um gráfico de dispersão com dois grupos de pontos."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/pt-br/Img/actions4.png" style="text-align: center;" alt="Um gráfico de dispersão com dois grupos de pontos e um cursor selecionando uma marca."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/v0.0/public/desktop/pt-br/Img/actions1.png" style="text-align: center;" alt="Dica de ferramenta com nome do produto, modo de envio, lucro e qualidade."></td></tr></tbody></table>

Os links nem sempre são visíveis em todas as planilhas e marcas. Como os links são mapeados em campos específicos na fonte de dados, eles só estarão disponíveis para as planilhas que usam os campos mapeados. Por exemplo, se você adicionar um hiperlink que usa Latitude e Longitude como parâmetros no link, o link só estará disponível para planilhas que usam Latitude e Longitude na exibição. Além disso, o link só estará disponível em marcas e cabeçalhos que contenham valores relevantes.