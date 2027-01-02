---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6dc80fdd182c4ef1519a07a38fb4e5b1d828d12e744b852aaae44f85bc08ab0f
title: Trabalhar com métricas e painéis do Tableau Pulse
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/pt-br/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6f3b6d584ac80fe201fcbfd0800b7a35afff0c61e53e230a6b7a601f7b4c733
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com métricas e painéis do Tableau Pulse

Traga métricas do Tableau Pulse para painéis com o objeto de painel do Pulse e crie métricas recomendadas com base nos dados usados em um painel.

## Adicionar métricas a um painel

Para mostrar métricas junto com outros conteúdos em um painel, adicione o objeto Métricas do Pulse. As métricas disponíveis para adicionar a um painel são aquelas que se conectam às mesmas fontes de dados publicadas usadas pela pasta de trabalho. Para obter mais informações sobre objetos do painel, consulte [Adicionar objetos de painel e definir as opções](https://help.tableau.com/current/pro/desktop/pt-br/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. Em um painel, na seção Objetos, arraste o objeto Métrica de pulso ao painel.
2. Selecione uma definição de métrica para ver a lista de métricas com base nessa definição. Se não houver definições de métricas exibidas, crie uma no Tableau Pulse.
3. Selecione uma métrica.
4. Para a exibição métrica, escolha se deseja exibir o cartão completo ou um cartão compacto.
5. Para estilizar a métrica como os cartões na página inicial do Tableau Pulse, ative Usar o estilo Tableau Pulse. O estilo Tableau Pulse adiciona cantos arredondados e uma borda elevada. Sem essa opção de estilo, as métricas em um painel se assemelham a outros objetos de painel sem bordas.
6. Para que a métrica seja filtrada quando os usuários selecionarem os filtros do painel, ative Responder à seleção de filtros. Para entender quais filtros se aplicam a métricas Pulse, consulte [Como os filtros do painel afetam as métricas Pulse](#filters).
7. Para vincular o cartão métrico à página de exploração de Informações do Tableau Pulse, ative Link para o Tableau Pulse. Este link abre em uma nova guia.
8. Selecione Adicionar ao painel.

Depois de adicionar um objeto Métrica de pulso, você pode alterar a métrica ou ajustar as configurações selecionando Configurar no menu de contexto do objeto.

![Menu de contexto do objeto do painel](/tableau/current/pt-br/online/pt-br/Img/pulse_dashboard_object_configure.png)

### Como os filtros do painel afetam as métricas Pulse

Para que uma métrica Pulse responda a um filtro de painel, o filtro deve atender a certas condições.

- O filtro vem da mesma fonte de dados à qual a definição de métrica se conecta.
- O filtro é um filtro de métrica ajustável na definição da métrica.
- O filtro é uma dimensão. Os filtros de tempo e de medida de um painel não filtram métricas Pulse.
- O filtro é aplicado por meio de um filtro exposto (consulte [Exibir filtros interativos na exibição](https://help.tableau.com/current/pro/desktop/pt-br/filtering.htm#ShowFilter)) ou por meio da seleção da opção de “manter apenas” ou “excluir” em uma marca ou cabeçalho (consulte [Selecionar para manter ou excluir pontos de dados na exibição](https://help.tableau.com/current/pro/desktop/pt-br/filtering.htm#SelectData)). As ações de filtro que enviam informações entre planilhas (consulte [Ações de filtro](https://help.tableau.com/current/pro/desktop/pt-br/actions_filter.htm)) não filtram métricas Pulse.

Se houver vários filtros para a mesma dimensão em um painel, as métricas Pulse responderão à combinação de filtros com base nessas regras.

- Se o conjunto de filtros incluir valores ou excluir valores, o conjunto combinado de valores selecionados se aplicará à métrica. Portanto, se o filtro 1 incluir os valores A e B e o filtro 2 incluir os valores B e C, os filtros A, B e C se aplicarão à métrica.
- Se o filtro 1 incluir um conjunto de valores e o filtro 2 excluir esse mesmo conjunto de valores, os filtros serão cancelados e nenhum filtro será aplicado à métrica.
- Se o filtro 1 incluir valores e o filtro 2 excluir valores e os valores não forem os mesmos, os valores que não se anularem serão aplicados à métrica. Portanto, se o filtro 1 incluir A, B e C e o filtro 2 excluir A e B, o único valor incluído será C.
- Se todos os valores do filtro 1 forem selecionados, sejam para inclusão ou exclusão, isso será tratado da mesma forma que quando não há nenhum filtro. Portanto, apenas o filtro 2, no qual as seleções foram feitas, se aplica à métrica.

## Veja as métricas recomendadas para um painel

Para obter vantagem ao criar uma definição de métrica, você pode criar uma na lista de métricas recomendadas mostradas para painéis.

1. Ao visualizar o painel a partir do qual você deseja criar uma definição de métrica, selecione o botão Guia de dados na barra de ferramentas.
2. No painel, marque a visualização com os dados que você deseja utilizar.
    
    O guia de dados mostra as métricas recomendadas para esta visualização. Dependendo de quão bem os dados na visualização atendem aos requisitos de uma métrica, talvez você não veja as métricas recomendadas. Se o guia de dados não puder recomendar uma métrica completa, ele poderá mostrar medidas ou dimensões recomendadas ou a fonte de dados primária usada para você se conectar.  
      
    ![O painel Guia de dados mostrando as métricas recomendadas](/tableau/current/pt-br/online/pt-br/Img/pulse_data_guide_bootstrapping.png)
3. Selecione uma recomendação para configurá-lo no Tableau Pulse.
4. A recomendação é pré-preenchida no Editor de definição do editor do Tableau Pulse. Para terminar de configurar sua definição, consulte [Configurar a definição principal](https://help.tableau.com/current/online/pt-br/pulse_create_metrics.htm#create).