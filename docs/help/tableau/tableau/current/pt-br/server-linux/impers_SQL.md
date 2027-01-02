---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6ef2819c8124cc110beee258526c26f5f512622e94e3ea86d8395803a6c6cd6
title: Representação com credenciais SQL inseridas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e49c94f870cb3ececc6fc554471f94bb051c6b4435d86cf7f4699fb8c0f0b61
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Pular para o conteúdo principal](#main-content)

# Representação com credenciais SQL inseridas

Também é possível executar a representação tendo a pessoa que publica uma exibição inserindo suas respectivas credenciais de conta do SQL Server na exibição. O Tableau Server pode ser executado sob qualquer tipo de conta, mas ele usará essas credenciais, fornecidas pelo editor, para se conectar ao banco de dados.

Essa pode ser a escolha certa para seu site se a conta que manipula a representação não puder ser uma conta do Active Directory (AD) e se você se sentir à vontade fornecendo aos editores da pasta de trabalho uma conta com um nível de permissão potencialmente alto no SQL Server.

**Observação:**

Para usar essa abordagem, as [Credenciais inseridas](https://help.tableau.com/current/server-linux/pt-br/maintenance_set.htm) devem ser habilitadas na página Configurações do servidor no Tableau Server:

![Uma caixa de seleção para habilitar credenciais inseridas.](/tableau/current/pt-br/server-linux/pt-br/Img/embedded.png)

Para representar com a conta do SQL do publicador da pasta de trabalho:

1. No Tableau Desktop, crie uma pasta de trabalho. Ao criar a conexão de dados, selecione Use um nome de usuário e uma senha específicos para a conexão ativa da pasta de trabalho com um banco de dados do SQL Server:
    
    ![Janela de configuração de conexão do SQL Server com a opção de fazer logon no servidor usando um nome de usuário e senha específicos selecionados.](/tableau/current/pt-br/server-linux/pt-br/Img/impers_SQL_sql.png)
2. Publique a pasta de trabalho no Tableau Server (Servidor > Publicar pasta de trabalho).
3. Na caixa de diálogo Publicar, clique em Autenticação e, na caixa de diálogo Autenticação, selecione Representar por meio da senha inserida na lista suspensa:
    
    ![Caixa de diálogo de autenticação com a opção “Representar por meio de senha inserida” circulada.](/tableau/current/pt-br/server-linux/pt-br/Img/impers_sql_publish.png)
4. Clique em OK.
5. Teste a conexão entrando no Tableau Server como um usuário. Ao clicar em uma exibição, você não deve ser solicitado a fornecer credenciais de banco de dados e deve ver apenas os dados que o usuário está autorizado a ver.