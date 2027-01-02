---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 412d51c31c7b597fc2692937acc83ce7776ea022fa017f9d48fbf8fd0d967b36
title: Não tenha medo de relacionamentos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/datasource_dont_be_scared.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/datasource_dont_be_scared.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b40f4b567dab43f402fb2ed257c26731c4e1ee8073c7654cbd57b2f6f85814b
description: Get comfortable with relationships that combine tables without flattening them into one table.
---
[Pular para o conteúdo principal](#main-content)

# Não tenha medo de relacionamentos

Os novos recursos de modelagem de dados criam fontes de dados flexíveis construídas em torno de relacionamentos.

Os relacionamentos combinam dados de diferentes tabelas analisando quais colunas (campos) essas tabelas têm em comum para reunir informações de cada tabela na análise.

Ao contrário de uniões de colunas ou linhas, as relações formam uma fonte de dados sem achatar várias tabelas em uma única tabela. Por causa disso, as fontes de dados relacionadas sabem de que tabela cada campo é. Isso significa que cada campo mantém seu contexto ou nível de detalhes. As fontes de dados relacionadas podem, portanto, lidar com tabelas de diferentes granularidades sem problemas de duplicação ou perda de dados.

Em uma fonte de dados relacionada, as uniões de colunas não são fixadas antecipadamente. Em vez de mesclar todos os dados (e ter que trabalhar com todos os dados, independente do que cada visualização requer), apenas os dados relevantes são combinados — por planilha e conforme necessário. Ao arrastar e soltar, o Tableau avalia os relacionamentos dos campos e tabelas relevantes. Esses relacionamentos são usados para gravar consultas com os tipos corretos de união de colunas, agregações e manipulação nula.

Pense em como os dados se encaixam e quais perguntas quer responder, em vez de como combinar os dados ou compensar os artefatos da fonte de dados.

Os relacionamentos não substituem as formas anteriores de combinação de dados: uniões de colunas e linhas e mesclagens. Em vez disso, os relacionamentos são a maneira nova e flexível de reunir dados de várias fontes. Os métodos existentes não desaparecem, e ainda são úteis em cenários específicos.

**Observação**: para obter informações relacionadas sobre como as consultas de relação funcionam, consulte essas publicações no blog do Tableau:

- [Relacionamentos, parte 1: apresentação da nova modelagem de dados no Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relacionamentos, parte 2: dicas e truques](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relacionamentos, parte 3: fazer perguntas em várias tabelas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Veja também podcasts de vídeo sobre relacionamentos em [Análises de ação](https://action-analytics.com/library/), como [Por que o Tableau inventou os relacionamentos?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Clique em "Podcast de vídeo" na [Biblioteca](https://action-analytics.com/library/) para ver mais.

## Use relacionamentos

Este tópico o guia pela construção de uma fonte de dados relacionada e o uso de uma para análise. Se quiser acompanhar, você poderá [baixar o conjunto de dados Livraria](https://help.tableau.com/current/pro/desktop/pt-br/bookshop_data.htm). Escolha Bookshop.xlsx para que os dados brutos comecem do zero ou MinimalBookshop.tdsx para começar com as noções básicas sobre fonte de dados relacionadas configuradas para você.

**Observação:** as relações estão disponíveis no Tableau 2020.2 e posteriores.

### Vídeo: dados migrados

Se abrir uma pasta de trabalho existente a de uma versão anterior do Tableau (na versão 2020.1 ou anterior) no Tabelau 2020.2 ou posterior, a guia Fonte de dados poderá mostrar uma tabela de Dados migrados.

Há vários vídeos inseridos neste tópico. Para sua conveniência, é fornecida uma transcrição na seção expansível abaixo de cada vídeo.

Transcrição do vídeo Dados migrados

Em uma pasta de trabalho criada antes de os relacionamentos estarem disponíveis (antes da versão 2020.2), a fonte de dados pode parecer diferente. Se houver tabelas unidas por colunas ou linhas, elas aparecerão como uma única tabela lógica chamada Dados migrados. Clique duas vezes para ver as tabelas subjacentes — elas ainda estão lá, e a análise ainda se comportará como esperado.

Observe que quando você está usando apenas a tabela Dados migrados, o painel Dados se comporta como as versões anteriores do Tableau Desktop.

Você pode até relacionar novas tabelas diretamente à tabela Dados migrados para estender o modelo de dados.

Depois de você adicionar relacionamentos ao modelo de dados, o painel Dados é atualizado para o novo layout, com dimensões e medidas mantidas dentro de cada tabela, e a tabela Dados migrados é exibida como uma tabela única e mesclada.

### Vídeo: opções de desempenho

**Observação**: a interface para edição de relacionamentos mostrada neste vídeo difere um pouco da versão atual, mas tem a mesma funcionalidade.

Transcrição do vídeo Opções de desempenho

Em qualquer relacionamento, há opções de desempenho, além de campos relacionados. O Tableau escolhe automaticamente padrões seguros para essas opções. No entanto, se você tiver certeza das características dos dados, alterar essas opções pode dar ao Tableau mais informações sobre como configurar melhor as uniões de colunas automáticas durante a análise. Definir as opções de cardinalidade e de integridade referencial dá ao Tableau mais informações sobre como otimizar consultas.

#### Cardinalidade

A Cardinalidade indica se os registros de campo de vinculação são exclusivos ou não. Se vários livros puderem ter o mesmo autor, mas cada autor estiver listado apenas uma vez na tabela autoral, a cardinalidade da AuthID seria Muitos para Livros e Um para Autor entre essas duas tabelas. Essa configuração afeta a forma como o Tableau lida com a agregação antes ou depois da união de colunas.

#### Integridade referencial

A integridade referencial indica se um registro em uma tabela é garantido de ter ou não um relacionamento em outra tabela. Se cada livro tem um autor, Livro tem integridade referencial ao Autor. Se nem todos os autores têm um livro, o autor não tem integridade referencial em relação ao livro. Essa configuração afeta a forma como o Tableau escolhe um tipo de união de colunas e lida com registros incompatíveis.

Para obter mais informações, consulte [Cardinalidade e integridade referencial](https://help.tableau.com/current/public/desktop/pt-br/cardinality_and_ri.htm).

## Exemplo: dados da Livraria

Vamos fazer algumas análises com essa fonte de dados em um momento e, então, vamos falar sobre os dados.

O conjunto de dados é sobre livros (fictícios), e é importante considerar a distinção entre um livro e uma edição. Um livro é a obra conceitual em si, com atributos como o título, autor e gênero. Há também edições de um livro, com atributos como preço e formato (capa dura ou brochura), que são identificados com um ISBN. Uma edição de um livro tem uma editora e uma contagem de páginas, enquanto um livro pode ter ganho um prêmio ou estar em uma série.

Acompanhe baixando [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx), ou seja um aventureiro e construa o modelo você mesmo a partir de [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx). Observe que você pode ocultar muitos campos de ID uma vez que as tabelas são combinadas.

![Um esquema de banco de dados para dados de livros.](/tableau/current/pt-br/public/desktop/pt-br/Img/Bookshop_schema.png)

### Vídeo: trabalhe com várias tabelas

**Observação**: a interface para edição de relacionamentos mostrada neste vídeo difere um pouco da versão atual, mas tem a mesma funcionalidade.

Transcrição do vídeo Trabalhe com várias tabelas

### A página Fonte de dados

Antes de irmos para uma guia Planilha, observe que a exibição em grade de dados, abaixo, mostra apenas os campos de uma tabela de cada vez. Se clicarmos em outra tabela, veremos os dados que ela contém. Não há uma visão geral porque os dados relacionados não são reunidos até que sejam usados em uma análise. Por enquanto, os dados permanecem em cada tabela e, portanto, são exibidos por tabela.

Se clicarmos em uma tabela com uma união de colunas ou linhas subjacente, vemos que os dados mesclados, com os nulos que podem estar incorporados.

### O painel Dados

Ao clicarmos em uma planilha, você pode notar que o painel Dados parece diferente das versões anteriores do Tableau. Em vez da organização primária de dimensões e medidas, agora está focado em tabelas. Cada tabela tem sua própria divisão para dimensões e medidas, indicadas por essa linha. Em vez disso, é possível ainda agrupar por pastas, se quiser.

### Número de registros e contagem

Também não há o campo **Número de registros**. Isso porque o conceito de Número de registros mudou. Não há um único Número de registros para a fonte de dados. Cada tabela tem um campo **Contagem**, que pode ser considerado como um Número de registros local dessa tabela.

Para ter uma noção do número de registros de várias tabelas ao mesmo tempo, use Medir nomes e Medir valores ou selecione vários campos de contagem e use Mostre-me para criar uma visualização.

### Vídeo: cálculos básicos

Transcrição do vídeo Cálculos básicos

Há alguns cálculos que podemos fazer para tornar este conjunto de dados um pouco mais amigável. Primeiro, podemos criar um cálculo para o nome completo do autor, que reúne primeiro nome e sobrenome. Vamos criar um cálculo chamado **Nome autor** que é basicamente o primeiro nome, um espaço e o sobrenome. Observe que este cálculo permanece na tabela Autor porque ele usa campos apenas dessa tabela.

\[First Name\] + " " + \[Last Name\]

Ao fazermos uma venda, o valor da venda é uma combinação do preço — fixado pela editora e específico da edição, ou o ISBN — e qualquer desconto no momento da venda. Assim, o cálculo **Valor de vendas** será do preço vezes um, menos o desconto. Observe que estamos usando a função ZN — ou Zero Null — para lidar com vendas sem descontos, para que não sejamos nulos. Esse cálculo vai para a área compartilhada na parte inferior do painel Dados, pois ele usa campos de várias tabelas. Os cálculos agregados também irão para a parte inferior do painel Dados.

\[Price\] \* (1-ZN(\[Discount\]))

### Vídeo: conjuntos e grupos

Transcrição do vídeo Conjuntos grupos

Vamos criar um conjunto de livros para identificar se eles estão em uma série. Na tabela Livro, clique com o botão direito do mouse em Título e selecione Criar > Grupo. Vamos nomeá-lo **Em uma série**. Na guia **Condição**, escolha **Por campo** com **Nome da série**, **Contagem**, como >= 1.

Na tabela Edição, o campo Formato é bastante detalhado, incluindo especificação de mercado de massa e brochura. Certas vezes, esse detalhe é útil, mas às vezes queremos generalizar entre capa dura e brochura. Clique com o botão direito do mouse no campo **Formato** no painel Dados e selecione Criar > Grupo. Vamos nomeá-lo **Capa**. Clique pressionando a tecla Control para selecionar tudo, exceto Capa dura e clique em **Grupo**. O nome do grupo é destacado automaticamente, e podemos chamá-lo de **Brochura**.

Assim como no cálculo do Nome do autor, esses itens que acabamos de criar são relevantes em uma única tabela e, portanto, ficam dentro dessas tabelas no painel Dados.

## Analisar dados relacionados

Vamos fazer uma comparação de como a análise fica entre relacionamentos e uniões de colunas. Recomendamos que você baixe a [pasta de trabalho complementar](https://help.tableau.com/samples/en-us/bookshop/dontbescaredq2.twbx) em vez de continuar com sua própria fonte de dados anterior.

### Pergunta: Para autores com livros em uma série, quem tem mais eventos de book tour?

### Vídeo: trabalhe com diferentes níveis de detalhes

Transcrição do vídeo

Vamos ver com quais autores trabalharemos. Usando a fonte de dados relacionada, traremos **Nome do autor** e **Nome da série** até Linhas.

Como as fontes de dados relacionadas unem dados não compatíveis em tabelas que contêm apenas dimensões, estamos focando nos dados que são relevantes para nós. Podemos ver que há sete autores, dois dos quais escreveram para duas séries. Se você não quiser ver apenas valores correspondentes, restaure esses valores não compatíveis (o que é mais parecido com o comportamento antigo) ao acessar o menu Análise > Layout de tabela e marcar Mostrar linhas vazias.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 690px;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Relacionado</td><td style="font-weight: bold;">Unido</td></tr><tr><td><p>Usar a fonte de dados relacionada:</p><ol><li value="1">Leve o conjunto <b>Em uma série</b> da tabela Livro até a divisória Filtros. O padrão é filtrar apenas para membros do conjunto.</li><li value="2">Leve <b>Nome do autor</b> até Linhas.</li><li value="3">Leve <b>Eventos de book tour </b>até Colunas.</li></ol></td><td><p>Usar a fonte de dados unidos:</p><ol><li value="1">Leve o conjunto <b>Em uma série </b>até a divisória Filtros.</li><li value="2">Leve <b>Nome do autor</b> até Linhas.</li><li value="3">Leve <b>Eventos de book tour </b>até Colunas.</li></ol><p>Nossos números aqui parecem um pouco errados.</p></td></tr></tbody></table>

Nos dados unidos, sabemos que há duplicação por causa da união, e também sabemos que alguns autores abrangem séries. Por causa disso, não podemos simplesmente mudar a agregação para, digamos, MIN ou MAX, porque perdemos informações de autores com obras em várias séries.

O que realmente queremos é o número de eventos por série, visualizados por autor. Este é um caso clássico de expressões de Nível de Detalhe (LOD). Criaremos um cálculo **Eventos de série**:

{FIXED \[Series Name\] : MIN (\[Book Tour Events\])}

Observe que o MIN deve lidar com a duplicação de eventos de uma única série.

Agora, se levarmos este novo campo até Colunas em vez do campo de eventos original, obteremos os valores corretos.

Não precisamos fazer nada disso nos dados relacionados. Os relacionamentos são inteligentes o suficiente para entender o nível de detalhes nativo e a forma como a tabela Autor se relaciona por meio das tabelas Livro e Informações em relação à tabela Série, e para unir e agregar corretamente a medida Eventos de volta ao Nome do autor — tudo sem ter que gravar cálculos LOD.

Então não tenha medo de relacionar os dados. Veja você mesmo! Você pode [baixar os dados da Livraria](https://help.tableau.com/current/pro/desktop/pt-br/bookshop_data.htm) ou usar alguns dos seus. Experimente filtrar, usar cálculos de tabela, construir uma variedade de tipos de gráficos, configurar opções de desempenho e aproveitar ao máximo os relacionamentos.

### Dicas para trabalhar com dados relacionados

- [Visualizar dados subjacentes](https://help.tableau.com/current/public/desktop/pt-br/inspectdata_viewdata.htm) frequentemente para verificar quais dados uma marca representa.
- Se você não for obrigado a unir — e há [razões](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm#features-of-different-options-for-combining-data-relationships-joins-and-blends) que você pode precisar — usar um relacionamento fornece mais flexibilidade.
- Se não quiser ver apenas valores combinados, pode restaurar esses valores não compatíveis ao acessar o menu Análise > Layout de tabela > Mostrar linhas vazias.

## Recursos relacionados

Pronto para lidar com cálculos com relações? Confira [Não tenha medo de cálculos nas relações](https://help.tableau.com/current/public/desktop/pt-br/datasource_dont_be_scared_calcs.htm).

Pronto para continuar explorando como fazer análises complexas com relações? Confira [Não tenha medo de relações mais profundas](https://help.tableau.com/current/public/desktop/pt-br/datasource_dont_be_scared_deeper.htm).

Para obter mais informações sobre os fundamentos técnicos das relações diretamente da equipe de Gestão de produtos, confira a série sobre relações no Blog do Tableau.

- [Relacionamentos, parte 1: apresentação da nova modelagem de dados no Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relacionamentos, parte 2: dicas e truques](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relacionamentos, parte 3: fazer perguntas em várias tabelas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Veja também podcasts de vídeo sobre relacionamentos em [Análises de ação](https://action-analytics.com/library/), como [Por que o Tableau inventou os relacionamentos?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Clique em "Podcast de vídeo" na [Biblioteca](https://action-analytics.com/library/) para ver mais.

## Outros artigos nesta seção