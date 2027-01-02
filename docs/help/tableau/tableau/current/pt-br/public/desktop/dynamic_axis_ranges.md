---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6295810a3ed39ff46a4e48f09b72899dd0e8b02f66b6bd01f0a8c87f9d5f2bbf
title: Usar Intervalos de eixos dinâmicos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c889e0650226c4c03f21b4feacfd0980f2a5bfec5f3121cda35b3f6bb4d2e001
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Usar Intervalos de eixos dinâmicos

É fundamental que seus usuários entendam o intervalo representado em uma visualização para que possam analisar os dados corretamente. Especialmente ao analisar diversas visualizações em um painel ou em diversas planilhas ao mesmo tempo, pode ser fácil para os usuários interpretar mal os dados quando o intervalo dos eixos é diferente entre as visualizações. Por exemplo, quando dois gráficos de barras aparecem um ao lado do outro, as barras em ambos os gráficos podem parecer ter tamanhos equivalentes. No entanto, os eixos podem ter intervalos muito diferentes, tornando os gráficos enganosos.

Para ajudar os usuários a entender o intervalo do eixo, em 2023.3 e posterior, os autores podem usar Intervalos de eixos dinâmicos para definir os valores mínimo e máximo de um intervalo de eixo usando parâmetros numéricos ou parâmetros de data. Então, à medida que os usuários navegam pelas visualizações, os eixos são atualizados de forma síncrona. Isso torna mais fácil para seus usuários analisar dados em visualizações com facilidade e precisão. E ao limitar o intervalo dos dados, você pode visualizar um subconjunto de dados sem filtrar os dados subjacentes ou impactar a média móvel dos seus dados.

Os Intervalos de Eixos Dinâmicos também podem ser usados para estender ou encurtar o intervalo de um eixo sem filtrar os dados subjacentes. Isso é ideal para mostrar o progresso em relação a uma meta ou uma média móvel.

## Tipos de campos compatíveis

Os Intervalos de eixos dinâmicos aceitam qualquer parâmetro que seja compatível com o eixo contínuo selecionado, por exemplo:

- Parâmetros numéricos
- Parâmetros temporais (data ou data e hora)

## Configurar um intervalo de eixos dinâmico com base na seleção

A partir do Tableau 25.3, você pode atualizar automaticamente o intervalo de eixos com base na seleção de área, eliminando a necessidade de fluxos de trabalho separados de parâmetros e ações de parâmetros.

1. Em uma planilha, clique com o botão direito do mouse no eixo e escolha Editar eixo…
2. Para o intervalo, escolha Personalizado.
3. Expanda os menus suspensos, escolha Atualizar na interação para os pontos de intervalo inicial e final.
4. Feche a caixa de diálogo.
5. Retorne à visualização e selecione uma área na visualização para definir o valor correspondente para o ponto de intervalo escolhido.  
      
    ![Caixa de diálogo Editar eixo com opção para definir intervalo personalizado como início e fim com base na interação.](/tableau/current/pt-br/public/desktop/pt-br/Img/dynamic_axis_selection.png)

## Configurar um intervalo de eixos dinâmico com um parâmetro existente

Você também pode configurar seu intervalo de eixos dinâmico vinculando-o a um parâmetro existente.

1. Em uma planilha, [crie um parâmetro](https://help.tableau.com/current/pro/desktop/pt-br/parameters_create.htm) para o eixo.
2. Clique com o botão direito do mouse no eixo e selecione Editar eixo.
3. Para o intervalo, escolha Personalizado. Em seguida, selecione o parâmetro que você criou para a extensão do eixo inicial ou final.
4. Feche a caixa de diálogo.
5. Se você estiver usando várias planilhas em um painel, repita essas etapas para os eixos nas diferentes planilhas.

![Uma animação que mostra um parâmetro usado para criar um intervalo de eixos dinâmico e, em seguida, a animação mostra como a filtragem é afetada pelos intervalos dinâmicos.](/tableau/current/pt-br/public/desktop/pt-br/Img/dynamic_axis_ranges.gif)

## Entender as limitações e os casos extremos

Os intervalos de eixos dinâmicos não são atualizados dentro [Histórias](https://help.tableau.com/current/pro/desktop/pt-br/stories.htm). Se o parâmetro usado para o eixo for excluído, o valor do parâmetro mais recente permanecerá como a extensão do eixo. Na próxima vez que você editar o eixo, uma mensagem de erro solicitará que você escolha um novo parâmetro a ser usado.