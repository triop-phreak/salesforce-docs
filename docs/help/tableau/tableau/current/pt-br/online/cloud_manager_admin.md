---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4796763862cd4d332b832d0b24048ef093edadcbd27905eab69ace1da388fcf
title: Função e tarefas do administrador de nuvem
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11463c30083faae2bccc7816602b75d99b94fc4613214706da14e94344851ad8
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[Pular para o conteúdo principal](#main-content)

# Função e tarefas do administrador de nuvem

Este tópico descreve a função de um administrador de nuvem, destacando como ela difere da função de administrador de site, e define as principais responsabilidades envolvidas no Tableau Cloud Manager (TCM).

## Como definimos a função do administrador de nuvem

O administrador de nuvem é responsável por supervisionar os sites do Tableau Cloud na sua organização. Ao contrário do administrador de site, que gerencia configurações específicas do site e permissões de conteúdo, o administrador da nuvem opera no nível do locatário, lidando com responsabilidades mais amplas, como gerenciamento de usuários em vários sites, monitoramento de licenças e criação de sites. Para obter mais informações sobre administração de locatários e sites no Tableau Cloud, consulte [Noções básicas sobre administração de locatários e sites no Tableau Cloud](https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm#tenant-site-info).

### Licenciamento e acesso

A função de um administrador de nuvem é única em comparação com as funções tradicionais do site. Os administradores de nuvem só têm acesso ao Tableau Cloud Manager e, como não têm acesso ao site, não consomem uma licença do Tableau Cloud. Se o acesso ao site for necessário, os administradores de nuvem poderão atribuir a si mesmos uma função de site por meio do TCM, obtendo assim acesso a qualquer site do locatário.

## Principais responsabilidades de um administrador de nuvem

A seguir estão as principais responsabilidades dos administradores de nuvem no Tableau Cloud Manager:

- **Gerenciar usuários em sites:** os administradores de nuvem supervisionam os usuários em todos os sites do Tableau Cloud, adicionando ou removendo usuários e ajustando funções do site no nível do locatário.
- **Faça upload em massa de usuários entre sites:** os administradores de nuvem podem importar um grande número de usuários e configurar o acesso ao site usando arquivos CSV. O upload em massa é benéfico para gerenciar o acesso do usuário em vários sites em implantações em larga escala.
- **Rastreie licenças gerais:** os administradores de nuvem monitoram e gerenciam ativamente as licenças do Tableau Cloud definindo limites de funções do site, permitindo que os administradores do site adicionem usuários até uma contagem especificada.
- **Crie sites:** os administradores de nuvem são responsáveis pela criação e exclusão de sites no Tableau Cloud. Eles definem a estrutura inicial dos sites atribuindo o nome, a região e o administrador inicial do site. Depois de configurar um site, a responsabilidade administrativa é passada aos administradores do site que gerenciam as operações no nível do site.

### Tarefas fora do escopo do administrador da nuvem

Os administradores de nuvem concentram-se no gerenciamento em nível de locatário e não cuidam diretamente do gerenciamento diário de sites específicos. Para obter acesso ao site e executar tarefas como definir permissões específicas do site, gerenciar conteúdo e personalizar sites detalhadamente, eles também devem receber a função de administrador do site. Para obter mais informações sobre como modificar a associação de site de um usuário, consulte [Gerenciar a associação de usuários ao site](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm#manage-site-membership).

Neste tópico, revisamos as diferenças entre as funções de administrador de nuvem e administrador de site. No entanto, na sua empresa, a mesma pessoa pode desempenhar os dois papéis. Na prática, você pode dividir estas responsabilidades da melhor maneira para o seu ambiente.