---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cf7ea502999ee0f2d8b56fd286c95afede0d441282bfff4000674b565aaec60
title: Definição de valores exclusivos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f97ed6017226898ade7d74499152d6121409612b8316363c3c367241cc78c81d
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Definição de valores exclusivos

**Observação**: o seguinte se aplica apenas a certas fontes de (cubo) dados multidimensionais.

Às vezes, quando você estiver criando exibições no Tableau, um campo terá vários membros com o mesmo nome. Por exemplo, talvez você tenha uma exibição que mostre o lucro médio por mês ao longo de vários anos. O mês de fevereiro aparecerá várias vezes (uma vez para cada ano).

![O mês de fevereiro aparece duas vezes em um gráfico de linhas, uma vez para cada ano.](/tableau/current/pt-br/pro/desktop/pt-br/Img/wwd_uniquevalues1.png)

Enquanto o nome, Fevereiro, é repetido, cada instância de Fevereiro pode ser considerada similar ou exclusiva. Se você considerar as instâncias similares, elas serão exibidas na mesma coluna caso você decida mover o campo Year (Ano) para Cor. Entretanto, se você as considerar exclusivas, elas serão tratadas como dois valores diferentes.

![Dois gráficos de linhas, um com linhas sobrepostas e valores de meses não exclusivos, outro com linhas separadas e valores de meses exclusivos.](/tableau/current/pt-br/pro/desktop/pt-br/Img/unique_values3.png)

Geralmente não há problema em considerar similares nomes repetidos dentro de campos de data e hora (como no exemplo anterior), mas se houver nomes repetidos no campo Nome do cliente, você não vai querer considerar os dois clientes como a mesma pessoa.

Para definir como o Tableau determinará se valores repetidos serão exclusivos, clique com o botão direito do mouse (no Mac, clique pressionando a tecla control) na dimensão no painel Dados e selecione um dos seguintes Valores exclusivos no menu de contexto:

- Por chave: cada membro é considerado exclusivo com base na chave atribuída pelo administrador do sistema quando o banco de dados é configurado. Membros com o mesmo nome, mas diferentes chaves, são tratados como valores exclusivos.
- Por nome: cada membro é considerado exclusivo com base no nome do membro. Membros com o mesmo nome (independentemente de suas chaves) são tratados como se fossem o mesmo.

Por padrão, valores exclusivos de data e hora são determinados por nome, e todos os outros valores são determinados por chave.