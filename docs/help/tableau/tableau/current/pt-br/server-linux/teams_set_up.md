---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfa5144a16813dd04d50705b0e41d271b75f59953a93bcd165b0dee9ccabfdb1
title: Configurar o aplicativo Tableau para Microsoft 365
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 514152d9de9670cccbe4f3c4fec7c34cba738605f58c900d536652e01e04b750
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Configurar o aplicativo Tableau para Microsoft 365

O aplicativo Tableau para Microsoft 365 permite que seus usuários visualizem e compreendam seus dados sem interromper o fluxo de trabalho.Com o aplicativo Teams, seus usuários podem interagir com exibições (visualizações) e métricas do Tableau e receber resumos e alertas do Tableau Pulse para as métricas que seguem.Com os suplementos do Word e do PowerPoint, os usuários podem adicionar instantâneos de imagens de exibições e métricas a seus documentos e slides e atualizar esses instantâneos.Com o suplemento do Excel, é possível exportar dados de exibições do Tableau e de fontes de dados publicadas para uma planilha, atualizá-los sob demanda e publicar dados do Excel de volta no Tableau Cloud.

Como administrador do Tableau, você instala e configura o aplicativo para conectar seu site do Tableau existente à sua implantação do Microsoft 365.Você pode instalar o aplicativo para o Tableau Cloud diretamente do marketplace de aplicativos da Microsoft.Para instalar o aplicativo para o Tableau Server, você deve baixá-lo e fazer o carregamento lateral.

