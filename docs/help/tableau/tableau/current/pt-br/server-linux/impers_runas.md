---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c00e625605ce0a8cad0feeab1e5ca525a5deb9173aaadc2173b77cba0a86ea3f
title: Representação com uma conta de serviço Run As
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 913c2f6f7840c7b7ac80325d525e1b0922e117d7a6fdf5d55f6c77753d43cdc8
description: Configure SQL Server impersonation using a Run As service account.
---
[Pular para o conteúdo principal](#main-content)

# Representação com uma conta de serviço Run As

A representação por meio de uma conta de serviço Run As é a maneira recomendada de executar a representação. A conta de serviço Run As é uma conta de usuário do Active Directory que o serviço do Tableau Server pode executar na máquina que o hospeda. Essa mesma conta deve ter a permissão IMPERSONATE para as contas de usuário do banco de dados no SQL Server. Do ponto de vista de segurança de dados, usar a conta de serviço Run As do Tableau Server para representação fornece ao administrador mais controle.

Para configurar a representação com uma conta de usuário Run As:

1. [Habilitar o acesso à conta de serviço do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_runas_linux.htm).
2. Crie uma pasta de trabalho no Tableau Desktop. Ao criar a conexão de dados, selecione Use a segurança integrada do Windows NT para a conexão ativa da pasta de trabalho com um banco de dados do SQL Server.
    
    ![Janela de configuração de conexão do SQL Server com a opção de fazer logon no servidor usando a segurança integrada do Windows NT selecionada.](/tableau/current/pt-br/server-linux/pt-br/Img/impers_runas_nt.png)
3. No Tableau Desktop, publique a pasta de trabalho no Tableau Server (Servidor > Publicar pasta de trabalho).
4. Na caixa de diálogo Publicar, clique em Autenticação e, na caixa de diálogo Autenticação, selecione Representar por meio da conta Run As do servidor na lista suspensa:
    
    ![Caixa de diálogo de autenticação com a opção “Representar via conta Executar como do servidor” circulada.](/tableau/current/pt-br/server-linux/pt-br/Img/impers_runas_publish.png)
5. Clique em OK.
6. Teste a conexão entrando no Tableau Server como um usuário. Ao clicar em uma exibição, você não deve ser solicitado a fornecer credenciais de banco de dados e deve ver apenas os dados que o usuário está autorizado a ver.