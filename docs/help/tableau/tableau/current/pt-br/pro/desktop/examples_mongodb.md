---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fcd6ff56f9c08241a1148e376697212048d400250a38aa70a31cd66fd43520d
title: Conector MongoDB BI (obsoleto)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67b7fa58498065564b92f8599a8badd50b83e884128e0fe1af1552c351cae9f6
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Conector MongoDB BI (obsoleto)

Este artigo descreve como conectar o Tableau aos dados do MongoDB Business Intelligence (BI) e como configurar a fonte de dados.

> [!WARNING]
> 
> **Aviso:** o conector MongoDB BI está obsoleto desde a versão 2025.3. Você pode usar o conector até que ele seja descontinuado. Depois que o conector for descontinuado, ele será removido da interface de usuário do Tableau e todas as fontes de dados que usam o conector não funcionarão mais conforme o esperado. O conector obsoleto será desativado 1–2 versões depois de ser descontinuado.

**Observação:** no lugar desse conector, use o novo [conector SQL MongoDB no Tableau Exchange](https://exchange.tableau.com/products/1080 "Link para informações sobre o conector MongoDB no Tableau Exchange").

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Nome de usuário e senha, se a autenticação do MongoDB estiver habilitada
- Nome do banco de dados associado às credenciais do usuário, se a autenticação do MongoDB estiver habilitada
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

Você deve instalar e executar o conector do MongoDB para BI, versão 2.1 ou posterior, antes de conectar o Tableau aos dados do MongoDB BI.

Para conseguir o conector MongoDB para BI, faça logon no site do MongoDB e [baixe o conector](https://www.mongodb.com/try/download/bi-connector). Siga as instruções de [Instalação](https://www.mongodb.com/docs/bi-connector/current/installation) no site do MongoDB.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Conector BI do MongoDB. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor.
    2. Se a autenticação do MongoDB estiver habilitada, insira o nome de usuário, com o nome do banco de dados associado, e a senha. Para obter informações sobre o formato correto a ser usado, consulte [Opções de logon](#Sign-in). Se a autenticação do MongoDB não estiver habilitada, vá para a etapa c.
        
        Marque a caixa de seleção Exigir SSL para conectar-se a um servidor SSL. Para obter mais informações sobre a conexão de SSL no MongoDB, consulte [Conexão do Tableau no MongoDB](https://www.mongodb.com/tableau?jmp=tbl) no site do MongoDB.
    3. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    4. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Selecione a guia de planilha para iniciar a sua análise.

## Opções de logon

As contas de usuário no MongoDB estão associadas a bancos de dados lógicos específicos no MongoDB. Então, quando os usuários fazem logon no MongoDB, eles precisam especificar o nome do banco de dados associado às credenciais do usuário. Isso é feito ao passar opções especiais na cadeia de caracteres de nome de usuário. Por exemplo, se o usuário `henrywilson` estiver associado ao banco de dados `example` , ele insere o seguinte no campo Nome de usuário:

`henrywilson?source=example`

É possível usar a opção `mechanism` para definir o mecanismo de autenticação caso queira usar um diferente do padrão, SCRAM-SHA-1. Por exemplo, se o usuário `henrywilson` quiser se conectar ao banco de dados `example` usando desafio/resposta como o mecanismo de autenticação, ele deve inserir o seguinte no campo Nome de usuário:

`henrywilson?source=example,mechanism=MONGODB-CR`

Para obter mais informações sobre as opções de autenticação, consulte o site do [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.