---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d81f22c4cf5592bec75840a3097841943da6fa6e8987ccbeb44e5f5073aacda
title: IBM DB2
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e37fb0d9ec75e082887816cb8224856d5a8193b8042f87814de83c6d16a52c75
description: Este artigo descreve como conectar o Tableau a um banco de dados do IBM DB2 e configurar a fonte de dados
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# IBM DB2

Este artigo descreve como conectar o Tableau a um banco de dados do IBM DB2 e configurar a fonte de dados. Você também pode usar este conector para conexão com um banco de dados IBM DB2 for z/OS. Consulte as [Especificações técnicas](http://www.tableau.com/pt-br/products/techspecs) para confirmar quais bancos de dados DB2 são suportados.

**Observação:** o Tableau oferece suporte a todas as versões de plataformas de sistema operacional IBM, exceto a série "i".

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome do servidor que hospeda o banco de dados ao qual deseja se conectar (nome do host) e o número da porta.
- Nome do banco de dados
- Nome de usuário (ID do usuário) e senha
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

Use este conector com o Tableau Desktop em um computador com Windows.

### Configurações de porta

O número da porta depende do tipo de servidor ao qual a conexão está sendo realizada e se o usuário está se conectando a uma porta criptografada. Em geral, use 50.000 para uma porta não criptografada e 60.000 para uma porta criptografada. Talvez seu servidor esteja configurado para usar uma porta não padrão. Contate seu administrador caso não saiba à qual porta deve se conectar.

### Requisitos do SSL

Este conector permite a conexão com o servidor usando a autenticação de SSL. Caso trabalhe em um ambiente de SSL, é provável que o computador já esteja configurado para suportar o SSL. Se tiver problemas para realizar uma conexão de SSL com o Tableau, certifique-se de que o seguinte software da IBM esteja instalado no computador:

- IBM Data Server Runtime Client v10.5fp3 ou superior

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione IBM DB2. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda o banco de dados (o nome do host), o número da porta e o nome do banco de dados ao qual você deseja se conectar.
    2. Insira seu nome de usuário (ID do usuário) e senha.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
    3. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    4. Selecione Fazer logon.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione um esquema ou use a caixa de texto para procurar um pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

**Observação:** o Tableau não suporta o tipo de dados DECFLOAT.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

[Conexão do Tableau a um banco de dados Db2](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - revise as instruções de conexão no site da IBM.