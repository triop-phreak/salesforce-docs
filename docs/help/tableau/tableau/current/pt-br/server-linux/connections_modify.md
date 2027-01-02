---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42943dfa1ec6c57b721063929b55a892a8ed7ce6a2fa2223b169bb1fb909c4c2
title: Editar conexões no Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/connections_modify.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c07acf5e66555d5e76b1f5ec11d17b8db49899bd333f6514283e188ffe05cd15
description: Edit published data source connection details like server, port, and credentials on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Editar conexões no Tableau Server

Os administradores e os proprietários de fonte de dados podem gerenciar as informações que descrevem como uma fonte de dados publicada se conecta aos dados subjacentes. Essas informações incluem o nome ou o endereço do servidor do banco de dados, a porta do servidor, o nome de usuário e se a senha está ou não incluída na conexão.

**Observação:** a capacidade de editar as conexões é determinada principalmente pela sua função do site, em vez de suas permissões na fonte de dados. Para editar as conexões, a função no site deve ser Administrador do servidor, Administrador de site ou Creator. Se a sua função for Creator, é necessário que seja também o proprietário da fonte de dados.

1. Faça logon no site que tem as fontes de dados que você deseja modificar e, na guia Conteúdo, selecione Explorar > Fontes de dados.
2. Selecione o nome da fonte de dados com a conexão que deseja atualizar.
    
    Mostre filtros para procurar pela fonte de dados ou diminua o escopo da lista de fontes de dados. Os valores digitados nos campos Nome do servidor e Nome de usuário do banco de dados são tratados como expressões regulares.
3. Na exibição Conexões, selecione o menu Ações (…) da fonte de dados, em seguida, selecione Editar conexão.
    
    ![Lista de conexões de fonte de dados com um menu suspenso expandido para mostrar a opção Editar conexão.](/tableau/current/pt-br/server-linux/pt-br/Img/ds_connect3.png)
    
    Para editar várias fontes de dados, selecione as fontes de dados que deseja editar e, em seguida, clique no menu Ações e Editar conexão.
4. Atualize as informações de conexão.
    
    Para Nome do servidor, se deseja usar o endereço IP, certifique-se de que o banco de dados ou o driver suporte esse tipo de conexão. Se não suportar, insira o nome do servidor de banco de dados.
    
    Consulte também [Tipos de autenticação para os dados do Google, Salesforce e WDC](#google-sfdc-auth) posteriormente neste tópico.
    
    ![Caixa de diálogo Editar conexão com opções para editar o nome do servidor, a porta do servidor, o nome de usuário e a senha da conexão de dados selecionada.](/tableau/current/pt-br/server-linux/pt-br/Img/ds_connect4.png)
    
    **Observação:** o botão Conexão de teste está desabilitado nas versões 2021.4 e posteriores quando Solicitar senha ao usuário, se necessário é selecionado.
5. Clique em Salvar.
6. Atualize a página do navegador para que suas alterações entrem em vigor.

## Tipos de autenticação para os dados do Google, Salesforce e WDC

Google BigQuery, Google Analytics, Salesforce.com e muitas conexões do conector de dados da web (WDC) usam o padrão de autenticação OAuth, que usa tokens de acesso seguros em vez de credenciais brutas de nome de usuário e senha. Com OAuth, as credenciais de banco de dados não precisam ser armazenadas no Tableau, e todos os usuários se conectam por esse token de acesso, incluindo os usuários do Tableau Desktop que desejam criar ou editar pastas de trabalho que se conectam à fonte de dados.

As seções a seguir descrevem as opções de conexão do Salesforce. As opções do conector de dados da Web variam, mas todas requerem que a conexão seja estabelecida usando o formulário de logon do provedor na Web para determinar o token de acesso.

### Opções de autenticação do Google

Ao editar as conexões do Google BigQuery ou Google Analytics, selecione uma das seguintes opções na caixa de diálogo Editar conexão:

- Selecione Inserir credenciais do Google BigQuery (ou do Google Analytics) na conexão para se autenticar usando uma conta designada. Em seguida, escolha uma conta existente na lista ou selecione autenticar conta agora... para adicionar uma nova.
    
    Quando você adiciona uma nova conta, a página de logon do Google é exibida. Depois que você fornecer suas credenciais de banco de dados, o Google solicita que você confirme o acesso do Tableau aos dados. Quando você clica em Aceitar, o Google retorna um token de acesso a ser usado na conexão com os dados.
    
    **Observação**: Se você criar extrações de sua fonte de dados do Google, selecione essa primeira opção para poder programar tarefas de atualização.
- Selecione Solicitar credenciais do Google BigQuery/Analytics ao usuário para exigir que os usuários se conectem usando seus próprios tokens de acesso individuais ou façam logon sempre que se conectarem.

### Opções de autenticação do Salesforce.com

**Observação:** isso só se aplica se o Tableau Server estiver configurado para usar credenciais salvas para Salesforce com o OAuth. Se o servidor não estiver configurado para isso, use o processo padrão acima para modificar conexões. Para obter mais informações sobre a configuração do Tableau Server para usar credenciais salvas com o OAuth, consulte [Alterar o OAuth do Salesforce.com para credenciais salvas](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm).

Ao editar conexões do Salesforce.com, é possível selecionar qualquer uma das seguintes opções na caixa de diálogo Editar conexão:

- Selecione Nome de usuário e senha do Salesforce inseridos na conexão para usar um método de autenticação tradicional.
- Selecione Credenciais do Salesforce inseridas na conexão para usar uma conexão OAuth e agendar tarefas de atualização e, em seguida, selecione uma conta existente na lista ou clique em Adicionar uma conta do Salesforce para adicionar uma nova.
    
    Quando você adicionar uma nova conta, a página de logon do Salesforce.com será exibida. Depois de fornecer suas credenciais de bancos de dados, o Salesforce.com solicita que você confirme o acesso do Tableau aos dados. Quando você permite o acesso ao Tableau, o Salesforce.com cria um token de acesso com o qual se conecta aos dados.
    
    ![Configurações para editar uma conexão de dados selecionada e inserir credenciais de autenticação.](/tableau/current/pt-br/server-linux/pt-br/Img/connections7a.png)
- Selecione Nenhuma autenticação do Salesforce para exigir que os usuários façam logon no Salesforce.com sempre que se conectarem. (Esta opção não permite agendar atualizações de extrações.)

## Monitorar andamento

Quando você salva as alterações na caixa de diálogo Editar conexão, ela mostra o progresso. Se você fechar a caixa de diálogo, as modificações continuarão sendo executadas em segundo plano até serem concluídas. Tableau Server fará o maior número de alterações possível. Todas as falhas serão ignoradas, mas não impedirão outras alterações. Por exemplo, se você tentar alterar o nome do servidor e adicionar uma senha a várias conexões, os nomes de servidor serão alterados e as senhas nas pastas de trabalho também. No entanto, como não é possível adicionar uma senha a uma fonte de dados, as senhas para as fontes de dados não serão alteradas.

Para obter informações sobre como verificar o progresso dessas tarefas, consulte [Tarefas em segundo plano para extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd.htm).