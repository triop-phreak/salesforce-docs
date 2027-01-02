---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15e5abe54994e52af289bce18194455c5fb549a82835b1e311e1969d89e9afe2
title: Coletar dados com o repositório do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/perf_collect_server_repo.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76a27649f5ad9515f4582b32754285dadbcf6b694cd6f2cc7748135d65dc0ac3
description: Collect performance data from the Tableau Server PostgreSQL repository.
---
[Pular para o conteúdo principal](#main-content)

# Coletar dados com o repositório do Tableau Server

O repositório do Tableau Server é um banco de dados do PostgreSQL que armazena os dados sobre todas as interações do usuário, atualizações de extração e muito mais. É possível habilitar o acesso ao repositório e usar os dados nele para ajudar a analisar e entender o desempenho do Tableau Server.

**Importante:** não modifique diretamente o repositório. Isso pode interromper o Tableau Server. Qualquer modificação do repositório feita pelo cliente tornará sua instalação incompatível com o Tableau.

Procurando o Tableau Server no Windows? Consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server/pt-br/perf_collect_server_repo.htm)

Após conceder acesso ao repositório do Tableau Server, será possível criar exibições com os dados do repositório. As exibições criadas com esses dados são, às vezes, chamadas de exibições administrativas. Além de serem usadas para o monitoramento do desempenho, as exibições administrativas personalizadas podem ser usadas para rastrear a atividade do usuário, da pasta de trabalho e muito mais. Para obter mais informações sobre o tipo de dados que podem ser usados para essas exibições, consulte [Criar exibições administrativas personalizadas](https://help.tableau.com/current/server-linux/pt-br/adminview_postgres.htm) e [Sobre o dicionário de dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/data_dictionary.htm). Como alternativa, se estiver interessado somente nos dados de desempenho, poderá usar as tabelas de banco de dados pré-selecionadas na pasta de trabalho de desempenho de exemplo.

## Habilitar o acesso ao repositório do Tableau Server

Use o Tableau Desktop para conectar-se e consultar o repositório do Tableau Server usando dois usuários internos. O usuário denominado `tableau` tem acesso a várias exibições do banco de dados, que podem ser usadas como parte da criação de suas próprias análises da atividade do Tableau Server. O usuário denominado `readonly` tem acesso a tabelas adicionais do banco de dados, que podem ser usadas para criar exibições e assim gerar análises ainda mais detalhadas, e esse é o usuário que recomendamos que você use.

Antes que uma conexão com o repositório seja possível, é necessário habilitar o acesso do usuário `readonly` ao banco de dados. Use o comando `tsm data-access repository-access enable` para habilitar o acesso ao repositório. Ao habilitar o acesso ao repositório, você também cria uma senha para o usuário `readonly`. Você usará essa senha para acessar o repositório. Além disso, pode ser necessário ter a porta 8060 aberta no nó do repositório para que possa se conectar ao banco de dados.

1. Verifique se a porta 8060 está aberta no computador em que o repositório está instalado. Isso é necessário se você estiver se conectando remotamente.
2. Habilite o acesso ao repositório e crie uma senha para o usuário readonly:
    
    `tsm data-access repository-access enable --repository-username readonly --repository-password <PASSWORD>`
    
    Se sua senha incluir caracteres especiais, pode ser necessário evitá-los ou colocar a senha entre aspas. Consulte a documentação do Linux distro em execução para obter informações sobre como transmitir caracteres especiais no bash shell.
    
    Este comando reiniciará o Tableau Server.
    
    **Observação:** se posteriormente desejar desabilitar o acesso remoto ao repositório do Tableau Server, use o comando `tsm data-access repository-access disable`. O comando desabilita o acesso externo ao repositório. Isso não desabilitará o acesso do host local. Para obter mais informações, consulte [tsm data-access repository-access disable](https://help.tableau.com/current/server-linux/pt-br/cli_data-access.htm#repository-access-disable).

## Conectar-se ao repositório do Tableau Server

Esta seção descreve como se conectar a um conjunto personalizado de tabelas no repositório do Tableau Server. Para obter mais informações sobre as tabelas as quais é possível se conectar, consulte [Sobre o dicionário de dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/data_dictionary.htm).

1. No Tableau Desktop, selecione Dados > Conectar a dados e selecione PostgreSQL como o banco de dados ao qual se conectar.
    
    **Observação**: talvez seja preciso instalar os drivers de banco de dados PostgreSQL. Faça download dos drivers em [www.tableau.com/pt-br/support/drivers](http://www.tableau.com/pt-br/support/drivers).
2. Na caixa de diálogo de conexão do PostgreSQL, insira o nome ou a URL para o Tableau Server na caixa de diálogo Servidor. Caso tenha uma instalação de servidor distribuída, insira o nome ou o endereço IP do nó em que o repositório está hospedado.
    
    Conecte-se usando a porta configurada para o pgsql.port, que é 8060, por padrão.
3. Especifique `workgroup` como o banco de dados ao qual se conectar.
4. Conecte-se usando o usuário e a senha especificados.
5. Clique na opção **Exigir SSL** se você tiver configurado o Tableau Server para usar SSL para se conectar ao repositório. Para obter mais informações, consulte [Configurar Postgres SSL para permitir conexões diretas de clientes](https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm).
6. Clique em Conectar.
    
    ![Uma tela de login do PostgreSQL com campos para servidor, porta, banco de dados, nome de usuário e senha.](/tableau/current/pt-br/server-linux/pt-br/Img/postgres_connection.png)
7. Selecione uma ou mais tabelas para conectar.
    
    O usuário do `tableau` tem acesso a todas as tabelas que começam com um sublinhado ou com `hist_`. Por exemplo, é possível se conectar a `_background_tasks` e `_datasources`. As tabelas `hist_` contêm informações sobre os usuários do servidor que não estão apresentadas atualmente na exibição [Ações por usuário específico](https://help.tableau.com/current/server-linux/pt-br/adminview_user.htm). O usuário `readonly` tem acesso a tabelas adicionais que podem ser usadas para consultar outras informações sobre a utilização do servidor.
    
    ![Uma união de colunas de duas fontes de dados: tipos de eventos históricos e eventos históricos.](/tableau/current/pt-br/server-linux/pt-br/Img/adminview_custom2.png)
8. Clique em Acessar planilha.

## Versão PostgreSQL

Use as etapas a seguir para encontrar a versão do PostgreSQL usada pelo Tableau Server:

1. Faça logon no Tableau Server como um usuário com acesso sudo.
2. Use o comando a seguir para visualizar a versão do PostgreSQL instalado na máquina:
    
    $ postgres --version psql --version

Se o comando acima resultar em um erro, talvez seja necessário localizar o diretório. Use as etapas a seguir para localizar o diretório:

1. $ locate find /opt/tableau –name psql
2. Navegue até o caminho e emita o comando version para encontrar a versão do PostgreSQL:
    
    $ postgres psql --version

Você também pode se conectar ao banco de dados do grupo de trabalho e emitir a seguinte consulta para obter a versão: `select version()`

## Outros artigos nesta seção