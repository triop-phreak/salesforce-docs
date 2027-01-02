---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 489a4278f82953d4b39b93f36febc56da5133e0cd22e6ece5d6c0f6413f0ab8e
title: Firebird 3
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e9f8af9458e6c5b0d64601787865f66c2c3060509ffe8ea68e1edb121d32473
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Firebird 3

Este artigo descreve como conectar o Tableau a um banco de dados do Firebird e configurar a fonte de dados.

**Observação:** na versão 2020.1, o conector Firebird 3 substituiu o Firebird. Se estiver usando uma versão anterior do Tableau, acesse a página [Ajuda do Tableau](https://www.tableau.com/pt-br/support/help) e selecione a versão necessária na lista suspensa à esquerda. Em seguida, procure por "Firebird" para encontrar informações sobre esse conector.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Local do banco de dados
- Nome de usuário e senha

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Firebird 3. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda o banco de dados.
    2. Insira o banco de dados ou procure o local do banco de dados.
    3. Insira o nome de usuário e a senha e, em seguida, selecione Entrar.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Selecione uma tabela, arraste-a para a tela e selecione a guia de planilha para começar a análise.

A partir de 2019.2, o conector Firebird não suporta mais conexões SQL personalizadas.

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Atualizar uma extração do Firebird

A partir da versão 10.5, o Tableau alterou o formato das extrações para o formato .hyper. Essa alteração de formato requer que extrações do Firebird sejam abertas e salvas usando uma versão antiga do Tableau, antes que possa ser usada com a versão atual do Tableau ou ser atualizada para o formato .hyper. Ao abrir e salvar a extração do Firebird em uma versão antiga do Tableau, a mesma é atualizada para um formato .tde. Para atualizar uma extração do Firebird, siga as etapas listadas abaixo.

1. Obtenha uma versão mais recente do Tableau Desktop. Para obter uma versão mais recente do Tableau Desktop, acesse a página [Site de downloads alternativos](https://www.tableau.com/pt-br/support/esdalt).
2. Instale a versão mais recente do Tableau Desktop, e use-a para abrir a extração do Firebird.
3. Salve a extração.
4. Abra a extração atualizada do Firebird usando a versão atual do Tableau Desktop. A extração deve funcionar como o esperado.

**Observação:** a partir da versão 10.5, o Tableau usa o formato .hyper. É possível atualizar a extração de um formato .tde para um formato .hyper ao selecionar Dados > Extração > Atualizar. Para obter mais informações, consulte [Atualização de extrações para o formato .hyper](https://help.tableau.com/current/pro/desktop/pt-br/extracting_upgrade.htm). Para versões 2024.3 e posteriores do Tableau, você não pode mais usar ou atualizar arquivos .tde.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.