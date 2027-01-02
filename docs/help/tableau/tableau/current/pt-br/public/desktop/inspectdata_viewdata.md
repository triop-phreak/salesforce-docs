---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c024ebb0633c108a4c000e471e5cc1abebb048d85eec7c096a5d9018d10a18b5
title: Visualizar dados subjacentes
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03a21ace8487ff031f39bd33aa4844cac60301082f40711498283deef4ccd19a
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Visualizar dados subjacentes

Ao ver uma visualização do Tableau, você se pergunta quais dados compõem cada marca ou até mesmo a visualização inteira?Uma visualização típica contém medidas agregadas com base na estrutura das dimensões na exibição.Cada marca que você vê em uma visualização tem dados de coluna e linha subjacentes.A janela Exibir dados exibe esses dados em um formato tabular, com escopo para a seleção atual ou a exibição atual.

Se você tiver as permissões necessárias, poderá exibir dados subjacentes em uma planilha, planilhas em um painel ou na página Fonte de dados.Na planilha, você pode [personalizar](#CustomizeView) a janela Exibir dados e [baixar](#DownloadAll) essa exibição personalizada no formato CSV.

**Observação**: os resultados de classificação personalizados não são incluídos nos dados baixados.

Por padrão, a janela Exibir dados exibe até 10.000 linhas de dados no Tableau Desktop e até 200 linhas de dados no Tableau Cloud e no Tableau Server.

**Observação**: As colunas podem ser exibidas de forma diferente na janela Exibir dados, e a ordem da coluna pode ser diferente quando você exportá-la para o formato CSV.No Tableau versão 2022.1 e posterior, você pode personalizar manualmente a ordem das colunas antes de exportar os dados.  
  
Essa mudança na forma como a ordem da coluna é tratada na janela Exibir dados é necessária para compatibilidade com relacionamentos e tabelas lógicas.Se você usar scripts que dependem de uma ordem de coluna personalizada, recomendamos usar a API de extensões do Tableau para exibir dados e baixar dados subjacentes para o formato CSV.

## Onde você pode abrir a janela Exibir dados

Os dados que você vê na janela Exibir dados variam dependendo do contexto de onde você os abre.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Contexto</th><th>Escopo</th><th>Como</th></tr></thead><tbody><tr><td><p><b>Planilha: Marca ou Marcas Selecionadas</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Em uma planilha, selecionar uma ou mais marcas e, em seguida, selecionar Exibir dados no menu de dica de ferramenta exibe os dados subjacentes com escopo para a marca individual ou um grupo de marcas.</p><p><b>Observação</b>: a opção <span class="uicontrol">Incluir botões de comando</span> deve ser selecionada para que as dicas de ferramentas do botão Exibir dados estejam disponíveis.</p><p>Essa visualização pode ser personalizada e baixada.</p></td><td><p>Selecione uma ou mais marcas na exibição e selecione <span class="uicontrol">Exibir dados</span> no menu de dica de ferramenta.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_commandbutton.png" alt="Uma marca é selecionada em uma visualização, abrindo um menu.O ícone para Exibir Dados (uma tabela) é destacado."></p></td></tr><tr><td><p><b>Página da fonte de dados: por tabela</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Na página Fonte de dados, você pode abrir Exibir dados para cada tabela listada na fonte de dados (painel esquerdo).</p><p>Você pode mover e classificar colunas nessa exibição, mas não pode fazer download dos dados.</p></td><td><p>Selecione Exibir dados ao lado de uma tabela no painel esquerdo da página Fonte de dados.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_datasource.png" alt="O livro é selecionado, o ícone Exibir dados (uma tabela) é destacado."></p><p>Você também pode exibir a janela Exibir dados para SQL personalizado clicando em <span class="uicontrol">Visualizar resultados</span> na caixa de diálogo SQL personalizado.</p></td></tr><tr><td><p><b>Planilha: botão Download na barra de ferramentas</b></p><p>Tableau Cloud e Tableau Server</p></td><td><p>Em uma planilha (modo de visualização ou edição), selecionar Dados no menu do botão Download exibe todos os dados subjacentes usados em uma visualização.</p><p>Em um painel, os dados subjacentes podem ser visualizados com base na planilha selecionada.Selecione uma planilha no painel antes de clicar no botão Download para disponibilizar a opção Dados.</p><p>Essa visualização pode ser personalizada e baixada.</p></td><td><p>No menu do botão Download, selecione <span class="uicontrol">Dados</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_open_web.png" alt="Um cursor seleciona “Dados” no menu suspenso Download."></p></td></tr><tr><td><p><b>Planilha: painel Dados</b></p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> somente</p></td><td><p>Em uma planilha, selecionar Exibir dados na parte superior do painel Dados exibe dados tabulares para cada campo na fonte de dados, listados por tabela.</p><p>Essa visualização pode ser personalizada e baixada.</p></td><td><p>No painel Dados, clique no botão Exibir dados ao lado do campo Pesquisar.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_datapane_open.png" alt="O ícone Exibir dados (uma tabela) ao lado da barra de pesquisa e do ícone de filtro."></p></td></tr><tr><td><p><b>Planilha: menu de análise</b></p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> somente</p></td><td><p>Em uma planilha, selecionar Exibir dados no menu Análise exibe todos os dados subjacentes usados em uma visualização. A tabela ou tabelas correspondentes para medidas usadas na visualização são listadas no painel Guias.</p><p>Essa visualização pode ser personalizada e baixada.</p></td><td><p>No menu Análise, selecione <span class="uicontrol">Exibir Dados</span>.</p><p>Em visualizações que não são tabelas de texto, você também pode clicar com o botão direito do mouse na exibição e selecionar <span class="uicontrol">Exibir dados</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_rtclk.png" alt="No menu Análise, Exibir dados é destacado."></p></td></tr><tr><td><b>Painel: menu Análise</b><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> somente</p></td><td><p>Em um painel, selecionar Exibir dados no menu Análise exibe todos os dados subjacentes usados na planilha selecionada no momento.Se nenhuma planilha estiver ativa no momento, os dados da planilha padrão serão exibidos.As tabelas correspondentes para medidas usadas na visualização são listadas no painel Guias.</p><p>Essa visualização pode ser personalizada e baixada.</p></td><td><p>No menu Análise, selecione <span class="uicontrol">Exibir Dados</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_dashboard.png" alt="Caixa de diálogo Exibir dados sobrepondo um painel; a planilha selecionada refere-se aos dados exibidos na caixa de diálogo."></p><p>Observe a borda mais escura ao redor da planilha <b>Detalhes do pedido</b>, indicando que essa planilha foi selecionada no painel, e a caixa de diálogo Exibir dados mostra a caixa de diálogo <b>Detalhes do pedido</b>.</p></td></tr></tbody></table>

## Abrir Exibir dados em uma planilha

Ao abrir Exibir dados em uma planilha, você pode personalizar a exibição da janela Exibir dados e fazer download dessa exibição personalizada.

A janela Exibir dados exibe várias guias no lado esquerdo da janela.O número de guias e os tipos de guias variam dependendo do escopo atual.

- A guia Resumo, que mostra as dimensões que definem a exibição e a medida agregada ou medidas que compõem a marca.  
    Quando mais de um campo de data contínua for usado em uma exibição, as linhas para valores de campo não serão mescladas nos dados de resumo.Esse comportamento se aplica a dimensões contínuas em geral, mas geralmente ocorre com campos de data.
- Uma guia para cada tabela que tenha uma medida presente na exibição, mostrando todos os campos daquela tabela.A guia Dados completos é exibida para fontes de dados de tabela única.  
    Para mostrar todos os campos, selecione (Todos) em Mostrar campos.Quando (Todos) estiver selecionado, cada guia também mostrará todas as dimensões que definem a exibição, independente de qual tabela elas são.
- Os nomes dos campos são mostrados como cabeçalhos de coluna.Passe o mouse próximo ao topo de uma coluna para exibir o menu suspenso e o botão Classificar.Você também pode clicar em qualquer lugar no cabeçalho de uma coluna para exibir seu menu suspenso.
- Alguns cálculos usados na exibição também podem ser exibidos nas guias:
    - Cálculos que não pertencem a uma tabela no painel Dados, como cálculos agregados ou cálculos que abrangem tabelas.
    - Cálculos LOD (apenas `FIXED` ou `INCLUDE`), mesmo que residam em uma tabela no painel Dados.Os cálculos LOD Ad-hoc não são mostrados em Exibir dados.
    - Todos os campos relevantes utilizados no cálculo são exibidos, independente de sua tabela original, bem como o valor do próprio cálculo.

### Abra Exibir dados em uma visualização para uma ou mais marcas

Clique em uma marca para exibir a dica da ferramenta.No menu Dica de ferramenta, clique no ícone Exibir dados ![O ícone Exibir dados (uma ilustração simplificada de uma tabela).](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_icon_solo.png).Você também pode selecionar várias marcas simultaneamente e, em seguida, clicar em Exibir dados no menu de dica de ferramenta para ver os resultados combinados de Exibir dados.

![Uma marca é selecionada em uma visualização, abrindo um menu.O ícone para Exibir Dados (uma tabela) é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_commandbutton.png)

**Observação**: a opção Incluir botões de comando deve ser selecionada para que as dicas de ferramentas na visualização do botão Exibir dados estejam disponíveis.

### Abrir dados de exibição para a exibição inteira

#### Tableau Cloud e Tableau Server

Para ver os dados subjacentes de toda a exibição, no modo de exibição ou edição, clique no botão Download na barra de ferramentas e selecione Dados.Certifique-se de que nenhuma marca esteja selecionada na exibição, caso contrário, os dados são delimitados para sua seleção.

Em um painel, os dados subjacentes podem ser visualizados com base na planilha selecionada.Selecione uma planilha no painel antes de clicar no botão Download para disponibilizar a opção Dados.

![Um cursor seleciona “Dados” no menu suspenso Download.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_open_web.png)

#### Tableau Desktop

Para ver os dados subjacentes de toda a exibição, no menu Análise, selecione Exibir dados.A janela Exibir dados é exibida com resultados semelhantes para visualização de dados de uma marca, mas, em vez disso, exibe todos os dados em uso na exibição.

### Abra Exibir dados para o painel Dados

Para ver os dados subjacentes de cada campo na fonte de dados, listados por tabela, clique no ícone Exibir dados ![O ícone Exibir dados (uma ilustração simplificada de uma tabela).](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_icon_solo.png) na parte superior do painel Dados, ao lado do campo Pesquisar.

![O ícone Exibir dados (uma tabela) ao lado da barra de pesquisa e do ícone de filtro.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_datapane_open.png)

Você pode abrir o painel Exibir dados para dados apenas no Tableau Desktop.

## Abra Exibir dados na página Fonte de dados

A janela Exibir dados pode ser aberta por tabela para a fonte de dados.Exibir dados da fonte de dados antes ou durante a análise pode ser útil para ter uma noção do escopo de cada tabela, seus campos e seus valores, e impressões gerais sobre os dados.

Ao abrir Exibir dados na página Fonte de dados, você pode mover e classificar as colunas de campo na janela Exibir dados, mas não pode baixar os dados.

Na página Fonte de dados, passe o cursor do mouse sobre uma tabela ou planilha no painel à esquerda para exibir o ícone Exibir dados ![O ícone Exibir dados (uma ilustração simplificada de uma tabela).](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_icon_solo.png) e, em seguida, clique no ícone.

![O livro é selecionado, o ícone Exibir dados (uma tabela) é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_datasource.png)

A janela Exibir dados exibe os dados dessa tabela.

## Personalizar a janela Exibir dados

Todas as opções de personalização estão disponíveis quando você abre Exibir dados em uma planilha e são usadas para dados baixados.

As personalizações feitas permanecem até você fechar a janela Exibir dados.Fechar a janela Exibir dados descarta todas as personalizações.

**Observação**: para a página Fonte de dados, classificar e mover campos são as únicas opções disponíveis para Exibir dados.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Opção</th><th>Como</th><th>Onde</th></tr></thead><tbody><tr><td><p><b>Mostrar ou ocultar colunas de campo</b></p></td><td><p>Clique em <span class="uicontrol">Mostrar campos</span> e marque ou desmarque um nome de campo.Para mostrar todos os campos, selecione <span class="uicontrol">(Todos)</span>.</p><p>Os campos são adicionados à direita dos campos exibidos no momento.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_showfields.png" alt="O botão Mostrar campos é selecionado e os valores são listados.Alguns campos são verificados."></p></td></tr><tr><td><p><b>Mover colunas de campo</b></p></td><td><p>Selecione uma ou mais colunas de campo e clique nas setas para a direita ou para a esquerda na parte superior da janela.Ou selecione o menu suspenso e clique em <span class="uicontrol">Mover para a direita</span> e <span class="uicontrol">Mover para a esquerda</span>.</p><p class="note"><b>Dica</b>: para agrupar colunas não adjacentes, pressione Ctrl enquanto seleciona as colunas e, em seguida, mova as colunas selecionadas para a esquerda ou para a direita.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_move.png" alt="Uma coluna da tabela é selecionada.Uma seta de menu suspenso é destacada, e ícones para mover colunas são destacados.Há também um menu de texto com opções para mover colunas."></p></td></tr><tr><td><p><b>Remover colunas de campo</b></p></td><td><p>Clique no sinal = e selecione <span class="uicontrol">Interseções</span> no menu suspenso.Ou clique em <span class="uicontrol">Mostrar campos</span> e desmarque o campo para remover sua coluna.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_remove.png" alt="Uma coluna é selecionada e o menu suspenso é destacado.A opção Remover está destacada."></p></td></tr><tr><td><p><b>Classificar dados</b></p></td><td><p>Passe o mouse próximo ao topo de uma coluna para exibir o botão Classificar.Clique no botão Classificar para alterar a classificação.</p><p>Como opção, clique no menu suspenso e selecione <span class="uicontrol">Classificar em ordem crescente</span> ou <span class="uicontrol">Classificar em ordem decrescente</span>.</p><p class="note"><b>Observação</b>: os resultados de classificação personalizados não são incluídos nos dados baixados.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_sort.png" alt="É mostrada uma tabela com dados do autor.Na parte superior da coluna Aniversário do autor, o ícone de classificação é destacado."></p></td></tr><tr><td><p><b>Editar o número máximo de linhas exibidas</b></p></td><td><p>Por padrão, a janela Exibir exibe até as 10.000 primeiras linhas de dados no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e até as primeiras 200 linhas de dados no Tableau Cloud e no Tableau Server.</p><p>Você pode aumentar ou diminuir o número máximo de linhas exibidas na janela Exibir dados.Essa configuração não afeta o número de linhas exportadas quando você clica no botão <span class="uicontrol">Download</span>.</p><p>Clique no campo número de linhas para editá-lo.Clique no botão de seta ou pressione Enter no teclado para aplicar a alteração.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_numrows.png" alt="O campo para edição do número máximo de linhas mostra um valor de 12.000."></p></td></tr><tr><td><p><b>Mostrar aliases</b></p></td><td><p>Clique no botão <span class="uicontrol">Configurações</span> para mostrar ou ocultar aliases para todos os nomes de campo.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/viewdata_aliases.png" alt="Um cursor passa sobre um ícone de engrenagem de configurações.Mostrar aliases está marcado."></p></td></tr></tbody></table>

## Baixar dados da janela Exibir dados

Para exportar todos os dados da guia selecionada, clique no botão Download no canto superior direito da janela.

Os dados são exportados para um arquivo CSV usando a configuração atual como a janela Exibir dados e não estão limitados ao número de linhas atualmente exibidas na janela Exibir dados.

Valores nulos são baixados como cadeias de caracteres vazias.Os resultados de classificação personalizados não são incluídos nos dados baixados.

![É exibido o campo Exibir dados da livraria.O botão Download é destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_download_all.png)

> [!TIP]
> 
> **Dica**: se você for um autor de uma pasta de trabalho e quiser garantir que o público não possa copiar ou baixar os dados subjacentes, considere [desativar os botões de comando nas dicas de ferramentas](https://help.tableau.com/current/pro/desktop/pt-br/view_parts.htm#disable-tooltip-commands) ou negar [permissões](https://help.tableau.com/current/server/pt-br/permissions.htm#capabilities) de pasta de trabalho para baixar os dados de resumo ou completos.

### Definir as configurações de download

Se você precisar definir as configurações para baixar dados, clique no ícone de engrenagem ao lado do botão de download.No menu suspenso, você pode escolher se deseja ou não mostrar aliases, qual deve ser o separador de lista e qual codificação usar.

![o menu de configurações de download com seções para aliases, separadores de listas e codificação](/tableau/current/pt-br/public/desktop/pt-br/Img/viewdata_download_settings.png)

**Aliases**

A verificação de Mostrar aliases baixará os valores da visualização em vez dos dados subjacentes.Desmarcar essa opção manterá os valores nos dados originais, e os resultados podem ser diferentes do que é visto na visualização.

Para obter mais informações, consulte [Criar aliases para renomear membros na exibição](https://help.tableau.com/current/public/desktop/pt-br/datafields_fieldproperties_aliases_ex1editing.htm).

**Separador de lista para download**

O separador de lista, também conhecido como delimitador, separa valores pertencentes a campos diferentes.Se os dados contiverem o caractere separador de lista, essa cadeia de caracteres será colocada entre aspas.Por exemplo,

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

As opções de separadores de listas para o download incluem vírgula (`,`), ponto e vírgula (`;`), espaço (), tabulação (`⇥`) e barra vertical ou pipe (`|`).

O separador de lista padrão depende das configurações regionais e do computador.Embora as vírgulas sejam as mais comuns, alguns sistemas operacionais usam a tabulação como separador de lista padrão.Em alemão, por exemplo, as vírgulas são usadas como separador decimal, então o download usa o ponto e vírgula como separador de lista.

Para obter informações sobre configurações de idioma e localidade, consulte os recursos abaixo:

- Tableau Desktop: [Idioma e localidade](https://help.tableau.com/current/pro/desktop/pt-br/workbook_language.htm#set-a-locale)
- Tableau Cloud: [Alterar idioma e localidade](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm#change-language-and-locale)
- Tableau Server: [Idioma e localidade](https://help.tableau.com/current/server/pt-br/lang_intro.htm)

**Codificação**

A codificação unicode define como os caracteres são gravados no arquivo.O Tableau exporta para UTF-8 e UTF-16LE (little endian).

### Copiar dados da janela Exibir dados

Copie partes dos dados na janela Exibir dados para uso em uma planilha ou em outra pasta de trabalho do Tableau (realmente, em qualquer lugar que você possa colar texto).Valores nulos são copiados como cadeias de caracteres vazias.

- Selecione as células de interesse e pressione Ctrl+C (Windows) ou Command+C (Mac) e cole os dados em uma planilha, outra pasta de trabalho do Tableau ou outro destino de sua escolha.

**Observação**: se você quiser baixar todos os valores nos dados subjacentes, clique no botão Download.Selecionar e copiar uma coluna copia apenas os valores que estão atualmente carregados na janela Exibir dados e podem não incluir todos os valores nos dados subjacentes.

## Por que não consigo ver o ícone Exibir dados? 

Se não conseguir encontrar o ícone Exibir dados de uma marca, verifique se as dicas de ferramentas e os botões de comando do menu de dica de ferramenta estão ativados.Especificamente, as opções Mostrar dicas de ferramentas e Incluir botões de comando devem ser selecionadas para dicas de ferramentas na visualização para que o botão Exibir dados esteja disponível em uma dica de ferramenta.Como alternativa, clique com o botão direito do mouse em uma marca e selecione Exibir dados no menu.Esse método funciona quando as dicas de ferramentas ou botões de comando não estiverem habilitados.

Há vários motivos pelos quais o ícone Exibir dados de uma marca pode não ser exibido em uma visualização publicada:

- As dicas de ferramentas não estão habilitadas.
- Os botões de comando da dica de ferramenta foram desativados.
- Você pode não ter as permissões necessárias para visualizar os dados.