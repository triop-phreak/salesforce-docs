---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dd7c91ca3b2b14dcabffe04feeef2f9f1485edbf7447e445ed1c31716fec8ea
title: Editar conexões no Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8aa29c919234577ce8a1eabaf62100759fcff8b6f7f9e5acbd449beb5882d4a
description: Edit published data source connection information on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Editar conexões no Tableau Cloud

Os administradores e os proprietários de fonte de dados podem gerenciar as informações de conexão de uma fonte de dados publicada. As informações de conexão descrevem a fonte de dados, seu proprietário e como acessar os dados. É possível incorporar credenciais de bancos de dados na conexão pra permitir que os usuários acessem os dados diretamente ou para habilitar atualizações agendadas para extrações. Como alternativa, é possível definir a conexão para que os usuários sejam solicitados a fazer logon. Também é possível alterar o nome do servidor para dados baseados na nuvem.

O proprietário da fonte de dados ou um administrador de site pode gerenciar essas informações diretamente no site. Por exemplo, você pode atualizar as tags ou alterar o proprietário da fonte de dados sem precisar publicar a fonte de dados novamente.

1. No site que tem a fonte de dados que você deseja modificar, abra a página Explorar e, em seguida, filtre para mostrar Todas as fontes de dados.
    
    ![Explorar fontes de dados filtradas](/tableau/current/pt-br/online/pt-br/Img/connections1.png)
    
    Se houver um grande número de fontes de dados, use filtros para restringir a lista.
    
    ![Opções de filtro](/tableau/current/pt-br/online/pt-br/Img/connection_filter.png)
2. Marque a caixa de seleção ao lado da fonte de dados que você deseja atualizar e, no menu Ações, selecione Editar conexão.
    
    **Observação:** para editar o tipo de conexão de atualizações de extração para agendamentos online para usar o Tableau Cloud em vez do Bridge, consulte [Alterar o tipo de conexão de uma atualização para usar o Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_sync_signout_unlink.htm#use_cloud).
3. Atualize as informações de conexão e clique em Salvar.
    
    Para ver quais conexões permitem o uso de credenciais salvas para atualizar dados, consulte [Atualizar dados usando credenciais salvas](https://help.tableau.com/current/online/pt-br/to_fresh_data_saved_credentials.htm).
    
    **Observação**: o botão Conexão de teste não oferece suporte a conexões Bridge. Como alternativa para testar sua conexão com o botão, considere executar uma atualização manual para testar a conexão. Para obter mais informações sobre como executar uma atualização manual, consulte [Iniciar uma tarefa de atualização manualmente](https://help.tableau.com/current/online/pt-br/to_refresh_extract_manual.htm).
4. Atualize a página Conexões de dados (pressione F5 ou Ctrl+R) para que suas alterações tenham efeito.