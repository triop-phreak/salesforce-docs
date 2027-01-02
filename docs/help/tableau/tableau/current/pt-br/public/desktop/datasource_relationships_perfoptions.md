---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c0439923c5028f75548228a39b71987a63cd293eab46bb03aadd78b55d7730c
title: Otimizar consultas de relações usando opções de desempenho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datasource_relationships_perfoptions.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datasource_relationships_perfoptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed1b26ddd9cef7056f656ae5285a9a3583a8b131c1011c80717df44105d77e72
description: Optimize relationship queries using cardinality and referential integrity performance options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Otimizar consultas de relações usando opções de desempenho

Opções de desempenho são configurações opcionais que definem a cardinalidade (singularidade) e a integridade referencial (registros correspondentes) entre as duas tabelas em uma relação. Essas configurações ajudam o Tableau a otimizar as consultas durante a análise.

- **Se você não tiver certeza do que escolher**, use as configurações padrão recomendadas indicadas pelo Tableau. O uso dos padrões é seguro e gerará automaticamente agregações e uniões de colunas corretas durante a análise. Se você não conhece a cardinalidade ou a integridade referencial, não precisa alterar essas configurações.
- **Se você souber a forma dos dados**, poderá alterar opcionalmente essas configurações para representar a singularidade e a correspondência entre os registros nas duas tabelas.

Em muitos cenários analíticos, o uso das configurações padrão de uma relação oferecerá todos os dados necessários para análise. Em alguns cenários, talvez você queira ajustar as configurações das Opções de desempenho para descrever os dados com mais precisão. Para obter mais detalhes sobre o uso de relacionamentos para combinar e analisar dados, consulte [Relacionar os dados](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm) e esta publicação no blog do Tableau: [Relacionamentos, parte 1: apresentação da nova modelagem de dados no Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model).

## O que significam as configurações de Cardinalidade e Integridade referencial

![Configurações de opções de desempenho para editar um relacionamento, incluindo cardinalidade e integridade referencial.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_perfoptions.png)

### Opções de cardinalidade

As configurações da cardinalidade determinam se o Tableau agrega dados de tabela antes ou depois da união de colunas automática dos dados durante a análise.

- Selecione **Muitos** se os valores de campo não forem exclusivos ou se você não souber. O Tableau agregará os dados relevantes antes da união de colunas durante a análise.
- Selecione **Um** se os valores de campo forem exclusivos. Durante a análise, os dados serão unidos antes da agregação. Configurar esta opção de forma correta otimiza as consultas na pasta de trabalho quando os valores de campo na relação são exclusivos. No entanto, selecionar **Um** quando os valores de campo não são exclusivos pode fazer com que valores agregados duplicados sejam mostrados na exibição.

> [!TIP]
> 
> **Observação**: selecionar **Um** trata os registros como se cada valor de chave fosse único e houvesse no máximo apenas uma linha com um valor nulo.

### Opções de integridade referencial

As configurações de Integridade referencial determinam o tipo de união usado para obter os valores de dimensão de uma medida durante a análise.

- Selecione **Alguns registros correspondem** se alguns valores no campo não tiverem uma correspondência na outra tabela ou se você não souber. Durante a análise, o Tableau usa uniões de colunas externas para obter os valores das dimensões de uma medida. Todos os valores de medida serão mostrados na visão, até mesmo medidas sem correspondência.
- Selecione **Todos os registros correspondem** se os valores no campo tiverem uma correspondência na outra tabela. Essa configuração gera uniões de colunas mais simples e em menor quantidade, e otimiza as consultas. Você pode ver resultados inconsistentes durante a análise (valores sem correspondência removidos ou ausentes na exibição), se houver valores sem correspondência nessa tabela.

**Observação**: selecionar **Todos os registros correspondem** trata os registros como se não existissem valores nulos nos campos usados para o relacionamento. Durante a análise, o Tableau usa uniões de colunas internas para obter os valores das dimensões de uma medida. Por padrão, o Tableau nunca une colunas de chaves nulas.

