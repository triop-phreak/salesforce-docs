---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a257c201275c6ed722f8aa6c606bd631ffbbe1c713f079ed8b6dd77ea31ebe0
title: Representação com uma conta de serviço Run As
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db46c07e0cac684b5384e385c1cca59835c44625fb3a03e2fb94201f63522989
description: Configure SQL Server impersonation using a Run As service account.
---
[Pular para o conteúdo principal](#main-content)

# Representação com uma conta de serviço Run As

A representação por meio de uma conta de serviço Run As é a maneira recomendada de executar a representação. A conta de serviço Run As é uma conta de usuário do Active Directory que o serviço do Tableau Server pode executar na máquina que o hospeda (consulte [Conta de serviço Run As](https://help.tableau.com/v0.0/server/pt-br/runas.htm)). Essa mesma conta deve ter a permissão IMPERSONATE para as contas de usuário do banco de dados no SQL Server. Do ponto de vista de segurança de dados, usar a conta de serviço Run As do Tableau Server para representação fornece ao administrador mais controle.

Para configurar a representação com uma conta de usuário Run As:

1. Ao configurar o Tableau Server durante a instalação, selecione Active Directory como o armazenamento de identidade e especifique a conta de usuário com a permissão IMPERSONATE (REPRESENTAÇÃO) como a conta de serviço Run As. Consulte [Configurar as definições do nó inicial](https://help.tableau.com/v0.0/server/pt-br/config_general.htm).
    
    Se você instalou o Tableau Server com o repositório de identidades configurado para usar o Active Directory, poderá definir a conta de serviço Run As após a instalação. Consulte [Alterar a conta de serviço Run As](https://help.tableau.com/v0.0/server/pt-br/runas_acct.htm).
2. Crie uma pasta de trabalho no Tableau Desktop. Ao criar a conexão de dados, selecione Use a segurança integrada do Windows NT para a conexão ativa da pasta de trabalho com um banco de dados do SQL Server.
    
    ![Janela de configuração de conexão do SQL Server com a opção de fazer logon no servidor usando a segurança integrada do Windows NT selecionada.](/tableau/next/pt-br/server/pt-br/Img/impers_runas_nt.png)
3. No Tableau Desktop, publique a pasta de trabalho no Tableau Server (Servidor > Publicar pasta de trabalho).
4. Na caixa de diálogo Publicar, clique em Autenticação e, na caixa de diálogo Autenticação, selecione Representar por meio da conta Run As do servidor na lista suspensa:
    
    ![Caixa de diálogo de autenticação com a opção “Representar via conta Executar como do servidor” circulada.](/tableau/next/pt-br/server/pt-br/Img/impers_runas_publish.png)
5. Clique em OK.
6. Teste a conexão entrando no Tableau Server como um usuário. Ao clicar em uma exibição, você não deve ser solicitado a fornecer credenciais de banco de dados e deve ver apenas os dados que o usuário está autorizado a ver.