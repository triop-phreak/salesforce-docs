---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 411067404eee6438014cccd50592daaa1c5817c254547ca39ec42374d203ab5c
title: Atualizar as informações de conexão do Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_sync_client_settings.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_sync_client_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c7b059946f482e421fdef2a935fbe9619a527e048a11d52165a50963e4804c3
description: Update connection information for Tableau Bridge data sources.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Atualizar as informações de conexão do Bridge

Este tópico descreve como um proprietário de fonte de dados pode atualizar as informações de conexão para uma fonte de dados que se conecta a dados da rede privada.

**Observação:** para obter informações sobre as informações de conexão para conexões virtuais, consulte [Criar uma conexão virtual](https://help.tableau.com/current/online/pt-br/dm_vconn_create_conn.htm).

## Inserir ou atualizar as credenciais de banco de dados

Para que consultas em tempo real e atualizações agendadas sejam executadas como esperado, as fontes de dados que requerem autenticação do usuário devem ter as credenciais do banco de dados inseridas à fonte de dados.

Você pode inserir credenciais de banco de dados para sua fonte de dados de duas maneiras: 1) durante o tempo de publicação do Tableau Desktop ou 2) depois de publicar na guia Conexão da fonte de dados no Tableau Cloud. O procedimento abaixo descreve como inserir credenciais de banco de dados no Tableau Cloud. Para obter mais informações sobre a inserção de credenciais de banco de dados no Tableau Desktop, consulte [Definir credenciais para acessar seus dados publicados](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm).

1. Entre no Tableau Cloud e navegue até a fonte de dados.
2. Na página da fonte de dados, clique na guia Conexões.
3. Marque a caixa de seleção ao lado da conexão, clique no menu Ações e selecione Editar conexão.
4. Na caixa de diálogo Editar conexão, digite as credenciais de banco de dados necessárias para acessar os dados e clique em Salvar.

### Inserir ou atualizar credenciais de banco de dados para agendas do Bridge herdadas

Se você usar as agendas do **Bridge herdado** para atualizar suas fontes de dados, você deve inserir as credenciais do banco de dados nas informações de conexão no cliente Bridge. Essa tarefa deve ser feita mesmo se você inseriu as credenciais do banco de dados no momento da publicação no Tableau Desktop.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. Aponte para a fonte de dados e clique no ícone **Editar** (![](/tableau/current/pt-br/online/pt-br/Img/to_sync_edit_icon.png)) que será exibido.
3. Na caixa de diálogo, digite as credenciais de banco de dados necessárias para acessar os dados e clique em **Salvar**.

## Alterar o caminho do arquivo de uma fonte de dados

Em alguns casos, você pode precisar atualizar o local do arquivo que o cliente faz referência nas seguintes circunstâncias:

- **O local do arquivo de origem foi alterado**
- **A fonte de dados foi publicada de um drive mapeado:** se um cliente que costumava executar atualizações estiver em execução no modo de Serviço e a fonte de dados tiver sido publicada de um drive mapeado, o caminho do arquivo referenciado pelo cliente deve ser atualizado para usar o caminho UNC completo. A conta de serviços do Windows na qual o cliente está sendo executado também deve ter acesso ao local do caminho UNC do arquivo. Recomendamos fortemente que os clientes em execução no modo Aplicativo também faça referência ao caminho UNC para as fontes de dados baseadas em arquivo.

Se você estiver usando agendas de atualização do Bridge, poderá alterar o caminho do arquivo da origem de dados para usar o caminho completo da convenção de nomenclatura universal (UNC) executando as etapas a seguir:

1. Baixar a fonte de dados do Tableau Cloud.
2. Inicie o Tableau Desktop.
3. Abra a fonte de dados ou pasta de trabalho publicada.
4. Navegue até a guia Fonte de dados.
5. Clique com o botão direito no nome da fonte de dados e selecione Editar conexão.
6. Na janela do navegador de arquivos e no campo do caminho do arquivo, digite o caminho UNC para o arquivo. Por exemplo: \\\\server\_name\\datasource.xls.
7. Selecione Servidor > Publicar fonte de dados e publique a fonte de dados.

Você pode confirmar se o caminho UNC é reconhecido para a fonte de dados no Tableau Desktop clicando com o botão direito na fonte de dados e selecionando Propriedades.

### Alterar o caminho do arquivo para (herdado)

Caso a agenda do **Bridge legado** seja usada para atualização, o arquivo está localizado salvo com a fonte de dados.

Você pode usar o procedimento a seguir para alterar o caminho do arquivo da fonte de dados.

