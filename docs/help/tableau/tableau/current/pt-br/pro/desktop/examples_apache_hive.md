---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1884baa18b14674652c4759c7e9b698e45304557fa3409b99df6f3624244d9b6
title: Apache Hive
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd27393b389208bed1bf4d2cf73b695e6ccb7c72ce758d168862fd95b21c9080
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Apache Hive

Este artigo descreve como conectar o Tableau ao Apache Hive de código aberto e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome do servidor que hospeda o banco de dados ao qual deseja se conectar e o número da porta
- Método de autenticação:
    
    - Nenhum
    - Anônimo
    - Simples
    - LDAP
    - Integrado (Kerberos)
- O nome de usuário e a senha dependendo do método de autenticação escolhido
- Modo de transporte
- Banco de dados
- Você está se conectando a um servidor SSL?

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Apache Hive. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do **Servidor** e a **Porta**.
    2. Selecione um método de **Autenticação** e insira um nome de usuário e uma senha, se solicitado.
    3. Selecione um **Modo de transporte**.
    4. (Opcional) Insira um **banco de dados** para conexão.
    5. Defina Usar SSL como True se SSL for necessário.
    6. (Opcional) Especifique o Certificado do servidor SSL em formato PEM completo ou forneça um caminho de arquivo local para o certificado. Se não for especificado, qualquer certificado confiável pela máquina será aceito.
    7. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Banco de dados, selecione um banco de dados.
    3. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.