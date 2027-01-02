---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 829d97763279fe553aa04ed4cc1ce18cfae0e24a2925cf1084a882988bec552f
title: Solução de problemas no logon no servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sign_in_server_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sign_in_server_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfb5b8e394c163bfb764aa28e44a795748a38d3fa527e01dce7dbc56ebeaee3d
description: Troubleshoot sign-in problems for TSM and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Solução de problemas no logon no servidor

Há diversas opções de logon entre o Tableau Services Manager (TSM) e o Tableau Server.

- **TSM** — Se não for possível entrar no TSM, certifique-se de que está usando as credenciais de um usuário com direitos de administrador no computador onde o TSM está instalado. Esse usuário também pode ou não ser um administrador do Tableau Server. Isso é verdadeiro caso esteja fazendo logon na interface do usuário na Web ou no CLI. Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
- **Tableau Server**: —
    
    - Administradores: se você estiver fazendo logon no Tableau Server como um administrador, será necessário usar as credenciais de um usuário com função de administrador no Tableau Server. Você cria o administrador inicial ao instalar o Tableau pela primeira vez, mas pode adicionar outros usuários com administradores depois que o Tableau estiver instalado e em execução. Para obter mais informações, consulte [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm).
    - Usuários não administrativos: se você estiver fazendo logon no Tableau Server como um usuário, será necessário usar as credenciais de um usuário que tenha sido adicionado no Tableau Server. Para obter mais informações, consulte [Fazer logon no Tableau Server ou Tableau Cloud](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm).
        
        **Observação:** se os usuários com credenciais válidas não puderem fazer logon no Tableau Server, certifique-se de que não adicionou um nó sem aplicar as alterações pendentes. Caso tenha um novo nó pendente, não será possível fazer logon no Tableau Server.

## Cenários de solução de problemas