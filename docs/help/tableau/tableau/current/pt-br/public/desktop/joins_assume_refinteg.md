---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d271bf26684286d0755a3cabe0d745052c7ace347d01c34afc6504783876615a
title: Assumir a integridade referencial para uniões de colunas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45d26f896c454960eaecd836eb798d47cc1f8a608c8e2144d5082c9aff8eb59f
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Assumir a integridade referencial para uniões de colunas

Em alguns casos, você pode melhorar o desempenho da consulta selecionando a opção para Presumir integridade referencial do menu Dados. Quando você usar esta opção, o Tableau incluirá a tabela unida na consulta apenas se ela for especificamente referenciada pelos campos na exibição.

![Menu de dados com a opção presumir integridade referencial destacada.](/tableau/current/pt-br/public/desktop/pt-br/Img/joins_assumerefinteg.png)

O uso dessa definição é apropriado quando você sabe que seus dados contêm integridade referencial (definição abaixo), mas seu banco de dados não impõe ou não pode impor integridade referencial. Você tem a opção de configurar a integridade referencial no seu banco de dados, que é melhor do que usar esta definição, já que aprimora o desempelho tanto do banco de dados, quanto do Tableau. A opção Pressupor integridade referencial no Tableau pode, somente, afetar o desempenho do Tableau. Se seus dados não contêm integridade referencial e você ativar esta configuração, os resultados da consulta podem não ser exatos.

Para entender o que é integridade referencial, imagine a conexão com dados de vendas que tenham duas tabelas: Vendas e Catálogo de produtos. Essas duas tabelas são mostradas abaixo:

<table><colgroup></colgroup><tbody><tr><td><p><b>Vendas</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID do produto (chave externa)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Valor da venda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Data da transação</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table></td><td><p><b>Catálogo de produtos</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID do produto (chave primária)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nome do produto</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tablet de 10 polegadas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Smart Phone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lâmpada de mesa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Cartão de memória</td></tr></tbody></table></td></tr></tbody></table>

Como todos os produtos vendidos devem ter uma listagem no Catálogo de produtos, todas as linhas na tabela Vendas têm uma linha correspondente na tabela Catálogo de produtos. Quando essas duas tabelas são unidas em ID do produto, você acaba com uma tabela semelhante a esta:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID do produto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome do produto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID do produto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Valor da venda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Data da transação</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tablet de 10 polegadas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tablet de 10 polegadas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smart Phone</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Lâmpada de mesa</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table>

Agora digamos que você crie uma exibição para observar o Valor da venda por região. Por padrão, arrastar o campo Valor da venda para a exibição pode criar uma consulta como esta:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

Ao selecionar a opção Pressupor integridade referencial, você informa ao Tableau que as tabelas unidas têm integridade referencial. Em outras palavras, você está confirmando que a tabela Vendas sempre terá uma linha correspondente na tabela Catálogo de produtos. Como isso é verdadeiro, o Tableau não precisa de nenhuma informação da tabela Catálogo de produtos para retornar esses resultados. Quando você arrasta o campo Valor das vendas até a exibição, o Tableau pode simplificar a consulta para:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

Esta consulta simplificada normalmente pode retornar resultados mais rápidos porque remove a operação de união. Essa opção afeta apenas as uniões de colunas internas e não as fontes de dados de tabela única.