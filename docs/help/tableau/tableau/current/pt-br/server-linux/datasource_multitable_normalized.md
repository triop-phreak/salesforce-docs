---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acf9a752ab9c31a432b8ff3716841f7891a1aa0fc950b457a198087b7bef76b3
title: Usar relações para análise de dados de várias tabelas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/datasource_multitable_normalized.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/datasource_multitable_normalized.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53abb4c9e2f43e4677993e1a6bb888b03d50d069acf6d27af396e7bb562589da
description: Use relationships to combine multiple tables for analysis without flattening them.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Usar relações para análise de dados de várias tabelas

As tabelas que você arrasta para a tela da guia da fonte de dados usam relacionamentos. Os relacionamentos são uma maneira flexível de combinar dados para análise no Tableau.

Pense em uma relação como um contrato entre duas tabelas. Quando você está criando uma visualização com campos dessas tabelas, o Tableau traz dados usando esse contrato para criar uma consulta com as uniões de colunas apropriadas.

Recomenda-se o uso de relacionamentos como uma primeira abordagem para combinar os dados, pois isso torna a preparação e a análise de dados mais fáceis e intuitivas. [Usar as uniões somente quando você realmente precisar](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables). Saiba mais sobre as noções básicas da criação de relacionamentos neste vídeo de 5 minutos.

**Observação**: a interface para edição de relacionamentos mostrada neste vídeo difere um pouco da versão atual, mas tem a mesma funcionalidade.

Saiba mais sobre como as relações funcionam nessas publicações no blog do Tableau:

- [Relacionamentos, parte 1: apresentação da nova modelagem de dados no Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relacionamentos, parte 2: dicas e truques](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relacionamentos, parte 3: fazer perguntas em várias tabelas relacionadas](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Veja também podcasts de vídeo sobre relacionamentos em [Análises de ação](https://action-analytics.com/library/), como [Por que o Tableau inventou os relacionamentos?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Clique em "Podcast de vídeo" na [Biblioteca](https://action-analytics.com/library/) para ver mais.

No Tableau versão 2024.2 e posterior, o modelo de dados do Tableau oferece suporte à análise de vários fatos e às dimensões compartilhadas por meio de relações multifatoriais. Para obter mais informações, veja [Sobre modelos de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_multiple_base_tables.htm), [Quando usar um modelo de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_when_to_use.htm), e [Construa um modelo de dados de relação de vários fatos](https://help.tableau.com/current/pro/desktop/pt-br/datasource_mfr_build.htm).

Você está criando uma nova fonte de dados e uma pasta de trabalho?

Arraste uma tabela para a tela da página Fonte de dados para começar a criar a fonte de dados.

Uma fonte de dados pode ser criada a partir de uma única tabela que contenha todos campos de dimensão e medida necessários para análise...

![Modelo de dados com uma análise de tabela única.](/tableau/current/pt-br/server-linux/pt-br/Img/data_model_singletableanalysis.gif)

Ou crie uma fonte de dados de várias tabelas arrastando mais tabelas e definindo os relacionamentos...

![Crie um relacionamento de dados no painel de fonte de dados.](/tableau/current/pt-br/server-linux/pt-br/Img/data_model_createrelationship.gif)

Assista a este vídeo de 1 minuto sobre como começar a usar relacionamentos.

**Observação**: a interface para edição de relacionamentos mostrada neste vídeo difere um pouco da versão atual, mas tem a mesma funcionalidade.

Para obter mais informações sobre o uso de relacionamentos, consulte [Relacionar os dados](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm), [Como as relações diferem das uniões de colunas](https://help.tableau.com/current/server-linux/pt-br/datasource_relationships_learnmorepage.htm), [O modelo de dados do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel.htm) e [Criar e definir relacionamentos](https://help.tableau.com/current/pro/desktop/pt-br/relate_tables.htm#create-and-define-relationships).

Para obter mais informações, consulte [O que mudou nas fontes de dados e análises na versão](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_whatschanged.htm) e [Perguntas sobre relacionamentos, o modelo de dados e fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_faq.htm).

Você está abrindo uma pasta de trabalho ou fonte de dados antiga?

Ao abrir uma pasta de trabalho ou fonte de dados anterior à versão 2020.2 na versão 2020.2, a fonte de dados aparecerá como uma única tabela lógica na tela, com o nome "Dados migrados" ou o nome da tabela original. Os dados são mantidos e você pode continuar a usar a pasta de trabalho como anteriormente.

![Caso a fonte de dados tivesse várias tabelas unidas por colunas ou linhas, a tabela lógica única seria exibida com o nome "Dados migrados".](/tableau/current/pt-br/server-linux/pt-br/Img/data_model_migrated_data.gif)

Para ver as tabelas físicas que compõem a tabela lógica única, clique duas vezes na tabela lógica para abri-la na camada física. Você verá suas tabelas físicas subjacentes, incluindo uniões de colunas e de linhas.

Para obter mais informações, consulte [O que mudou nas fontes de dados e análises na versão](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_whatschanged.htm) e [Perguntas sobre relacionamentos, o modelo de dados e fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel_faq.htm).

## Outros artigos nesta seção