1. Abra a bandeja de sistema do Windows e clique no ícone do Bridge para abrir o cliente.
2. Aponte para a fonte de dados e clique no ícone **Editar** (![](/tableau/current/pt-br/online/pt-br/Img/to_sync_edit_icon.png)) que será exibido.
    
    ![Dados da biblioteca com ícones de edição e calendário.](/tableau/current/pt-br/online/pt-br/Img/bridge_client_editpath.png)
3. Na caixa de diálogo, digite as informações de localização do caminho e clique em Salvar.
    
    ![Uma caixa de diálogo com um campo de entrada de caminho de arquivo e opções para salvar ou cancelar.](/tableau/current/pt-br/online/pt-br/Img/bridge_client_filepath.png)

## Use arquivos .tdc para conexões JDBC ou ODBC genéricas

Você pode usar as etapas descritas a seguir para garantir que as personalizações para conexões JDBC ou ODBC genéricas habilitadas por meio de um arquivo Tableau Datasource Customization (TDC) também sejam usadas pelo Bridge.

Etapa 1: personalizar a conexão JDBC ou ODBC genérica

Se você ainda não está familiarizado com o tipo de personalização que pode fazer em suas conexões JDBC e ODBC e como criar um arquivo TDC, consulte [Personalizar e ajustar uma conexão](https://help.tableau.com/current/pro/desktop/pt-br/connect_customize.htm) na Ajuda do Tableau.

Etapa 2: salvar o arquivo TDC no Meu repositório do Tableau Bridge

Para que o Bridge use as personalizações especificadas para conexões ODBC ou JDBC genéricas, você deve salvar o arquivo TDC no local especificado pelo procedimento a seguir. Para atualizar as conexões JDBC ou ODBC por meio de pools de Bridge, esta etapa deve ser executada para todos os clientes no pool.

1. Na máquina em que o cliente está instalado, vá até a página Fontes de dados no Meu repositório do Tableau Bridge.
    
    A localização padrão da pasta é
    
    - Windows: `C:\Users\myuser\Documents\My Tableau Bridge Repository\Datasources`
    - Linux: `/root/Documents/My_Tableau_Bridge_Repository/Datasources/`
2. Coloque o arquivo TDC (.tdc) na pasta Fontes de dados.
3. Saia e reinicie o cliente para que as alterações sejam aplicadas. A maneira de reinicialização do cliente dependerá do modo de execução, Aplicativo ou Serviço.
    
    - Para o modo Aplicativo: no menu do cliente, selecione Sair.
    - Para o modo Serviço: no menu suspenso Modo, selecione Aplicativo; em seguida, no em seguida menu do cliente, selecione Sair.
4. Repita as etapas 1-3 para todos os clientes no pool.

**Observações:**

- Para obter mais informações sobre como criar e personalizar um arquivo TDC, consulte o tópico de ajuda do Tableau Desktop, [Personalizar e ajustar uma conexão.](https://help.tableau.com/current/pro/desktop/pt-br/connect_customize.htm)
- Depois de salvar o arquivo TDC no local necessário, as personalizações são aplicadas a todas as conexões JDBC ou ODBC genéricas para os mesmos dados subjacentes.
- Para validar se o arquivo TDC está sendo usado, você pode revisar os arquivos de registro do cliente (por exemplo, C:\\Users\\jsmith\\Documents\\My Tableau Bridge Repository\\Logs) para uma das seguintes entradas de registro:
    
    - `Found matching TDC`
    - `Applying customization for genericjdbc` ou `Applying customization for genericodbc`

## Alterar o tipo de conexão

Uma fonte de dados pode usar um dos dois tipos de conexão: em tempo real ou extração. O tipo de conexão determina a frequência em que o conteúdo pode ser atualizado para refletir as alterações nos dados subjacentes. Dependendo dos dados que estão sendo conectados, algumas fontes de dados podem ter conexões em tempo real ou extração, mas outras fontes de dados só podem ter conexões de extração. Para obter mais informações, consulte [Conectividade com o Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm).

Para alterar o tipo de conexão de uma fonte de dados incorporada de uma pasta de trabalho, consulte [Editando a fonte de dados](https://help.tableau.com/v0.0/online/en-us/to_bridge_eds.htm#editing-the-data-source).

## Conexões de reparo

Ocasionalmente, algo faz com que uma ou mais conexões parem de funcionar normalmente. Quando isso acontece, um alerta é exibido no cliente e geralmente fornece informações que possam o direcionar até a causa do problema. No entanto, se o alerta não puder fornecer nenhuma informação de solução de problemas e seu cliente estiver em execução no modo de Serviço, você pode usar a opção Reparar para tentar redefinir as conexões.

1. Na bandeja do sistema do Windows, clique com o botão direito do mouse no ícone do Bridge.
2. No menu suspenso, selecione Reparar. Essa opção interrompe e reinicia o serviço, o que pode ser suficiente para solucionar o problema.