---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f643cd811a9d107ad99b57cb2d3c679a8fad950997cf87a055d1811c1b34d83a
title: Fonte de dados de Tokens
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/pt-br/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ce21a740ebbfd518e83e91bb2f875f0e936e5d59cda6d00446ff11c6e48f8cc
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[Pular para o conteúdo principal](#main-content)

# Fonte de dados de Tokens

Tokens contêm informações sobre tokens de usuário ativos e não expirados no site, incluindo tokens de acesso pessoal (PATs), tokens de atualização e tokens OAuth. Os administradores do site podem monitorar o uso e a expiração dos tokens por meio da fonte de dados, alternando os tokens essenciais conforme necessário.

Os seguintes tokens estão incluídos na fonte de dados:

- **Banco de dados OAuth** - Gerencie os tokens de acesso usados para conexões OAuth. Os tokens de acesso permanecem válidos até um usuário do excluí-los ou o provedor de dados revogá-los. Para obter mais informações, consulte [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm).
- **Cliente OAuth** - Gerencie tokens de atualização usados por clientes conectados, como Tableau Desktop e Tableau Prep. Para obter informações, consulte [Acessar sites de clientes conectados](https://help.tableau.com/current/online/pt-br/to_connected_clients.htm).
- **Tokens de acesso pessoal (PATs)** - Gerencie tokens de autenticação de longa duração usados para fazer login no Tableau Cloud, como scripts automatizados e tarefas criadas com a API REST do Tableau. Para obter mais informações, consulte [Tokens de acesso pessoal](https://help.tableau.com/current/online/pt-br/security_personal_access_tokens.htm).

A qualquer momento, os administradores do site podem revogar rapidamente um token, cancelando a licença de um usuário com o token indesejado. Com a ressalva de que novos tokens deverão ser criados quando o usuário for relicenciado. Para conhecer as etapas de remoção ou revogação de tipos específicos de tokens, siga os links da seção anterior.

## Criar exibições personalizadas

Se você for um administrador de site ou alguém com acesso ao projeto Informações administrativas, poderá acessar as fontes de dados do Informações administrativas diretamente do Tableau Cloud usando a criação na Web ou por meio do Tableau Desktop. Para obter mais informações sobre a conexão às fontes de dados de Informações administrativas, consulte [Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm).

### Exemplo: quando os tokens do banco de dados OAuth foram atualizados pela última vez?

Use as etapas a seguir para criar uma exibição que mede quando os tokens do banco de dados OAuth foram atualizados pela última vez e a conformidade com a rotação de tokens dentro de uma organização.

1. Conecte-se à fonte de dados de Tokens.
2. No painel Dados, arraste Nome do grupo até a divisória Filtro. Marque a caixa de seleção Banco de dados Oauth e clique em OK.
3. Arraste Tipo de banco de dados, Nome de usuário do banco de dados, e Última atualização para a divisória Linhas.
4. Na divisória Linhas, clique com o botão direito em Ultima atualização e selecione Data exata no menu de contexto. Mude o campo de contínuo para discreto.
5. No menu, clique em Análise > Criar campo calculado.
    
    1. Nome: dias desde a última atualização
    2. Cálculo:
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. Clique em OK.
7. No painel Dados, arraste o campo Dias desde a última atualização na divisória Linhas. Mude o campo de contínuo para discreto.

### Exemplo: quando os tokens de banco de dados OAuth inseridos expiram?

Para evitar interrupções, como erros de carregamento de visualização e atualizações de extração com falha, é importante monitorar a expiração dos tokens de banco de dados OAuth inseridos. Use o exemplo a seguir para criar uma exibição que identifica tokens que estão prestes a expirar, permitindo que os usuários atualizem suas credenciais de forma proativa.

**Observação:** o Tableau não armazena prazos de expiração para tokens de banco de dados OAuth. Para obter essas informações, entre em contato com o administrador do banco de dados para verificar os detalhes de expiração de cada tipo de banco de dados.

1. Conecte-se à fonte de dados de Tokens.
2. No painel Dados, arraste Nome do grupo até a divisória Filtro. Marque a caixa de seleção Banco de dados Oauth e clique em OK.
3. Arraste Tipo de banco de dados e E-mail do proprietário para a divisória Linhas.
4. No menu, clique em Análise > Criar campo calculado. Neste exemplo, usamos um banco de dados Snowflake com prazo de validade de 90 dias.
    
    1. Nome: `Expires At (all tokens)`
    2. Cálculo:
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. No menu, clique em Análise > Criar campo calculado.
    
    1. Nome: `Days Until Expiration`
    2. Cálculo:
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. Arraste Dias até expirar à divisória Linhas. Mude o campo de contínuo para discreto.
7. Arraste Dias até expirar para a divisória Filtros. Selecione Todos os valores, definindo o Máximo como 14. Isso filtra os tokens que expiram nos próximos 14 dias ou aqueles que já expiraram. Ajuste conforme necessário.
8. Use os valores resultantes para entrar em contato com usuários cujos tokens expirarão em breve.

### Exemplo: quais usuários têm PATs no site?

O exemplo a seguir exibe os nomes e funções de site dos usuários que têm PATs no site. Você pode ajustar o filtro para outros tipos de token.

1. Conecte-se às fontes de dados de Tokens e Usuários do TS.
2. Selecione Dados > Editar Combinar relacionamentos
3. Na caixa de diálogo Combinar relacionamentos, defina a fonte de dados primária como Tokens e selecione o botão de opções Personalizado.
4. Clique em Adicionar.
5. Na caixa de diálogo Adicionar/Editar mapeamento de campo, mapeie E-mail do proprietário para E-mail do usuário e clique em OK > OK.
6. No painel Dados, arraste Nome do grupo até a divisória Filtro. Marque a caixa de seleção PAT e clique em OK.
7. No painel Dados, arraste Nome de usuário, Função de site de usuário, Expira em e Última utilização em na divisória Linhas.
8. Verifique se E-mail do usuário é o campo de vinculação no painel Dados. Se houver um link quebrado, clique no ícone próximo ao nome do campo para vincular as duas fontes de dados.
9. Na divisória Linhas, clique com o botão direito Expira em e selecione Data exata no menu de contexto. Mude o campo de contínuo para discreto.
10. Repita a etapa 7 para Última atualização em.

## Faça mais com seus dados

Usando o Tableau Prep, você pode unir Tokens com outras fontes de dados de Informações administrativas nos seguintes campos para obter mais visibilidade do seu site. Se estiver analisando dados de vários sites do Tableau Cloud, você também deve ingressar em "Site LUID = Site LUID".

- Para ver a função do site do proprietário do token, junte Tokens aos usuários TS em “E-mail do proprietário” = “E-mail do usuário”
- Para ver a associação do proprietário do token ao grupo, junte os tokens aos grupos em “E-mail do proprietário” = “E-mail do usuário”

Para obter mais informações, consulte [Agregar, Unir colunas ou Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm) na Ajuda do Prep do Tableau.

## Programação de data

A tabela a seguir lista os campos incluídos na fonte de dados de Tokens. Cada linha de dados corresponde a uma combinação de ID do token e e-mail do proprietário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Pasta</th><th>Nome de campo</th><th>Tipo</th><th>Descrição</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>Numérico</td><td>ID da entrada do banco de dados. Aplica-se a tokens do banco de dados OAuth.</td></tr><tr><td>Database Type</td><td>Cadeia de caracteres</td><td>O tipo de banco de dados, por exemplo, Salesforce, Snowflake, etc. Aplica-se a tokens de banco de dados OAuth.</td></tr><tr><td>Database User Name</td><td>Cadeia de caracteres</td><td>Nome do usuário adicionado ao Banco de dados. Aplica-se a tokens do banco de dados OAuth.</td></tr><tr><td>Instance URL</td><td>Cadeia de caracteres</td><td>A URL da instância para o provedor de dados, por exemplo, https://login.salesforce.com. Aplica-se a tokens do banco de dados OAuth.</td></tr><tr><td>Last Updated</td><td>Data-hora</td><td>Data e hora em que as credenciais da fonte de dados foram alteradas pela última vez em UTC. Aplica-se a tokens do banco de dados OAuth.</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>Cadeia de caracteres</td><td>ID do cliente conectado associado ao token. Aplica-se a tokens de cliente OAuth.</td></tr><tr><td>Device Name</td><td>Cadeia de caracteres</td><td>Nome do cliente conectado associado ao token. Aplica-se a tokens de cliente OAuth.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Cadeia de caracteres</td><td>O LUID do site do Tableau Cloud. Usado principalmente para referenciar conteúdo por meio da API REST.</td></tr><tr><td>Site Name</td><td>Cadeia de caracteres</td><td>O nome do site do Tableau Cloud.</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>Data-hora</td><td>Data e hora em que o token expira em UTC. Aplica-se aos tokens de cliente PAT e OAuth.</td></tr><tr><td>GUID</td><td>Cadeia de caracteres</td><td>ID exclusiva do token. Aplica-se aos tokens de cliente PAT e OAuth.</td></tr><tr><td>Issued At</td><td>Data-hora</td><td>Data e hora em que o token foi emitido em UTC.</td></tr><tr><td>Last Used At</td><td>Data-hora</td><td>Data e hora em que o token foi usado pela última vez em UTC. Aplica-se aos tokens de cliente PAT e OAuth.</td></tr><tr><td>Owner Email</td><td>Cadeia de caracteres</td><td>Endereço de e-mail do proprietário do Token.</td></tr><tr><td>PAT Name</td><td>Cadeia de caracteres</td><td>Nome do token de acesso pessoal. Aplica-se a PATs.</td></tr><tr><td>Token Identifier</td><td>Cadeia de caracteres</td><td>Identifica exclusivamente uma linha de dados usando o GUID para tokens de cliente PAT e OAuth e o ID da chave de ativo para tokens de banco de dados OAuth.</td></tr><tr><td>Token Type</td><td>Cadeia de caracteres</td><td>Um valor enumerado para o tipo de token. Token de acesso pessoal (PAT), cliente OAuth ou banco de dados OAuth.</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>Data-hora</td><td>Data e hora em que a fonte de dados de Informações administrativas foi publicada pela última vez em UTC.</td></tr></tbody></table>