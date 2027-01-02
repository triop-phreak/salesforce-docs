---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8808ddd41f404665f6beaf064a0a4fb7311d7cb8c1ee8ca41cc7c2f25b2d6b9e
title: Virtualização de dados TIBCO
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a54d39ffbc15ba343289f073fc5c3f2477faa109950492431ed32cf217b5671
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Virtualização de dados TIBCO

Este artigo descreve como conectar o Tableau a um banco de dados virtual da Virtualização de dados da TIBCO (chamado anteriormente de Cisco Information Server) e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual você deseja se conectar
- (Opcional) Nome de domínio
- Nome da fonte de dados
- Método de autenticação: autenticação do Windows, Kerberos ou nome de usuário e senha
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

Use este conector com o Tableau Desktop em um computador com Windows.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Virtualização de dados da TIBCO. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda os dados ao qual deseja se conectar.
    2. (Opcional) Insira o nome do domínio.
    3. Insira o nome da Fonte de dados à qual deseja se conectar.
    4. Selecione como você deseja se conectar ao servidor. Especifique o que deve ser usado: a autenticação do Windows, o Kerberos ou um nome de usuário e senha.
        
        Marque a caixa de seleção Exigir SSL para conectar-se a um servidor SSL.
    5. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    6. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Catálogo, insira o nome do catálogo na caixa de texto ou o catálogo na lista.
    3. Na lista suspensa Esquema, insira o nome do esquema na caixa de texto ou selecione o esquema na lista.
    4. Em Tabela, insira o nome da tabela na caixa de texto ou selecione a tabela na lista.
    5. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.