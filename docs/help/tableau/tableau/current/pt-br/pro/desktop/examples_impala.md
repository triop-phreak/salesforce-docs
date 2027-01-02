---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b1e4957985fdf495560d4b01c00df5079a33a7007ca5605139229799955df00
title: Impala
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0bc596559899f1bfb4de2c22dc31716a16ae1337f8f75e903cea622fca2ae76
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Impala

Este artigo descreve como conectar o Tableau a um banco de dados do Impala e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome e porta do servidor que hospeda o banco de dados ao qual deseja se conectar
- Método de autenticação:
    
    - Sem autenticação
    - Kerberos
    - Nome de usuário
    - Nome de usuário e senha
    - OAuth 2.0/OIDC
- Tipo de transporte (somente autenticação de Username e Senha): 
    
    - Binário
    - SASL
- As credenciais de logon dependem do método de autenticação escolhido e podem incluir o seguinte:
    
    - Nome de usuário
    - Senha
    - Escopo
    - FQDN do host
    - Nome do serviço
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

Observação: certifique-se de utilizar os drivers mais recentes disponíveis. Para obter os drivers mais recentes, consulte [Impala](http://www.tableau.com/pt-br/support/drivers) na página Download do driver.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Impala. Para obter uma lista completa de conexões de dados, selecione Mais, em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Digite o nome do servidor que hospeda o banco de dados e o número da porta a ser usada. A porta 21050 é o padrão.
    2. Na lista suspensa **Autenticação**, selecione o método de autenticação a ser usado:
        
        - Selecione **Nenhuma autenticação** se o servidor não exigir credenciais para acesso
        - Selecione **Kerberos** se o seu ambiente precisa do Kerberos
        - Selecione **Nome de usuário** se o servidor exigir somente um nome de usuário
        - Selecione **Nome de usuário e senha** se o servidor estiver protegido por senha
        - Selecione **Entrar usando OAuth** para usar OAuth 2.0/OIDC e federar a identidade de um IdP externo para o Impala e selecionar o **Provedor OAuth** que você configurou. Para obter mais informações sobre como configurar isso, consulte [Configurar OAuth externos para Impala](https://help.tableau.com/current/pro/desktop/pt-br/config_oauth_impala.htm).
    3. Insira as informações solicitadas. As informações solicitadas dependem do método de autenticação escolhido.
    4. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    5. Selecione Fazer logon.
        
        Selecione a opção Exigir SSL quando se conectar a um servidor SSL.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte: 
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione o ícone de pesquisa ou insira o nome do esquema na caixa de texto e selecione o ícone de pesquisa e, depois, selecione o esquema.
    3. Na caixa de texto Tabela, selecione o ícone de pesquisa ou insira o nome da tabela e selecione o ícone de pesquisa e, depois, selecione a tabela.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).
        
        **Observação:** este tipo de banco de dados só é compatível com operações de união do tipo igual (=).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

## Outros artigos nesta seção