Para obter informações sobre como usar o aplicativo Tableau para Microsoft 365, consulte [Acessar o conteúdo do Tableau no Microsoft 365](https://help.tableau.com/current/server-linux/pt-br/teams_explore.htm).Este artigo trata da configuração do aplicativo.

Observação: se você tiver definido o idioma no Tableau ou no Microsoft 365 para um idioma com suporte para Tableau diferente do inglês (EUA), você poderá ver texto em inglês que não está localizado.

## Consulte também

- [Perguntas frequentes sobre o aplicativo Tableau no GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Notas de versão no GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Tutorial de primeiros passos no YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Pré-requisitos

Para configurar o aplicativo Tableau para Microsoft 365, você precisa dos aplicativos, contas e configurações a seguir.

- Tableau Cloud ou Tableau Server versão 2023.1 ou posterior
- Uma conta de administrador de site para o Tableau Cloud ou uma conta de administrador de servidor para o Tableau Server
- Uma assinatura do Microsoft 365 para empresas
- Microsoft Teams, Word e PowerPoint
- Uma conta de administrador do Microsoft 365
- Licenças de usuário para o Tableau e o Microsoft 365 que são mapeadas entre si com base em um dos atributos de mapeamento de usuário
- Intervalos `4.152.0.0/15` de endereços IP e `20.2.0.0/16` adicionados à sua lista de permissões (somente se a filtragem de IP estiver habilitada no seu site do Tableau Cloud)

### Atributos de mapeamento de usuário

Para permitir o logon único com o Tableau, mapeie as contas de usuário no Microsoft 365 para as contas de usuário no Tableau.Você pode configurar esse mapeamento usando atributos do SDK do Microsoft Teams ou do perfil do Microsoft Entra de um usuário.

#### Atributos do SDK do Microsoft Teams

| Atributo | Descrição |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/pt-br/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | O endereço de e-mail do usuário do Microsoft Teams.Em alguns casos, esse valor difere do e-mail definido no Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/pt-br/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | A principal forma como os usuários fazem logon no Microsoft Entra. |

#### Atributos de perfil do Microsoft Entra

| Atributo | Descrição |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Corresponde ao atributo `user.mail` e representa o endereço de e-mail do usuário. |
| [Mail Nickname](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Corresponde ao atributo `user.mailNickname` e representa um alias do usuário. |
| [Employee ID](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Corresponde ao atributo `user.employeeId` e representa um identificador de funcionário atribuído pela organização. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Corresponde ao atributo `user.onPremiseDistinguishedName` e representa o nome diferenciado (DN) sincronizado de um Active Directory local. |
| [On-Premise User Principal Name](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | Corresponde ao atributo `user.onPremiseUserPrincipalName` e representa o userPrincipalName sincronizado de um Active Directory local. |
| [On-premise SAM Account Name](https://learn.microsoft.com/pt-br/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Corresponde ao atributo `user.onPremiseSamAccountName` e representa o samAccountName sincronizado de um Active Directory local. |
| [Extension Attribute X](https://learn.microsoft.com/pt-br/graph/extensibility-overview?tabs=http) | O Microsoft Entra permite adicionar até 15 atributos extras ao perfil do Entra de um usuário.Se o nome de usuário do Tableau não existir no Microsoft Entra, use um atributo de extensão para armazenar o nome de usuário do Tableau para cada usuário do Entra. |

### Pré-requisitos adicionais do Tableau Server

O aplicativo Tableau usa chamadas de API para se comunicar com o Tableau Server e incorporar conteúdo interativo.Essas chamadas devem acessar o Tableau Server.

- Se o Tableau Server estiver protegido por um firewall, permita solicitações HTTP de entrada dos intervalos de IP 4.152.0.0/15 e 20.2.0.0/16.
- Certifique-se de que os usuários possam acessar o Tableau Server da mesma forma que acessam o Microsoft 365.
    - Se os usuários precisarem de uma VPN para acessar o Microsoft 365, o Tableau Server deverá estar acessível na mesma VPN.
    - Se os usuários conseguirem acessar o Microsoft 365 na Internet pública, o Tableau Server deverá estar acessível na Internet pública.
    - Se os usuários conseguirem acessar o Microsoft 365 por meio de aplicativos móveis, o Tableau Server deverá estar acessível em dispositivos móveis.

## Instalar o aplicativo para o Tableau Server

Para instalar o aplicativo para o Tableau Server, primeiro edite o manifesto do aplicativo para personalizar o nome do host.Em seguida, você pode optar por instalar o aplicativo Microsoft Teams, os suplementos do Word e do PowerPoint ou ambos.Para instalar o aplicativo para o Tableau Cloud, consulte o [guia de configuração do Tableau Cloud](https://help.tableau.com/current/online/pt-br/teams_set_up.htm).

### Baixar e editar o manifesto do aplicativo

1. No GitHub, [baixe o manifesto do aplicativo](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip).
2. Extraia os arquivos do arquivo de manifesto `tableau-server-app-for-teams.zip`.
3. Abra o arquivo `manifest.json` em um editor de texto.
4. Procure `manifest.json` para `*.online.tableau.com` e substitua esse domínio pelo nome do host do seu ambiente do Tableau Server.Se a URL do seu Tableau Server for `https://analytics.company.com`, o nome do host será `analytics.company.com`.
5. Salve as alterações em `manifest.json`.
6. Compacte os arquivos na pasta `tableau-app-for-teams-server` para criar um arquivo zip que inclua suas alterações.

### Implantar o aplicativo Teams

#### Carregar o manifesto do aplicativo para o Microsoft Teams

As políticas de aplicativos da sua organização determinam se você pode instalar os aplicativos do Microsoft Teams.Pode ser necessária uma conta de administrador do Microsoft 365 para instalar aplicativos.

1. Abra o [centro de administração d Microsoft Teams](https://admin.teams.microsoft.com).
2. No painel de navegação, selecione Aplicativos do Teams > Gerenciar aplicativos.
3. Selecione Ações > Carregar novo aplicativo.
4. Carregue o arquivo `tableau-server-app-for-teams.zip` que você editou.Você receberá uma mensagem de confirmação com um link para gerenciar o aplicativo.

#### Instalar e fixar o aplicativo para seus usuários

Você pode instalar o aplicativo para disponibilizá-lo a todos ou a um subconjunto de seus usuários.Também é possível fixar o aplicativo para que ele apareça na barra de aplicativos para seus usuários.

1. Abra o [centro de administração d Microsoft Teams](https://admin.teams.microsoft.com).
2. No painel de navegação, selecione Aplicativos do Teams > Políticas de configuração.
3. Em Aplicativos instalados, selecione Adicionar aplicativos e adicione o aplicativo Tableau.
4. Opcionalmente, em Aplicativos fixados, selecione Adicionar aplicativos e adicione o aplicativo Tableau.
5. Salve as alterações.

Depois de adicionar o aplicativo Tableau, pode levar até 24 horas para que ele fique disponível para seus usuários.

### Instalar os suplementos do Word, do Excel e do PowerPoint

A instalação do aplicativo para o Microsoft Teams não instala os suplementos do Word, do Excel e do PowerPoint.Instale os suplementos separadamente no centro de administração do Microsoft 365.

1. Abra o [centro de administração d Microsoft 365](https://admin.cloud.microsoft.com).
2. No painel de navegação, selecione Agentes > Todos os agentes.
3. Selecione Carregar agente personalizado.
4. Carregue o arquivo `tableau-server-app-for-teams.zip` que você editou.
5. Escolha se deseja publicar o aplicativo para todos os usuários ou usuários específicos e se deseja pré-instalar o aplicativo.
6. Aceite as permissões.
7. Revise e conclua a implantação.

Depois de você concluir a implantação, pode levar até 72 horas para que o suplemento fique disponível para seus usuários.

## Configurar o aplicativo Tableau

Após instalar o aplicativo Tableau, o Microsoft Teams solicitará que você configure o aplicativo.Configure as informações do seu site para conectar o aplicativo ao seu site do Tableau.

### 1.Criar um aplicativo conectado

O aplicativo Tableau para Microsoft 365 usa um aplicativo conectado para autenticar usuários com logon único.Crie esse aplicativo conectado no Tableau Cloud ou Tableau Server.

1. No Tableau Cloud ou Tableau Server, crie um aplicativo conectado com confiança direta.Para obter mais informações, consulte [Configurar aplicativos conectados com confiança direta para Tableau Cloud](https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm) ou [Configurar aplicativos conectados com confiança direta para Tableau Server](https://help.tableau.com/current/server/pt-br/connected_apps_direct.htm#create-a-connected-app).
    
    - Se você limitar a lista de permissões de domínio para o aplicativo conectado apenas a domínios específicos, adicione os seguintes domínios à lista de permissões.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Se os seus usuários acessarem o aplicativo de outras plataformas da Microsoft, adicione domínios adicionais da lista de [URLs do Microsoft 365](https://learn.microsoft.com/pt-br/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Habilite o aplicativo conectado.
3. Gere um segredo de aplicativo conectado.
4. Copie a ID do cliente do aplicativo conectado, a ID do segredo e o valor do segredo.Salve esses valores.Você precisa deles para configurar seu site do Tableau no Microsoft 365.

### 2.Adicionar a configuração do site ao aplicativo Tableau

Ao abrir o aplicativo Tableau no Microsoft Teams, se você ainda não tiver configurado o aplicativo, será exibida uma tela de configuração.Para acessar as opções de configuração do site no Word e no PowerPoint, selecione o botão Configurações na parte inferior do painel do suplemento.

1. No Rótulo, nomeie o site.Esse nome aparece para os usuários do aplicativo Microsoft 365.Se você não inserir um rótulo, o aplicativo exibirá o nome do site.Este campo é opcional.
2. No Nome do site do Tableau, insira o nome conforme aparece na URL do site.Por exemplo, para a URL `https://us-west-2b.online.tableau.com/#/site/mysitename/home`, você insere `mysitename`.Se você estiver conectando o aplicativo ao Tableau Server e quiser usar o site padrão, deixe este campo em branco.
3. Na URL base, insira a parte da URL do site que termina com `tableau.com`, por exemplo, `https://us-west-2b.online.tableau.com`.
4. No Atributos de mapeamento de usuário, selecione o atributo do Microsoft Entra usado para autenticar o usuário com logon único.
5. Na ID de aplicativo conectado, ID de segredo de aplicativo conectado e Valor de segredo de aplicativo conectado, cole os valores que você copiou quando criou o aplicativo conectado.
6. Selecione Adicionar configuração de site.

O aplicativo Tableau testa a conexão antes de salvar os detalhes da configuração.A configuração do site não será adicionada se o aplicativo não conseguir se conectar ao Tableau.Essa falha pode ocorrer porque o aplicativo conectado não consegue se autenticar, o aplicativo conectado não está habilitado, as informações do site estão incorretas ou porque a conta que você está usando não é uma conta de administrador do Tableau.Isso também pode significar que o aplicativo não consegue acessar o Tableau Server porque está atrás de um firewall.

## Adicionar ou excluir configurações de site

Depois de adicionar uma configuração de site, você pode adicionar sites adicionais ou excluir uma configuração de site existente.

1. No aplicativo Tableau para Microsoft Teams, selecione a guia Configuração.Ou, no painel do suplemento do Word ou PowerPoint, selecione o botão **Configurações**.
2. Em Configuração, selecione a guia Configuração de site do Tableau.
3. Para adicionar um site, selecione Adicionar detalhes do site.Para remover um site, selecione o ícone Excluir desse site.Para que essas opções apareçam, é necessário ser um administrador de site no site do Tableau ao qual você está conectado no momento.