Para obter mais informações sobre Integridade de Cardinalidade e Referencial como conceitos, consulte [Integridade de Cardinalidade e Referencial](https://help.tableau.com/current/pro/desktop/pt-br/cardinality_and_ri.htm).

## Para onde foram as uniões de colunas?

Você ainda pode especificar as uniões de colunas entre tabelas na camada física de uma fonte de dados. Clique duas vezes em uma tabela lógica para acessar a tela de união de colunas.

Cada tabela lógica de nível superior contém pelo menos uma tabela física. Abra uma tabela lógica para exibir, editar ou criar uniões de colunas entre as tabelas físicas. Clique com o botão direito do mouse em uma tabela lógica e, em seguida, clique em Abrir. Ou basta clicar duas vezes na tabela para abri-la.

![Modelo de dados com duas uniões.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_singletable_joins.gif)

Quando você cria uma fonte de dados, ela tem duas camadas. A camada de nível superior é a camada lógica da fonte de dados. Você combina os dados entre tabelas na camada lógica usando as relações.

A próxima camada é a camada física da fonte de dados. Você combina os dados entre tabelas na camada física usando as uniões de colunas. Para obter mais informações, consulte [Tabelas lógicas e físicas no modelo de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel.htm#dm_log_phys).

![Um diagrama de modelo de dados exibe uma camada lógica com duas tabelas vinculadas por uma relação, e uma camada física que ilustra como as tabelas lógicas são construídas a partir de tabelas físicas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_model_layers_sm.png)

## Dicas sobre o uso das opções de desempenho

Se você conhece o formato dos dados, pode usar as configurações opcionais em Opções de desempenho para estabelecer a cardinalidade das tabelas entre si (um para um, um para muitos, muitos para muitos) e indicar a integridade referencial (os valores de uma tabela sempre terão correspondência na outra tabela).

Em vez de pensar nas configurações em Opções de desempenho como “sim” e “não”, pense nelas como “sim” e “não sei”. Se você tiver certeza de que os valores de uma tabela são únicos, selecione **Um**. Se você tiver certeza de que cada registro em uma tabela corresponde a um ou mais registros na outra tabela, selecione **Todos os registros correspondem**. Caso contrário, deixe as configurações padrão como estão.

Se você não tiver certeza sobre o formato dos dados, use as configurações padrão. Quando o Tableau não pode detectar essas configurações nos dados, as configurações padrão são:

- Cardinalidade: muitos para muitos
- Integridade referencial: alguns registros correspondem

Se o Tableau detectar relações de chave ou integridade referencial nos dados, essas configurações serão usadas e indicadas como “detectadas”.

Para reaplicar as configurações padrão, clique em Reverter para o padrão.

### Termos definidos

_A cardinalidade_ refere-se à singularidade dos dados contidos em um campo (coluna) ou combinação de campos. Quando as tabelas que você deseja analisar contêm muitas linhas de dados, as consultas podem ficar lentas (e o desempenho da fonte de dados global é afetado), portanto, recomendamos escolher um método de combinação de dados com base na cardinalidade das colunas relacionadas entre as tabelas.

- Baixa cardinalidade: quando as colunas relacionadas possuem muitos dados repetidos. Por exemplo, uma tabela chamada Produtos pode conter uma coluna categoria que contém três valores: Móveis, Suprimentos de escritório e Tecnologia.
- Alta cardinalidade: quando as colunas relacionadas possuem dados altamente exclusivos. Por exemplo, uma tabela chamada Pedidos pode conter uma coluna ID do pedido com um valor exclusivo para cada assinante.

_Integridade referencial_ significa que uma tabela sempre terá uma linha correspondente na outra tabela. Por exemplo, uma tabela Vendas sempre terá uma linha correspondente na tabela Catálogo de produtos.

## Outros artigos nesta seção