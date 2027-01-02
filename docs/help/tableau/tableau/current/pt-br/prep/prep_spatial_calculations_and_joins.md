---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a44cc25dd9afd12e6babc8298f5fc9d2f80844b5bca982ae09bdc6c7e2c3fde
title: Criar cálculos espaciais e uniões de colunas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98c00ee38e52eace5abb9b1d0b47abe1284638c870f0bdb383d264857bec601e
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Pular para o conteúdo principal](#main-content)

# Criar cálculos espaciais e uniões de colunas

_Compatível com o Tableau Prep Builder versão 2026.1 e posterior e na Web._

Atualmente, você pode se conectar a arquivos espaciais e fontes de dados espaciais no Tableau Prep Builder e no Tableau Prep na Web.A partir da versão 2026.1, você também pode limpar e transformar seus dados espaciais usando funções espaciais para campos calculados.Você também pode criar uniões de colunas espaciais na etapa de União de colunas.Isso permite a realização de tarefas espaciais complexas no Tableau Prep, tornando a análise de dados espaciais no Tableau mais acessível e eficiente.Para obter informações sobre os formatos de arquivos e bancos de dados espaciais aos quais você pode se conectar, consulte “Conectar-se a arquivos e bancos de dados espaciais” em [Conectar-se a dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

O Tableau Prep aceita muitas das mesmas funções de cálculo espacial que o Tableau Desktop.Por exemplo, você pode usar a função MAKEPOINT para converter dados de campo de latitude e longitude em valores de ponto do Tableau em arquivos de texto.Use a função VALIDATE para confirmar a correção topológica dos valores de campo de ponto, polígono ou linha.Você pode até solicitar ao Tableau Agent para criar esses cálculos para você.

A união de colunas de dados espaciais no Tableau pode consumir recursos valiosos e afetar seu desempenho geral.Ao realizar uniões espaciais no Tableau Prep, você pode carregar antecipadamente esse processo e simplificar sua criação de visualização com dados espaciais limpos antes de começar sua análise espacial.

## Limitações

Embora o Tableau Prep aceite muitos dos mesmos recursos e funções espaciais que o Tableau Desktop, há algumas limitações.

- O Tableau Agent pode criar cálculos espaciais, mas ainda não pode criar uniões espaciais.
- Não é possível fazer upload dos arquivos .mif e .shp para a criação na Web.
- O Tableau Prep não pode traduzir valores espaciais do Tableau para WKT (formato de texto conhecido), GeoJSON ou qualquer outro formato de tipo de dados espaciais.
- O processamento espacial avançado, como a remoção de orifícios de polígonos ou a conversão de polígonos em polilinhas, não é compatível com esse recurso.
- As uniões espaciais no Tableau Prep só aceitam a união de colunas em tipos de campos espaciais.Para unir colunas de dados espaciais com dados não espaciais, como campos de longitude e latitude em um arquivo de texto, crie um campo calculado usando as funções espaciais para esses dados primeiro.Por exemplo, use a função espacial MAKEPOINT para converter dados de campo de latitude e longitude em um campo de ponto.
- Os fluxos que incluem dados espaciais só podem ser gerados para arquivos .hyper ou como uma fonte de dados publicada.Outros tipos de saída não são compatíveis no momento.
- É possível realizar uniões espaciais em campos calculados usando a função espacial UNION (Tableau Prep versão 2026.3 e posterior), mas, no momento, não há suporte para uniões espaciais diretas na etapa de União de linhas.

## Criar cálculos espaciais

É possível usar uma função Espacial para converter campos de longitude e latitude, ou outros campos que representam um local (como um CEP ou nome de país) em tipos de campos espaciais.O Tableau Prep oferece suporte às funções espaciais a seguir.Para obter mais informações sobre essas funções e a sintaxe, consulte [Funções espaciais](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_spatial.htm) no Tableau Desktop e na ajuda da Criação na Web.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Função</b></td><td><b>Sintaxe</b></td><td><b>Quando usar esta</b></td></tr><tr><td>ÁREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Cálculo do valor da área</p><p>Exemplo: determine a área total de uma parcela imobiliária para calcular o preço por metro quadrado.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Análise da área de comércio</p><p>Exemplo: crie uma “área de influência” de 15 km ao redor de um novo local de loja para identificar quais clientes moram a uma distância de carro.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Exclusão de zonas</p><p>Exemplo: use um polígono de território de vendas e “corte” uma área florestal protegida ou a zona de um concorrente para encontrar a verdadeira área tributável.</p></td></tr><tr><td>DISTÂNCIA</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Otimização da entrega</p><p>Exemplo: calcule a distância entre um armazém e um centro de distribuição para sinalizar quaisquer remessas que excedam uma taxa de envio “local”.</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Localização de espaço compartilhado</p><p>Exemplo: identifique a área específica de sobreposição onde dois habitats diferentes da vida selvagem se encontram para estudar a interação entre as espécies.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtragem de dados</p><p>Exemplo: retorna True ou False.Use isso como um filtro para manter apenas as localizações das lojas que se enquadram em distritos escolares específicos de “Alto crescimento”.</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Planejamento de infraestrutura</p><p>Exemplo: Meça a quilometragem total de uma rota de cabo de fibra óptica para estimar o custo dos materiais para uma expansão da rede.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Roteamento logístico</p><p>Exemplo: crie a distância reduzida entre um aeroporto de origem e um destino para visualizar rotas de voo globais.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Geocodificação de dados brutos</p><p>Exemplo: transforme uma planilha de coordenadas de latitude e longitude em pontos geográficos reais que Tableau pode mapear.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Destaque de limites</p><p>Exemplo: extraia a borda de uma forma complexa de cidade para criar uma linha de “perímetro” limpa para uma sobreposição de mapa.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Dados de auditoria</p><p>Exemplo: identifique se uma coluna espacial contém Pontos, Linhas ou Polígonos para garantir que seu conjunto de dados seja consistente antes de uni-la a outros dados.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Detecção de alterações</p><p>Exemplo: compare um mapa de uma zona de inundação de 2020 e 2024 para encontrar apenas as áreas que foram inundadas em um ano, mas não ambas.</p></td></tr><tr><td>PARSE_WKT (versão 2026.3 e posterior)</td><td>PARSE_WKT(wkt_string)</td><td><p>Conversão de uma representação de cadeia de caracteres de texto conhecido (WKT) em um objeto de geometria espacial válido.</p><p>Exemplo: converta coordenadas de limite de registros diários de GPS de veículos em um arquivo .csv em um objeto espacial.</p></td></tr><tr><td>UNION (versão 2026.3 e posterior)</td><td><p>UNION(geometry1, geometry2)</p><p>OU</p><p>UNION(UNION(geometry1, geometry2),geometry3)</p></td><td><p>Combinação de duas geometrias espaciais em um único objeto de geometria espacial mesclada.Para combinar três ou mais geometrias espaciais, aninhe a função.</p><p>Exemplo: mescle campos de polígono de território separados em uma geometria contínua para obter um limite externo unificado, eliminando limites internos duplicados para poder executar uniões espaciais downstream ou calcular a área de cobertura total.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Limpeza de dados</p><p>Exemplo: verifique se pontos, cadeias de linhas e polígonos (como CEP, cidade, estado etc.) são válidos ou estão corrompidos.Use isso para filtrar formas corrompidas que podem travar seu fluxo.Este cálculo pode levar algum tempo para ser executado.</p></td></tr></tbody></table>

### Criar um campo calculado para dados espaciais

1. Conecte-se a uma fonte de dados que inclua dados espaciais.
2. Na barra de ferramentas do painel Perfil, clique em Criar campo calculado, ou em um cartão de perfil ou uma grade de dados, clique no menu Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) e selecione Criar campo calculado > Cálculo personalizado.
3. No editor de cálculo, digite um nome para o cálculo e, no menu suspenso do campo Referência, selecione Espacial.
    
    ![A caixa de diálogo do editor de cálculo mostra opções de cálculo espacial.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_calc_editor_264.png)
4. Selecione a função espacial que deseja calcular e insira a expressão.

Por exemplo, se você tiver um arquivo que inclua valores de latitude e longitude e quiser calcular o número de pessoas que moram a menos de 8 km de uma loja, poderá criar um campo calculado usando a função BUFFER e a sintaxe mostrada abaixo.

![O editor de cálculo do Tableau Prep mostra o exemplo da sintaxe e função espacial BUFFER.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_calc_editor_example_264.png)

## Criar uniões espaciais

Execute as uniões de colunas em dados espaciais na etapa União de colunas como qualquer outro tipo de união de colunas.Quando as fontes de dados incluem dados espaciais, nos quais os campos recebem um tipo de dados geoespaciais ![Um ícone de globo representa um tipo de dados geológicos ou geográficos.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_geo_data_type_icon.png), é possível ver um novo operador na cláusula de união de colunas de Interseções.Para uniões espaciais, o Tableau Prep aceita a mesma funcionalidade de união de colunas que existe hoje, bem como algumas funcionalidades adicionais.Para obter mais informações sobre a união de colunas de dados no Tableau Prep, consulte [Unir colunas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#join-your-data).

Quando o Tableau Prep identifica campos geoespaciais em nossos conjuntos de dados, ele aplica por padrão um tipo de união de colunas de interseções aos campos correspondentes.Quaisquer correspondências de campo geoespacial adicionais são mostradas na seção Recomendações da cláusula de união que você pode adicionar clicando nelas.

Para uniões espaciais, você pode focalizar o operador Interseções para ver uma dica de ferramenta visual sobre a união de colunas.Para verificar seus resultados no Tableau Desktop, clique no botão Visualizar no Tableau Desktop que aparece na seção Resumo dos resultados da união de colunas.

![O painel Configurações de união de colunas do Tableau Prep mostra cláusulas de união e resultados, dicas de ferramentas visuais e o botão Visualizar no Tableau Desktop.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_join_clause.png)

Você só pode unir colunas em tipos de campos espaciais.Se você precisar unir colunas de dados não espaciais com dados espaciais, poderá criar um campo calculado para os dados não espaciais (como campos de longitude ou latitude) usando uma das funções espaciais e, em seguida, criar a união de colunas.

As uniões espaciais compatíveis incluem:

- Ponto para ponto
- Ponto para linha
- Ponto para polígono
- Linha para linha
- Linha para polígono
- Polígono para polígono

### De que tipo de união de colunas preciso?

O tipo de união de colunas selecionado dependerá do objetivo da sua visualização.

- **União interna**: selecione esse tipo de união de colunas para filtrar os dois conjuntos de dados e visualizar apenas as geometrias que os conjuntos de dados têm em comum.
- **União esquerda ou direita**: selecione este tipo de união de colunas para filtrar os dados de uma fonte de dados e visualizar todas as geometrias da outra fonte de dados, além dos pontos em comum.
- **União externa**: selecione este tipo de união de colunas para visualizar todas as geometrias de ambas as fontes de dados.

As uniões espaciais aceitam todos os tipos de união de colunas no Tableau Prep.Para obter mais informações sobre tipos de uniões de colunas, consulte [Unir colunas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm).

### Unir dados espaciais

Para criar uma união espacial, faça o seguinte:

1. Adicione pelo menos duas tabelas ao painel Fluxo que incluam dados espaciais; em seguida, selecione e arraste a tabela relacionada para a outra tabela até que a opção União de colunas seja exibida.Isso cria uma nova etapa de União de colunas no fluxo.
    
    ![A tela de fluxo do Tableau Prep mostra como arrastar e soltar para unir colunas de fontes de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_join_drag_drop.png)
2. Na guia Configurações da etapa de União de colunas, revise as Cláusulas de união aplicadas.Por padrão, o Tableau Prep cria uma cláusula de união usando o operador Interseções para campos geoespaciais correspondentes.Para editar a cláusula de união, clique nos campos ou no operador.Focalize o operador Interseções para ver uma dica de ferramenta visual sobre a união de colunas.
    
    ![Opções suspensas de Cláusulas de união aplicadas do Tableau Prep para editar uma cláusula de união.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_join_clause_dropdown.png)
3. Na seção Tipos de união de colunas, clique no diagrama de Venn para alterar o tipo de união de colunas.
4. Na seção Resumo de resultados da união de colunas, veja o número de campos incluídos e excluídos como resultado do tipo e das condições de união de colunas.No painel Cláusulas de união, é possível ver os valores em cada campo na cláusula de união.Os valores que não atendem aos critérios da cláusula de união de colunas são exibidos em texto de cor vermelha.Você também pode clicar em Visualizar no Desktop para testar seus resultados no Tableau.
    
    ![Resultados do resumo da união espacial do Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial_summary_join_results.png)
5. Na seção Recomendações da cláusula de união, você pode exibir e adicionar quaisquer correspondências de cláusula de união recomendadas à lista Cláusulas de união aplicadas.