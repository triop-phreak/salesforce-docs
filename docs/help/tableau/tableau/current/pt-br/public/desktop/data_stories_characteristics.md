---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed630e612db93777f8a8d9a07b4306b068b4e37efeec429f6ee8f29eab3bb0ec
title: "Definir as configurações de História com dados do Tableau: características"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6516c23de8bcf3e8234f04292d776227f76860127380e5118b748d32b647ec5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Definir as configurações de História com dados do Tableau: características

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Na sua história com dados do Tableau, você pode definir as configurações de características para dar contexto aos seus dados e obter histórias mais perspicazes. Por exemplo, na sua história, você pode especificar que, no contexto de vendas, um número maior é bom. Mas no contexto de reclamações de clientes, um número maior é ruim.

## Usar dimensões e medir características

A formatação da sua história e número se ajusta com base na medida. Por padrão, todos os seus escritores de história medem valores como números, e sua história não realizará nenhum cálculo adicional nem aplicará nenhuma regra de renderização especial.

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm).
2. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
3. Na caixa de diálogo Histórias com dados, clique na guia Características.
4. Configure sua formatação, como tipo de número, casas decimais e valores negativos.
5. Clique em Salvar.

## Saiba mais sobre as características da medida

### Formatação

Se os valores forem formatados como Porcentagens, a história escreverá sobre diferenças de pontos percentuais, em vez de alterações percentuais, como faria uma história para valores numéricos. Quando você formata um número como Porcentagem na guia Características, a História com dados multiplica o valor do número por 100 para criar a porcentagem exibida em sua história.

Se os valores forem formatados como Moeda, você poderá especificar sua moeda preferida. Você também pode especificar como deseja que valores grandes (números maiores que um milhão) sejam formatados, por exemplo, US$ 1,3 milhão em vez de US$ 1.300.000,00.

Para Números e Moeda, você pode especificar como deseja que valores grandes e valores negativos sejam escritos. Se você optar por ter valores negativos escritos entre parênteses, poderá ver parênteses aninhados em sua história quando o valor negativo for escrito em uma frase entre parênteses.

Ao escolher a formatação de Número , você também pode especificar se deseja que números menores ou iguais a 10 sejam soletrados (em vez de usar um numeral) em sua história.

Para casas decimais, Dinâmico é a opção padrão. Isso significa que a história é arredondada para diferentes casas decimais, dependendo de quão grande ou pequeno é o número. Se o valor percentual for menor que 10, o número terá duas casas decimais. Se o valor percentual for maior que 10, o número será arredondado para o número inteiro mais próximo. Você também pode especificar quantas casas decimais deseja usar, que são usadas de forma consistente em toda a sua história.

### Conteúdo

Você pode atribuir significado a valores maiores. Por exemplo, valores maiores para vendas são bons, mas valores maiores para perdas são ruins.

Além disso, você pode escolher como agregar valores por soma ou média. É uma prática recomendada escolher o mesmo método de agregação que você está usando na visualização. Para medidas de proporção, escolha Média e defina a proporção selecionando as medidas de componente dessa medida de proporção. As medidas que são componentes de uma razão devem ser somadas.

![Menu de configurações aberto na guia Características com agregado definido como média, proporção ativada e uma proporção criada para lucro e vendas.](/tableau/current/pt-br/public/desktop/pt-br/Img/data_stories_ratio.png)

Para medidas cumulativas (disponíveis apenas para histórias contínuas), escolha **Soma** e especifique que a medida já é cumulativa. Histórias contínuas escrevem sobre o total da medida em toda a série.

### Classificação

Para classificar valores de dimensão, clique no ícone de seta para cima/para baixo para classificar com base nos valores de tempo mais antigos ou mais recentes em sua dimensão.

**Observação:** a classificação de valores de dimensão está disponível apenas para histórias contínuas.