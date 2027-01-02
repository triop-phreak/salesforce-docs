---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b5893973b7565ec10e1608ee700a05c00f2e55d0ac53b43c7501cd0bcfb7004
title: Cálculos de tabela rápidos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c6da87a2f1974626d0f251ef5a315125e95aa530d81b87e49ea1ea2953a9612
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Cálculos de tabela rápidos

Os cálculos de tabela rápidos permitem aplicar rapidamente um cálculo de tabela comum à visualização pelo uso das configurações mais usuais para aquele tipo de cálculo. Este artigo demonstra como aplicar um cálculo de tabela rápido a uma visualização por meio de um exemplo.

Os seguintes cálculos de tabela rápidos estão disponíveis para uso no Tableau:

- Total acumulado
- Diferença
- Diferença de percentual
- Percentual do total
- Posição na classificação
- Percentil
- Média móvel
- Total AAD
- Taxa de crescimento composta
- Crescimento ano a ano
- Crescimento AAD

Para obter mais informações sobre alguns desses, consulte [Tipos de cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations_definebasic_runningtotal.htm).

## Como um cálculo de tabela rápido difere de um cálculo de tabela?

Os cálculos de tabela rápidos são cálculos de tabela que você pode aplicar rapidamente à sua visualização no Tableau. Eles são aplicados à visualização com as configurações mais comuns para o tipo de cálculo escolhido, para que você possa prosseguir com sua análise. Com cálculos de tabela tradicionais, você pode aplicar as mesmas configurações, mas deve aplicá-las manualmente.

## Aplicar um cálculo de tabela rápido à visualização

Siga as etapas abaixo para saber como aplicar um cálculo de tabela rápido a uma visualização.

### Configurar a visualização

1. Abra o Tableau Desktop e se conecte com a fonte de dados **Sample-Superstore**, incluída no Tableau, e navegue para uma nova planilha.
2. No painel **Dados**, arraste Data do pedido até a divisória Colunas.
3. Arraste Estado até a divisória Linhas.
4. Arraste Vendas até Texto no cartão Marcas.
5. Arraste Lucro até Cor no cartão Marcas:
6. No cartão Marcas, clique no menu suspenso Tipo de marcas e selecione Quadrado.
    
    ![Menu suspenso do cartão Marcas.](/tableau/current/pt-br/public/desktop/pt-br/Img/quicktablecalc1.png)

A exibição é atualizada para ficar assim:

![Um mapa de variações com dados de vendas por estado e ano.](/tableau/current/pt-br/public/desktop/pt-br/Img/quicktablecalc2.png)

### Aplicar o cálculo de tabela rápido

1. No cartão Marcas, clique com o botão direito do mouse em SOMA(Lucro) e selecione Cálculo de tabela rápido > Média móvel.
    
    **Observação**: só é possível realizar cálculos de tabela rápidos em medidas na exibição.
    
    Um símbolo delta aparece no campo para indicar que um cálculo de tabela rápido está sendo aplicado ao campo. As cores na visualização são atualizadas para mostrar a média móvel do lucro ao longo dos anos.

![Cálculo rápido de tabela.](/tableau/current/pt-br/public/desktop/pt-br/Img/quicktablecalc3.gif)

### (Opcional) Personalizar o cálculo de tabela rápido

1. No cartão Marcas, clique com o botão direito do mouse em SOMA(Lucro) e selecione Editar cálculo de tabela.
2. Na caixa de diálogo que se abre, é possível configurar as seguintes opções:

- O tipo de cálculo
- Como agregar os valores
- Como fazer o cálculo (como endereçar e particionar o cálculo)

Para obter mais informações sobre essas opções, consulte [Tipos de cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations_definebasic_runningtotal.htm) e [Noções básicas: endereçamento e particionamento](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm#Basics)

A visualização é atualizada na medida em que alterações são feitas no cálculo. Destaques e numeração são usados para demonstrar como o cálculo está sendo feito. Por exemplo, na seguinte imagem, o cálculo está sendo feito em toda a tabela, para cada Estado.

![Caixa de diálogo Cálculo de tabela.](/tableau/current/pt-br/public/desktop/pt-br/Img/quicktablecalc4.png)

Se essa configuração for alterada, a visualização e o destaque serão atualizados para indicar a alteração.

![Caixa de diálogo Cálculo de tabela.](/tableau/current/pt-br/public/desktop/pt-br/Img/quicktablecalc5.png)

## Consulte também

[Compreensão dos cálculos: cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_calculatedfields_understand_types.htm#Table)

[Transformar valores com cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations.htm)

[Personalizar cálculos de tabela](https://help.tableau.com/current/public/desktop/pt-br/calculations_tablecalculations_custom.htm)