---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58c1594fbd6b5fbc0003f294303988204b89867ff77c80b7ba44f19561aa15c5
title: Usar fontes personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a316da7a6df26cd1a16a2db750e95e8992de512ec475cfec14bf2f2071ae205
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Usar fontes personalizadas

O Tableau fornece uma variedade de fontes para você usar nas suas visualizações, incluindo as fontes nas famílias tipográficas padrão: Tableau. No entanto, talvez deseje usar uma fonte que não seja a fornecida. Por exemplo, pode desejar usar uma fonte exclusiva para a marca da sua empresa.

Para usar uma fonte personalizada no Tableau, a primeira etapa é instalá-la nos computadores que executam o Tableau. Isso inclui o Tableau Desktop e, se estiver publicando no Tableau Server, qualquer computador que executa o Tableau Server.

> [!IMPORTANT]
> 
> se uma fonte especificada no Tableau Desktop também não estiver instalada em todos os nós do Tableau Server, o Tableau Server substituirá a fonte padrão.

Para garantir que o Tableau Server possa renderizar corretamente a fonte, certifique-se de que a fonte esteja na lista de fontes instaladas em todos os navegadores. Essas fontes comumente instaladas são chamadas de fontes "seguras da Web", como detalhado [aqui](https://www.cssfontstack.com/).

**Observação:** ao baixar uma pasta de trabalho do Tableau Server, as fontes personalizadas não são baixadas com essa pasta.

Para obter mais informações sobre a instalação de fontes, consulte os links a seguir.

- [Como instalar ou remover uma fonte no Windows](https://support.microsoft.com/pt-br/kb/314960) (Base de dados de conhecimento da Microsoft)
- [Noções básicas do Mac: Catálogo de Fontes](https://support.apple.com/pt-br/HT201749) (Suporte da Apple)

Após instalar as fontes, elas aparecerão automaticamente no painel de formatação do Tableau Desktop, podendo usá-lo para alterar as fontes na pasta de trabalho ou em níveis de planilha. Consulte [Formatar no nível da pasta de trabalho](https://help.tableau.com/current/public/desktop/pt-br/formatting_workbook.htm), [Formatar no nível da planilha](https://help.tableau.com/current/public/desktop/pt-br/formatting_worksheet.htm) e [Formatar texto e números](https://help.tableau.com/current/public/desktop/pt-br/formatting_specific.htm) para obter detalhes.

## Publicar fontes personalizadas

A publicação de uma pasta de trabalho com uma fonte personalizada depende corretamente de saber como é a interação do autor e da pasta de trabalho.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/Font_Flow_2.png" alt="Um diagrama ilustrando as conexões entre um servidor, desktop, conector e o Tableau."></p></td><td><h4>Publicação de um fluxo de trabalho de fonte personalizada</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>A pasta de trabalho é criada no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">ou</span></p></li><li value="2"><p>A pasta de trabalho é criada usando a Criação da Web.</p></li></ol><p><span class="uicontrol">em seguida</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>A pasta de trabalho é publicada no Tableau Server.</p><p><span class="uicontrol">ou</span></p></li><li value="4"><p>A pasta de trabalho é publicada no Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Se</h4></td><td><h4>Em seguida</h4></td></tr><tr><td><p><span class="uicontrol">A</span>- A pasta de trabalho é criada no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Você pode usar qualquer fonte instalada no computador da pasta de trabalho.</p></td></tr><tr><td><p><span class="uicontrol">B</span>- A pasta de trabalho é criada usando a Criação da Web.</p></td><td><p>Somente as fontes instaladas no Tableau Server ou Tableau Cloud são funcionais ao formatar seu texto.</p></td></tr><tr><td><p><span class="uicontrol">C</span>- A pasta de trabalho é publicada no Tableau Server.</p></td><td><p>Qualquer fonte personalizada deve ser instalada em todos os nós do servidor.</p><p>Se a fonte não estiver instalada no Tableau Server, a fonte de desinstalação será substituída por uma fonte substituta na publicação.</p></td></tr><tr><td><p><span class="uicontrol">D</span>- A pasta de trabalho é publicada no Tableau Cloud.</p></td><td><p>Somente as fontes compatíveis com o Tableau Cloud serão exibidas.</p><p>Todas as fontes não suportadas na pasta de trabalho serão substituídas por uma fonte na publicação. Para obter uma lista das fontes aceitas, consulte <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Base de dados de conhecimento: fontes não exibidas como esperado</a>.</p></td></tr></tbody></table>

### Solucionar problemas de fontes personalizadas em pastas de trabalho publicadas

Uma vez publicada, qualquer visualizador da pasta de trabalho precisará ter as fontes personalizadas instaladas no computador. É por isso que é uma prática recomendada limitar-se às fontes do Tableau ou fontes seguras da Web.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problemas">Problemas</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="possível-solução">Possível solução</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Algumas fontes são precisas na exibição, mas outras não são.</p></td><td class="BodyD-Column1-Body1">Quando uma exibição tem muitas marcas, o servidor renderiza as marcas no lado do servidor e exibe-as como uma imagem estática. Isso pode resultar em algumas fontes na exibição inconsistentes com o resto da exibição. Para resolver esse problema, reduza o número de marcas por exibição.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>O espaçamento na fonte aparece diferente para diferentes visualizadores.</p></td><td class="BodyD-Column1-Body2">Se o visualizador tiver a fonte personalizada instalada em seu computador, ele verá a fonte exibida com precisão. No entanto, cada navegador usa um método ligeiramente diferente para renderizar fontes, portanto, ver pequenas diferenças nas fontes entre os navegadores é esperado.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Uma fonte diferente aparece para os visualizadores.</p></td><td class="BodyA-Column1-Body1">Se o visualizador não tiver a fonte personalizada instalada em seu computador, todas as fontes desinstaladas na pasta de trabalho serão substituídas por uma fonte substituta selecionada pelo navegador.</td></tr></tbody></table>