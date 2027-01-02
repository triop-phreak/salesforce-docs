---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65b91483d98876cfd01e35489b325ee3ff6ffb575a8e5042da19b0a4b6dbb136
title: Jira
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca28dcec276d7735d73dcb9297d7bb283f70d184e29a6a9ddac7ceb77be58517
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Jira

Este artigo descreve como conectar o Tableau ao Jira e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- URL de endpoint do Jira
- Nome de usuário
- Token ou senha da API

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Jira. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira a **URL** de endpoint do Jira e o **Usuário**.
    2. Selecione um **Esquema de autenticação** e insira o token ou a senha da API necessária.
    3. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte: 
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Banco de dados, selecione o ícone de pesquisa ou insira o nome do esquema na caixa de texto e selecione o ícone de pesquisa e, depois, selecione o esquema.
    3. Na caixa de texto Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.