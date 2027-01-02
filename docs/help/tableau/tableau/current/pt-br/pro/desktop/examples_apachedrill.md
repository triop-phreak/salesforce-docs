---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c59ec5efffee8972bb9a9fccb89a0ed44408f565c39f49eb96103926b780613e
title: Apache Drill
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19d26beffb24900a25f74ada4090b86a0595cf6aebff0b489f07bd04095caa96
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Apache Drill

Este artigo descreve como conectar o Tableau aos dados do Anaplan e como configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Tipo de conexão:
    
    - Direta: nome do servidor
    - Zookeeper: ID do quórum e do cluster
- Autenticação:
    
    - Nenhuma autenticação
    - Nome de usuário e senha

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Apache Drill. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Selecione o método de Conexão:
        
        - Direta - Insira o Nome do servidor.
        - Zookeeper - Insira a ID do Quorum e do Cluster.
    2. Selecione o método de Autenticação:
        
        - Sem autenticação
        - Nome de usuário se senha - Insira o nome de usuário e a senha.
    3. Selecione Fazer logon.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Esquema, selecione o desejado da lista suspensa.
    3. Em Tabela, selecione uma tabela e arraste-a até a tela.
        
        Para obter informações sobre a conexão com mais de uma tabela, consulte [Unir colunas de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm).
    4. Selecione a guia de planilha para iniciar a sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.