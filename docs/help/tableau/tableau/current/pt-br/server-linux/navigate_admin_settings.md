---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de487131586d13cbe1a2bee3bcf69aa591005d1a7830bfe3c18e4d0d53ac86dd
title: Navegar nas Áreas administrativas do ambiente da Web do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d765e47bf96d865754a8d76251ed3a59fefea956dd4f67135c4de320e623f1c
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Pular para o conteúdo principal](#main-content)

# Navegar nas Áreas administrativas do ambiente da Web do Tableau

Como um administrador no Tableau Server ou no Tableau Cloud, você pode acessar configurações administrativas que não estão disponíveis para outros usuários para configurar sites, usuários, projetos e fazer outras tarefas relacionadas ao conteúdo.

As configurações neste artigo referem-se ao ambiente da Web do Tableau. Os administradores do Tableau Server com credenciais adequadas também podem alterar as configurações do servidor, como processador, cachê, autenticação, implantação distribuída e configurações relacionadas usando o ambiente da Web do TSM. Para obter informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).

Se estiver buscando por configurações para gerenciar conteúdo publicado, consulte [Navegar no Tableau na Web](https://help.tableau.com/current/pro/desktop/pt-br/navigating.htm) e [Gerenciar conteúdo da Web](https://help.tableau.com/current/pro/desktop/pt-br/qs_content_page.htm) na Ajuda do usuário do Tableau.

## Acesso baseado em função no site e quantidade de sites

Os menus que você obtém ao fazer logon no Tableau Server ou no Tableau Cloud dependem das seguintes condições:

- Se for um administrador de servidor ou de site.
    
    O acesso de administrador de site está disponível no Tableau Cloud e no Tableau Server. O acesso de administrador de servidor está disponível somente no Tableau Server.
- Caso tenha acesso a somente um site ou a vários sites.

### Administrador de servidor

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Em um servidor de <strong>um único site</strong>, o seletor de site não é exibido e todos os outros menus são iguais.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>Em um ambiente de <strong>vários sites</strong>, os menus à esquerda permitem modificar um site específico ou todos os sites, além de configurar usuários, grupos, agendas, tarefas e configurações do servidor.</p><p>Para acessar as configurações do administrador de servidor que afetam todos os sites, abra o menu do site, clicando na seta perto do nome do site atual, e, em seguida, selecione <span class="uicontrol">Gerenciar todos os sites</span>.</p><p>As guias <span class="uicontrol">Conteúdo</span> e <span class="uicontrol">Grupo</span> são fechadas e o texto do menu do site muda para <span class="uicontrol">Todos os sites</span>, para alertar que o usuário está gerenciando as configurações de todo o servidor e opções como <span class="uicontrol">Status do servidor</span> refletem a exibição em todo o servidor.</p><p>Para retornar aos menus do administrador de site, selecione <span class="uicontrol">Todos os sites</span> e selecione o site que deseja gerenciar.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/pt-br/Img/gs_ms_serveradmin_site.png" alt="Menu de servidor de site único sem seletor de site."> <img src="https://help.tableau.com/current/server-linux/pt-br/Img/gs_ms_srvadmin_manage.png" alt="Menu do site mostrando a opção selecionada para Gerenciar todos os sites."> <img alt="" src="https://help.tableau.com/current/server-linux/pt-br/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Administrador de site

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Se você for um administrador de site do Tableau Cloud ou do Tableau Server, e tiver acesso a vários sites, você terá menus para selecionar qual site gerenciar, e para gerenciar o conteúdo desse site, usuários, grupos, agendas e tarefas, além de monitorar seu status.</p><p>O seletor do site exibe o nome do site atual. Para ir para um site diferente, selecione o menu do site e depois selecione o nome do site.</p><p>Se você tiver acessoa apenas um site, o seletor de site não será exibido, mas todos os outros menus são iguais.</p></td><td><img src="https://help.tableau.com/current/server-linux/pt-br/Img/gs_ms_siteadmin_contentpage.png" alt="Menu de vários sites com seletor de sites para sites acessíveis."></td></tr></tbody></table>

## Tarefas do administrador de servidor

Os administradores de servidor (disponível somente no Tableau Server Enterprise) podem fazer o seguinte:

- Monitorar o status e a atividade do servidor.
- Gerar arquivos de registro.
- Adicionar sites e editar as configurações do site. Somente os administradores de servidor podem adicionar sites ao servidor.
- Adicionar usuários ao servidor e atribuir usuários aos sites.
- Adicionar e gerenciar grupos.
- Adicionar usuários ou remover usuários de [pools de identidade](https://help.tableau.com/current/server-linux/pt-br/identity_pools.htm).

Para gerenciar configurações somente para um determinado site, é necessário navegar até o site antes. Em cada site, você pode fazer o seguinte:

- Conteúdo de administrador: crie projetos, mova conteúdo de um projeto para outro, atribua permissões, altere a propriedade de um recurso de conteúdo, entre outras coisas.
- Gerenciar agendamento para atualizações de extrações e inscrições.
- Monitorar a atividade do site e gravar as métricas de desempenho da pasta de trabalho.
- Gerenciar limites de espaço de armazenamento para conteúdo publicado por usuários.
- Permitir criação na Web.
- Habilitar o histórico de revisões.
- Permitir que os administradores do site adicionem e removam usuários.
- Defina a quantidade máxima de licenças que o site pode consumir para cada tipo de licença (Creator, Explorer, Viewer).
- Permitir que os usuários se inscrevam em pastas de trabalho e exibições, e permitir que os proprietários de conteúdo inscrevam outras pessoas em pastas de trabalho e exibições.
- Habilitar instantâneos off-line para favoritos (somente iOS).

## Tarefas do administrador de sites

Um administrador de site no Tableau Cloud ou no Tableau Server pode executar as seguintes tarefas:

- Conteúdo de administrador: crie projetos, mova conteúdo de um projeto para outro, atribua permissões, altere a propriedade de um recurso de conteúdo, entre outras coisas.
- Visualizar, gerenciar e executar manualmente agendamentos de atualizações de extrações e de assinaturas.
- Adicionar e gerenciar usuários do site (se permitido pelo administrador do servidor; consulte [Referência de configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm)).
- Adicionar e gerenciar grupos.
- Monitorar a atividade do site.