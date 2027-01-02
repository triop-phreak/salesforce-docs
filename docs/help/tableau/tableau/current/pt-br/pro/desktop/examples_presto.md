---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1a48323077bd6792a56645e440993e0997cdda3d40ab3a5d9a97b8549fe98af
title: Presto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a2fd69281ff65966ec17dd0221ce942a789e883edfe6373800acb240735bbc8
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Presto

Este artigo descreve como conectar o Tableau a um banco de dados do Presto e configurar a fonte de dados.

O Tableau conecta-se ao Presto 141t do Teradata e ao Presto em instâncias locais e do Amazon EMR Presto para a versão 0.148.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Catálogo
- Método de autenticação:
    
    - Username
    - LDAP
        
        Observação: a autenticação LDAP está disponível a partir da versão 10.3.2 do Tableau Desktop.
- Credenciais de entrada. Suas escolhas dependem do método de autenticação escolhido e podem incluir o seguinte:
    
    - Nome de usuário
    - Senha
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

**Observação:** se você estiver se conectando ao PrestoDB, baixe o driver apropriado na página do PrestoDB. Se você estiver se conectando ao Trino (anteriormente PrestoSQL), baixe o driver apropriado na página do Trino. O driver Trino funciona apenas nas versões do Tableau 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 e superior.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Presto. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Digite o nome do servidor ao qual você deseja se conectar.
    2. Insira o nome do catálogo.
    3. Selecione o método de autenticação: Nome de usuário ou LDAP e insira as credenciais solicitadas.
        
        Marque a caixa de seleção Exigir SSL para conectar-se a um servidor SSL.
    4. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    5. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione o ícone de pesquisa ou insira o nome do esquema na caixa de texto e selecione o ícone de pesquisa e, em seguida, o esquema.
    3. Na caixa de texto Tabela, selecione o ícone de pesquisa ou insira o nome da tabela e selecione o ícone de pesquisa e, depois, selecione a tabela.
    4. Arraste a tabela para a tela e clique na guia da planilha para iniciar sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [SSL unidirecional para conexões JDBC](https://help.tableau.com/current/pro/desktop/pt-br/jdbc_ssl_config.htm) - Configure a confiança para um certificado CA autoassinado ou assinado, quando você usar SSL unidirecional com um conector JDBC.