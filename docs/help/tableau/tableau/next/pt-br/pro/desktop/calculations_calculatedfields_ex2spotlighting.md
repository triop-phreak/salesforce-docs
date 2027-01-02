---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcd3ea91f8bc01da598d30d2705e560e890d64d4109f57b169fa3885bd2d6abd
title: Exemplo - Foco usando cálculos
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebe27cca75c4e9812d7b972cc6c8309bc3afd48df1d8ade6bf9eacd493efd985
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Exemplo - Foco usando cálculos

Foco é uma técnica para mostrar limites discretos baseados nos valores de uma medida. Por exemplo, talvez você queira adotar códigos de cores nas vendas para que as vendas acima de 10.000 apareçam em verde e as abaixo de 10.000 apareçam em vermelho. Um cálculo de foco é apenas um caso especial de um cálculo que resulta em uma medida discreta. Uma medida discreta é um cálculo que é uma variável dependente (e, portanto, uma medida), mas que gera um resultado discreto (em oposição a um resultado contínuo). Assim, o nome é uma medida discreta. Vejamos um exemplo:

![Caixa de diálogo Cálculo mostrando uma fórmula que usa a função IIF para verificar se uma condição é atendida e retorna um valor se for verdadeiro, outro valor se for falso e um terceiro valor opcional ou NULL se for desconhecido.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calc_spotlight1.png)

A fórmula neste exemplo define uma medida discreta nomeada Destaque das vendas. Medidas discretas sempre aparecem com um ícone azul abc no painel Dados. O campo Destaque das vendas é classificado como uma medida no Tableau, porque é uma função de uma outra medida; é discreto porque produz valores discretos ("Bom" e "Ruim"). Este é um exemplo desta medida categorizada em uso:

![Uma tabela em uma visualização mostrando vendas para várias categorias e subcategorias em três segmentos: consumidor, corporativo e home office.](/tableau/next/pt-br/pro/desktop/pt-br/Img/calc_spotlight2.png)

Aqui, Destaque das vendas está em Cor no cartão Marcas. Ela aparece com o prefixo AGG porque está em um cálculo de agregação. Valores acima de 10.000 e abaixo de 10.000 recebem cores diferentes.