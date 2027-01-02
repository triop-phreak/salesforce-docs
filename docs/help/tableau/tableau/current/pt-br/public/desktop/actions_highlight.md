---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32e6073ec161df1a40f7c341439e72514f7b36d1b05d747dd67b067ecedc1711
title: Ações de destaque
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/actions_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/actions_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87a2ad45a2376a57d4e2ee919b73b9a1f193a0d7d39ea17ec658d5cbe5ae38ed
description: Use highlight actions to call attention to related marks by coloring them and dimming all others.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ações de destaque

As ações de destaque permitem chamar atenção para marcas de interesse colorindo marcas específicas e esmaecendo todas as outras. É possível destacar marcas na exibição usando várias ferramentas. Por exemplo, você pode selecionar manualmente as marcas que deseja destacar, usar a legenda para selecionar marcas relacionadas, usar o destacador para pesquisar marcas ou criar uma ação de destaque avançada.

A tabela a seguir descreve os diferentes métodos que você pode usar para destacar marcas em uma exibição, um painel ou uma história.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Método de destaque</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Benefícios</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quando você pode usar</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><a href="https://help.tableau.com/current/public/desktop/pt-br/inspectdata_pan_zoom.htm#Select" class="xref">Selecionar marcas</a></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Selecione manualmente um grupo de marcas para destacar na exibição.</li><li><p>A seleção é salva com a pasta de trabalho.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando você deseja destacar uma seleção de marcas manualmente e esmaecer todas as outras.</li><li><p>Funciona bem com pequenos domínios ou em exibições com uma pequena quantidade de dados.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Legendas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Suporte a destaque uni e bidirecional.</li><li><p>Destaque na cor, no tamanho ou na forma.</p></li><li><p>É possível desativar ou ativar a ação de destaque da pasta de trabalho ou das planilhas da barra de ferramentas.</p></li><li><p>Sua seleção é salva com a pasta de trabalho e pode ser incluída em painéis e histórias e ao publicar.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando desejar se concentrar em determinados membros em uma exibição e esmaecer todos os outros.</li><li><p>Quando desejar destacar usando apenas a legenda ou a legenda e a exibição.</p></li><li><p>Funciona bem com pequenos domínios ou em exibições com uma pequena quantidade de dados.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destacador</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Pesquise por pontos de dados em uma exibição usando palavras-chave ou selecione em uma lista suspensa.</li><li><p>Destaque marcas ao mesmo tempo que mantém o contexto dos outros pontos de dados.</p></li><li><p>Os valores são atualizados automaticamente quando os dados subjacentes são atualizados.</p></li><li><p>Os destacadores adicionados a planilhas também aparecem em painéis e histórias.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><ul><li>Quando desejar destacar uma marca ou um grupo de marcas em um campo discreto incluído na exibição.</li><li><p>Quando desejar fazer comparações ad hoc com destaque instantâneo.</p></li><li><p>Funciona bem com domínios grandes e grandes quantidades de dados.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ações (<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> somente)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Destaca os dados com base nos critérios definidos por você.</li><li><p>Especifica as planilhas de origem e destino às quais aplicar a ação de destaque.</p></li><li><p>Especifica os campos a serem usados para destaque.</p></li><li><p>É possível especificar diferentes tipos de ações a serem executadas no mesmo clique (por exemplo, filtro e destaque).</p></li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><ul><li>Quando você deseja incorporar a exploração interativa em um painel.</li><li><p>Quando você deseja destacar pontos de dados em um painel usando campos específicos.</p></li></ul></td></tr></tbody></table>

## Outros artigos nesta seção