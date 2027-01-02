---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12f1805c04ef0d42d88866713a51f777556a481aaecd9d23ef9e33af8c61a26a
title: Exasol
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_exasolution.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_exasolution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de93aa956919e5ba2e18a1b1e382417cce005cd6e60cb0b96e3f613b69b27f0e
description: Connect Tableau to data in the Exasol platform and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Exasol

Este artigo descreve como conectar o Tableau aos dados armazenados na plataforma Exasol e definir a fonte de dados. O Tableau pode conectar-se à versão 4.2 e posteriores do Exasol.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor ao qual deseja se conectar
- Nome de usuário e senha
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Exasol. Para obter uma lista completa de conexões de dados, selecione Mais em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor ao qual você deseja se conectar.
    2. Insira o nome de usuário e a senha.
    3. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    4. Selecione Fazer logon.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione um esquema ou use a caixa de texto para procurar um pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.