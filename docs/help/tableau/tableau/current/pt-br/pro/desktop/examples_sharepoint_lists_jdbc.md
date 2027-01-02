---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c02fb2f369c5dfa67f1b93c01379a7c8ecbf491ae3634ae92be2d766d61a7382
title: Listas do SharePoint (JDBC)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_sharepoint_lists_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_sharepoint_lists_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0670f097ff351caaa878fddd2ee2683918cf3937fd91c620d0ac1e02dc54d99
description: Connect Tableau to the SharePoint Lists (JDBC) driver and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Listas do SharePoint (JDBC)

Este documento descreve como conectar o Tableau às listas do driver do SharePoint (JDBC) e configurar a fonte de dados.

**Observação:** o conector JDBC de listas do SharePoint requer o Tableau 2022.3 ou posterior e o driver JDBC de listas do SharePoint.

## Preparação para conectar

Antes de começar, colete estas informações de conexão:

- A URL do site SharePoint que contém as listas as quais você deseja se conectar
- A edição do servidor do SharePoint: no local ou no SharePoint Online
- O método de autenticação: Azure AD, SSO de terceiros ou autenticação integrada
- O nome de usuário ou endereço de e-mail, senha e (opcionalmente) domínio SSO, se necessário

### Permissões de API obrigatórias

no SharePoint, conceda ao Tableau as seguintes permissões de interface de programação de aplicativos (API):

- profile
- openid
- email
- AllSites.Manage
- offline\_access
- User.Read

### Uso de um cliente OAuth personalizado

A Tableau recomenda que você configure um cliente OAuth personalizado, para que você possa controlar totalmente a configuração do OAuth de acordo com suas próprias políticas de TI. A opção de usar seu próprio cliente OAuth também faz com que você não fique preso aos ciclos de lançamento do Tableau e à agenda de rotação do cliente OAuth do Tableau. Para obter informações sobre como configurar seu próprio cliente OAuth, consulte [Configurar OAuth personalizado para um site.](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm#custom)

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

### Configurar Listas do SharePoint (JDBC) em Tableau Server

Se você estiver usando Tableau Server, o conector e o driver deverão primeiro ser instalados em cada nó do servidor.

1. Baixe o arquivo empacotado do conector do Tableau (TACO) das listas do Sharepoint (JDBC) ou "cdata.sharepoint.taco", no [Tableau Exchange](https://exchange.tableau.com/en-GB/products/728).
2. Mova o arquivo .taco para o seguinte diretório em cada nó das suas instâncias do Tableau Server:

- **Windows**: C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Connectors
- **Linux**: \[Diretório de instalação do Tableau Server\]/data/tabsvc/vizqlserver/Connectors

1. Baixe e instale o driver SharePoint Lists (JDBC) da [Central do Tableau Driver](https://www.tableau.com/pt-br/support/drivers). O driver JDBC (data.tableau.sharepoint.jar) precisa ser colocado no seguinte diretório em cada nó de uma instância do Tableau Server:

- **Windows**: C:\\Program Files\\Tableau\\Drivers
- **Linux**: /opt/tableau/tableau\_driver/jdbc

1. Reinicie o Tableau Server.
2. Se você planeja usar OAuth com listas do SharePoint (JDBC), algumas configurações adicionais de Tableau Server também são necessárias. [Para obter mais informações, consulte Configurar o Azure AD para autenticação Moderna e OAuth](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm).

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em **Conectar**, selecione **Listas do SharePoint (JDBC.)**
2. Na caixa de texto do Server, insira a **URL do SharePoint**.
3. Selecione o modo de **Edição**: **no local** ou no **SharePoint Online**.
4. Selecione o método de **autenticação** : **Azure AD**, **Nome de usuário e senha**, **NTLM**, **ADFS** ou **Básico**.
5. Se o Azure AD for escolhido, selecione **Entrar**.
6. Para outros métodos de autenticação, insira as informações necessárias e selecione **Entrar.**

Em seguida, na página de fonte de Dados, faça o seguinte:

1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau.

Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.

1. Para iniciar sua análise, selecione a guia da planilha.

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

Os dois métodos de Autenticação em um computador Mac exigem que você insira nome de usuário e senha para fazer a conexão.

## Atualizar os dados

O Tableau suporta apenas conexões de extração de listas do SharePoint, não conexões em tempo real. Você pode atualizar os dados ao atualizar a extração; as atualizações incrementais não são aceitas. Para obter mais informações, consulte [Atualizar extrações](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm). Para obter informações sobre as agendas de atualização, consulte [Agendar atualizações de extração ao publicar uma pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_schedules.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.