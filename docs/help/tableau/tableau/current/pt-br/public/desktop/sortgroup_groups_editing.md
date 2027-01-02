---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ad0972708a2f88993f7ed826532c567e76ec5f7f3f8033a132ec9670e96ef04
title: Colorir uma exibição usando grupos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6253494db9b77c09a01af73bad7c6deb8b47727225783f0ec9caa6260e0e1c1
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Colorir uma exibição usando grupos

Além de corrigir erros de dados e combinar dimensões, você pode identificar visualmente grupos de marcas relacionadas selecionando as marcas diretamente. Esta técnica é especialmente útil quando você trabalha com um gráfico de dispersão ou uma exibição que não tem cabeçalhos que você possa selecionar ao definir o grupo.

1. Mantenha a tecla CTRL ou Shift pressionada no teclado para selecionar uma ou mais marcas na exibição. No Mac, use a tecla Shift .
2. Para criar um grupo, execute um dos seguintes procedimentos:
    
    - No Tableau Desktop, clique no ícone Grupo ![Um ícone de clipe de papel e um ícone de menu de contexto.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc1.png) na barra de ferramentas ou clique com o botão direito do mouse e selecione Grupo.
    - Para o Tableau Server ou Tableau Cloud, clique no ícone Grupo na dica de ferramentas.
    
    ![Um gráfico de dispersão com dois grupos de pontos de dados, um no canto inferior esquerdo e outro no canto superior direito, com um ícone de anexo destacado.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc14.png)

As marcas selecionadas são agrupadas e todos os outros membros são combinados em uma categoria "Outros". O novo campo de grupo é automaticamente adicionado a Cor. Para obter mais informações sobre o agrupamento de campos usando Outros, consulte [Incluir um grupo Outros](https://help.tableau.com/current/public/desktop/pt-br/sortgroup_groups_creating.htm#Include).

![Um gráfico de dispersão que exibe a relação entre lucro e vendas, segmentada por subcategoria.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc15.png)

**Observação**: Se já houve campos em Cor, eles foram movidos para Detalhe e substituídos pelo campo de grupo.

Quando você cria grupos selecionando marcas, é possível que as marcas representem várias dimensões. Por exemplo, você pode ter um gráfico de dispersão que mostra Vendas x Lucro por Região e Subcategoria. Nesse caso, uma seleção de marcas representará membros das dimensões Região e Subcategoria. Quando a seleção representa várias dimensões, o menu Grupo permite que você opte por agrupar em Todas as dimensões ou em uma dimensão em particular.

![Um gráfico de dispersão com uma dica de ferramenta mostrando opções de anexo.](/tableau/current/pt-br/public/desktop/pt-br/Img/ad-hoc16.png)

No exemplo acima, as cinco marcas selecionadas representam as combinações de região e subcategoria a seguir.

- Oeste, copiadoras
- Oeste, pastas
- Oeste, acessórios
- Leste, copiadoras
- Central, copiadoras
- Sul, Arte
- Sul, Envelopes
- Sul, Rótulos
- Oeste, Envelopes
- Oeste, Rótulos

As exibições abaixo mostram os resultados do agrupamento dessas medidas em Todas as dimensões, Subcategoria e Região.

<table class="table--plain"><tbody><tr><th>Todas as dimensões</th><th>Subcategoria</th><th>Região</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/ad-hoc17.png" alt="Um gráfico de dispersão que exibe a relação entre lucro e vendas, segmentada por subcategoria."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/ad-hoc18.png" alt="Um gráfico de dispersão com dois grupos de pontos de dados."></td><td><img src="https://help.tableau.com/current/public/desktop/pt-br/Img/ad-hoc19.png" alt="Um gráfico de dispersão representa visualmente a correlação entre lucro e vendas, com distinções regionais codificadas por cores."></td></tr><tr><td style="vertical-align: top;">As cinco marcas são combinadas, e o restante das marcas é adicionado a "Outros".</td><td style="vertical-align: top;">Todas as marcas associadas a qualquer uma das três subcategorias são combinadas, e tudo o mais é adicionado a "Outros".</td><td style="vertical-align: top;">Todas as marcas associadas às quatro regiões são combinadas, e tudo o mais é adicionado a "Outros".</td></tr></tbody></table>