---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43634aeb9b4144c461abf28a19beb3058765acafe10494353e0113da8e8a783b
title: Acesso aos dados restritos com filtros de usuário e segurança em nível de linha
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/publish_userfilters.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8217d6371eda3740170c9e6edeea2110ab0e4443f14b3214ee375d2a9a837725
description: Restrict data access at the row level using user filters and row-level security.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Restringir acesso no nível de linha de dados

Ao compartilhar pastas de trabalho com outras pessoas publicando-as no Tableau Server ou no Tableau Cloud, por padrão, todos os usuários que têm acesso às pastas de trabalho podem visualizar todos os dados mostrados nas exibições. Você pode anular esse comportamento aplicando um tipo de filtro que permite especificar quais "linhas" de dados uma determinada pessoa conectada ao servidor pode ver na exibição.

Essa abordagem de segurança de dados no nível de linha se aplica a fontes de dados com conexões em tempo real e fontes de dados de extração com tabelas armazenadas como várias tabelas. Para obter mais informações sobre o armazenamento de dados de extração usando várias tabelas, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm#storage).

**Observação:** para obter informações sobre as alternativas que você pode usar para implementar a segurança em nível de linha no Tableau, consulte [Visão geral das opções de segurança em nível de linha no Tableau](https://help.tableau.com/v2021.4/server/pt-br/rls_options_overview.htm) na ajuda do Tableau Server.  
  
Para obter informações adicionais relacionadas, consulte o whitepaper [Práticas recomendadas para segurança em nível de linha com tabelas de direitos](https://www.tableau.com/learn/whitepapers/row-level-security-entitlements-tables).

## Como a filtragem baseada em usuário funciona

Suponha que você tenha criado um relatório de vendas trimestral para um conjunto de produtos durante vários anos, em regiões geográficas diferentes.

Ao publicar este relatório, você deve permitir que cada gerente regional visualize somente os dados relevantes a região dele. Em vez de criar uma exibição separada para cada gerente, você pode aplicar um _filtro de usuário_ que restringe o acesso aos dados com base nas características de usuário, como a função.

A restrição de acesso aos dados dessa maneira é conhecida como _segurança em nível de linha_ (RLS). O Tableau oferece as seguintes abordagens para a segurança em nível de linha:

- [Criar um filtro de usuário e mapear usuários para valores manualmente](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#create-user-filter).
    
    Este método é conveniente mas de manutenção difícil, e a segurança pode ser temporária. Ele deve ser feito por pasta de trabalho e você deve atualizar o filtro e republicar a fonte de dados de acordo com as alterações da sua base de usuários.
- [Criar um filtro dinâmico usando um campo de segurança nos dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters_create.htm#dynamic).
    
    Com este método, você cria um campo calculado que automatiza o processo de mapeamentos de usuários aos valores de dados. Este método exige que os dados subjacentes incluam as informações de segurança que deseja usar para a filtragem.
    
    A maneira mais comum de fazer isso é usar uma tabela de referência (“consulta”, “direitos” ou “segurança”) que contenha essas informações. Por exemplo, se quiser filtrar uma exibição para que somente os supervisores possam vê-la, os dados subjacentes deverão estar configurados a incluir os nomes de usuário e especificar a função de cada usuário.
    
    Como a filtragem é definida no nível de dados e automatizada pelo campo calculado, esse método é mais seguro que o mapeamento manual de usuários aos valores de dados.

### Adição de filtros de usuários a fontes de dados

Os dois métodos na seção anterior descrevem maneiras de adicionar filtros aos dados inseridos nas pastas de trabalho. Se várias pastas de trabalho se conectarem aos mesmos dados, em vez de colocar filtros em cada uma, você pode filtrar a fonte de dados e, em seguida, conectar as pastas de trabalho à fonte de dados após publicá-la.

As pastas de trabalho que se conectam a sua fonte de dados filtrada expõem somente os dados que usuário conectado ao servidor pode ver. Além disso, todas as pastas de trabalho mostram as atualizações de dados em tempo real.

### Extrações versus conexões em tempo real com filtros de usuário

Geralmente, ao usar um dos métodos descritos acima, o RLS com extrações é mais fácil de criar e tem um melhor desempenho que o RLS com fontes de dados que usam conexões em tempo real.

Requisitos para RLS com fontes de dados de extração

Como mencionado antes, o primeiro requisito para usar o RLS com extrações é que os dados na extração sejam armazenados usando várias tabelas físicas. É possível configurar sua extração para que os dados sejam armazenado usando várias tabelas físicas ao selecionar [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm#storage).

Além do requerimento acima, há algumas considerações adicionais a serem feitas se planejar usar o RLS com sua extração. Como os dados de extração armazenados usando várias tabelas não suportam filtros de extração e algumas outras funcionalidades que ajudam a reduzir a quantidade de dados na extração, considere usar uma das sugestões a seguir:

- Conectar aos dados usando SQL personalizado
- Conectar a uma exibição de banco de dados que já possui um nível adequado de filtragem

Para obter mais informações sobre essas sugestões, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm#normalized_altfilter).

**Práticas recomendadas para RLS com fontes de dados de extração**

Para executar RLS com extrações de forma eficiente, o Tableau recomenda manter o número de tabelas (ou exibições de banco de dados ou consultas de SQL personalizado) em suas extrações como dois. Em outras palavras, o Tableau recomenda que as tabelas na extração tenha os seguintes tipos de tabela:

- Uma tabela de dados — esta é a tabela que contém todos os dados que você deseja exibir.
- Uma tabela de referência—esta é a tabela "consulta" ou "direitos" que contém as informações de usuário e os grupos de segurança aos quais os usuários pertencem.

Ao diminuir as tabelas em sua extrações a essas duas, certifique-se de que a única união de colunas que o Tableau deve executar seja entre elas duas e, dessa forma, evite a duplicação de dados ou “explosão de união”.

## Consulte também

- [Segurança de dados](https://help.tableau.com/current/server/pt-br/security_data.htm) na Ajuda do Tableau Server
- [Visão geral das opções de segurança em nível de linha no Tableau](https://help.tableau.com/current/server/pt-br/rls_options_overview.htm) na ajuda do Tableau Server

## Outros artigos nesta seção