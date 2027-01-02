---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aba204050e17eaf83eba2ea20ad4fbe730206bd7c9451b56a0e3213e015db628
title: Conector PostgreSQL - Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 537e7555b66c37337881909a558a91b8f35b01128e859a982a2f65376bf16bbe
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# PostgreSQL

Este artigo descreve como conectar o Tableau a um banco de dados do PostgreSQL e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Nome do banco de dados
- Método de autenticação: autenticação integrada ou nome de usuário e senha
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione PostgreSQL. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda o banco de dados ao qual deseja se conectar.
    2. Insira o nome do banco de dados.
    3. Selecione como você deseja se conectar ao servidor. Especifique se é para usar a Autenticação integrada ou Nome de usuário e senha. Se o servidor estiver protegido , por senha, e você não estiver em um ambiente do Kerberos, digite seu nome de usuário e senha.
        
        **Observação:** se estiver usando um Mac e este que não anexado corretamente a um domínio, o Mac não reconhecerá que o Kerberos está sendo usado no domínio e a lista suspensa Autenticação não está disponível.
        
        Marque a caixa de seleção SSL exigido ao se conectar a um servidor SSL.
    4. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    5. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
        
        A partir da versão de 2019.2 do Tableau, é possível se conectar a colunas espaciais. Para obter mais informações, consulte [Conectar a dados espaciais em um banco de dados](https://help.tableau.com/current/pro/desktop/pt-br/maps_spatial_sql.htm).
    3. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

**Observação:** não recomendamos o uso de [pgBouncer,](https://www.pgbouncer.org/config.html) pois o Tableau depende de conexões stateful. Se você deve usar o pgBouncer com o Tableau, precisa configurá-lo da seguinte maneira.

server\_reset\_query=DISCARD ALL (o padrão)

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.