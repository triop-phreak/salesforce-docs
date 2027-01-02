---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e790de0614808c2712dacd753fbe6b5a05bb0bc0978568233bee5b00f52d5474
title: Autenticação
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/pt-br/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99534bea602ec39a023383d72a9a75e2d29ef5f9057c53ebfac4ccc8e82f055c
description: Understand authentication options for signing in to Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Autenticação

A autenticação verifica a identidade de um usuário. Todos que precisam acessar o Tableau Server, seja para gerenciar o servidor ou para publicar, navegar ou administrar conteúdo, deverão ser representados como um usuário no repositório do Tableau Server. O método de autenticação pode ser executado pelo Tableau Server (“autenticação local”) ou a autenticação pode ser executada por um processo externo. No último caso, é necessário configurar o Tableau Server para tecnologias de autenticação externa, como Kerberos, SSPI, SAML ou OpenID. Em todos os casos, não importa se a autenticação acontece de forma local ou externa, cada identidade de usuário deve ser representada no repositório do Tableau Server. O repositório gerencia os metadados de autorização das identidades do usuário.

Procurando o Tableau Server no Linux? Consulte [Autenticação](https://help.tableau.com/current/server-linux/pt-br/security_auth.htm "Abre o tópico em uma nova guia do navegador").

Embora todas as identidades de usuários estejam representadas e armazenadas no repositório do Tableau Server, você deve gerencias as contas de usuários do Tableau Server em um armazenamento de identidades. Há duas opções de armazenamento de identidades: LDAP e local. Tableau Server suporta diretórios LDAP arbitrários, mas foi otimizado para a implementação LDAP do Active Directory LDAP. Como alternativa, se não estiver executando um diretório LDAP, use o armazenamento de identidades local do Tableau Server. Para obter mais informações, consulte [Repositório de identidades](https://help.tableau.com/current/server/pt-br/plan_identity_store.htm).

Conforme mostrado na seguinte tabela, o tipo do armazenamento de identidades implementado determinará, em parte, suas opções de autenticação.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Armazenamento&nbsp;</p><p rowspan="2">De identidade</p></th><th colspan="9">Mecanismo de autenticação</th></tr><tr><td>Básico</td><td>SAML</td><td>SAML do site</td><td>Kerberos</td><td>(Somente Windows)<p>Automático</p><p>Logon</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicativos conectados</td><td>Trusted<p>Auth</p></td><td>Mútuo<p>SSL</p></td></tr><tr><td>Local</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Active<p>Diretório</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>LDAP</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr></tbody></table>

As permissões de acesso e de gerenciamento são implementadas por meio de funções no site. As funções no site definem quais usuários são administradores e quais usuários são consumidores e publicadores de conteúdo no servidor. Para obter mais informações sobre administradores, funções de site, grupos, Usuário convidado e tarefas administrativas relacionadas ao usuário, consulte [Usuários](https://help.tableau.com/current/server/pt-br/users.htm) e [Funções de site para usuários](https://help.tableau.com/current/server/pt-br/users_site_roles.htm).

**Observação**: no contexto de autenticação, é importante entender que os usuários não estão autorizados a acessar fontes de dados externas pelo Tableau Server somente pelo fato de possuírem uma conta no servidor. Em outras palavras, na configuração padrão, o Tableau Server não funciona como proxy para fontes de dados externas. Esse tipo de acesso exige configuração adicional da fonte de dados no Tableau Server ou autenticação na fonte de dados quando o usuário se conecta pelo Tableau Desktop.

## Compatibilidade de autenticação complementar

Alguns métodos de autenticação podem ser usados juntos. A tabela a seguir mostra os métodos de autenticação que podem ser combinados. As células marcadas com um "X" indicam um conjunto de autenticação compatível. Células em branco indicam conjuntos de autenticação incompatíveis.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"><col style="width: 11%;"></colgroup><tbody><tr><th>&nbsp;</th><td>Aplicativos conectados</td><td>Autenticação confiável</td><td>SAML de servidor</td><td>SAML do site</td><td>Kerberos</td><td>(Somente Windows)<p>Logon automático (Microsoft</p><p>SSPI)</p></td><td>SSL mútuo</td><td>OpenID Connect</td></tr><tr><td>Aplicativos conectados do Tableau</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>Autenticação confiável</td><td>&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td></tr><tr><td>SAML de servidor</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/A</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SAML do site</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Kerberos</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>Logon automático (Microsoft SSPI)</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>SSL mútuo</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td><td style="text-align: center;">&nbsp;</td></tr><tr><td>OpenID Connect</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">N/A</td></tr><tr><td>Token de acesso pessoal (PAT)</td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td><td style="text-align: center;"><b>*</b></td></tr></tbody></table>

**\*** Os PATs, por design, não funcionam diretamente com o mecanismo de autenticação listado nessas colunas para autenticação na API REST. Em vez disso, os PATs usam credenciais de conta de usuário do Tableau Server para autenticação na API REST.

## Compatibilidade de autenticação do cliente

### Autenticação manipulada por meio de uma interface de usuário (IU)

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clientes</p></th><th colspan="9">Mecanismo de autenticação</th><td>&nbsp;</td></tr><tr><td>Básico</td><td>SAML</td><td>SAML do site</td><td>Kerberos</td><td>(Somente Windows)<p>Automático</p><p>Logon</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicativos conectados</td><td>Trusted<p>Auth</p></td><td>Mútuo<p>SSL</p></td><td>Token de acesso pessoal (PAT)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td><p>Tableau Prep Builder</p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Tableau Mobile</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p>(somente no iOS <b>*</b>)</p></td><td style="text-align: center;">X<p><b>**</b></p></td><td style="text-align: center;">X</td><td>&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr><tr><td>Navegadores da Web</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td style="text-align: center;">X<p><b>***</b></p></td><td style="text-align: center;">X</td><td style="text-align: center;">X</td><td>&nbsp;</td></tr></tbody></table>

**\*** O Kerberos SSO não é compatível com Android, mas é possível usar o nome de usuário e a senha. Para obter mais informações, veja [Observação 5: plataforma Android](https://help.tableau.com/current/server/pt-br/kerberos_browser.htm#note5).

**\*\*** SSPI não é compatível com a versão Workspace ONE do aplicativo Tableau Mobile.

**\*\*\*** Somente na inserção de fluxos de trabalho.

### Autenticação manipulada programaticamente

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"><col style="width: 9%;"></colgroup><tbody><tr><th rowspan="2"><p rowspan="2">Clientes</p></th><th colspan="9">Mecanismo de autenticação</th><td>&nbsp;</td></tr><tr><td>Básico</td><td>SAML</td><td>SAML do site</td><td>Kerberos</td><td>(Somente Windows)<p>Automático</p><p>Logon</p><p>(Microsoft</p><p>SSPI)</p></td><td>OpenID<p>Conectar</p></td><td>Aplicativos conectados</td><td>Trusted<p>Auth</p></td><td>Mútuo<p>SSL</p></td><td>Token de acesso pessoal (PAT)</td></tr><tr><td>API REST</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd 2.0</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">X</td></tr><tr><td>tabcmd</td><td style="text-align: center;">X</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr></tbody></table>

## Autenticação local

Se o servidor estiver configurado para usar autenticação local, o Tableau Server autenticará os usuários. Quando os usuários fazem logon e inserem suas credenciais pelo Tableau Desktop, tabcmd, API ou cliente da Web, o Tableau Server verificará as credenciais.

Para habilitar esse cenário, primeiro é necessário criar uma identidade para cada usuário. Para criar uma identidade, especifique um nome de usuário e uma senha. Para acessar ou interagir com conteúdo no servidor, também é necessário atribuir uma função no site aos usuários. As identidades de usuário podem ser adicionadas ao Tableau Server na interface de usuário do servidor, com os [Comandos tabcmd](https://help.tableau.com/current/server/pt-br/tabcmd_cmd.htm) ou a [API REST](https://help.tableau.com/current/api/rest_api/pt-br/help.htm#REST/rest_api.htm).

Também é possível criar grupos no Tableau Server para ajudar a gerenciar e a atribuir funções a grandes conjuntos de grupos de usuários relacionados (ex., “Marketing”).

Ao configurar o Tableau Server para a autenticação local, é possível definir políticas de senha e bloqueio de conta no caso de tentativas de senha mal sucedidas. Consulte [Autenticação local](https://help.tableau.com/current/server/pt-br/local_auth.htm).

**Observação:** o Tableau com autenticação multifatorial (MFA) está disponível apenas para Tableau Cloud.

## Soluções de autenticação externa

O Tableau Server pode ser configurado para funcionar com uma série de soluções de autenticação externa.

### NTLM e SSPI

Se você configurar o Tableau Server para usar o Active Directory durante a instalação, o NTLM será o método de autenticação padrão do usuário.

Quando um usuário faz logon no Tableau Server pelo Tableau Desktop ou por um cliente da Web, as credenciais são enviadas para o Active Directory, que então as verifica e envia um token de acesso para o Tableau Server. O Tableau Server gerenciará o acesso de usuário aos recursos do Tableau com base nas funções no site armazenadas no repositório.

Se o Tableau Server estiver instalado em um computador com Windows no Active Directory, opcionalmente, será possível habilitar o logon automático. Nesse cenário, o Tableau Server usará o SSPI da Microsoft para fazer logon dos usuários automaticamente com base no nome de usuário e na senha do Windows. Isso cria uma experiência semelhante à de logon único (SSO).

Não habilite o SSPI se planeja configurar o Tableau Server para SAML, autenticação confiável, uma balanceador de carga ou servidor proxy. O SSPI não é compatível com esses cenários. Consulte [tsm authentication sspi <commands>](https://help.tableau.com/current/server/pt-br/cli_authentication_tsm.htm#TSMSspi).

### Kerberos

É possível configurar o Tableau Server para usar o Kerberos para o Active Directory. Consulte [Kerberos](https://help.tableau.com/current/server/pt-br/kerberos.htm).

### SAML

É possível configurar o Tableau Server para usar a autenticação SAML (Security Assertion Markup Language). Com o SAML, um provedor de identidade externo (IdP) autentica as credenciais do usuário e depois envia uma asserção de segurança ao Tableau Server, que fornece as informações sobre a identidade do usuário.

Para obter mais informações, consulte [SAML](https://help.tableau.com/current/server/pt-br/saml.htm).

### OpenID Connect

O OpenID Connect (OIDC) é um protocolo de autenticação padrão que permite aos usuários fazer logon em um provedor de identidade (IdP) como o Google. Após fazerem logon com sucesso no IdP, eles entram automaticamente no Tableau Server. Para usar o OIDC no Tableau Server, o servidor deve ser configurado para usar o armazenamento de identidades local. Os armazenamentos de identidades Active Directory ou LDAP não são suportados com OIDC. Para obter mais informações, consulte [OpenID Connect](https://help.tableau.com/current/server/pt-br/openid_auth.htm).

### SSL mútuo

Usando SSL mútuo, você pode fornecer aos usuários do Tableau Desktop, Tableau Mobile e a outros clientes aprovados do Tableau uma experiência segura e de acesso direto ao Tableau Server. Com o SSL mútuo, quando um cliente com um certificado SSL válido se conecta ao Tableau Server, o Tableau Server confirma a existência do certificado do cliente e autentica o usuário, com base no nome do usuário no certificado do cliente. Se o cliente não tiver um certificado SSL válido, o Tableau Server pode recusar a conexão. Para obter mais informações, consulte [Configurar autenticação do SSL mútuo](https://help.tableau.com/current/server/pt-br/ssl_config_mutual.htm).

### Aplicativos conectados

#### Confiança direta

Os aplicativos conectados ao Tableau permitem uma experiência de autenticação contínua e segura, facilitando uma relação de confiança explícita entre o site do Tableau Server e os aplicativos externos onde o conteúdo do Tableau é inserido. O uso de aplicativos conectados também permite uma maneira programática de autorizar o acesso à API REST do Tableau usando JSON Web Tokens (JWTs). Para obter mais informações, consulte [Uso de aplicativos conectados do Tableau para integração de aplicativos](https://help.tableau.com/current/server/pt-br/connected_apps.htm)

#### Confiança de EAS ou OAuth 2.0

Você pode registrar um servidor de autorização externo (EAS) com o Tableau Server para estabelecer uma relação de confiança entre o Tableau Server e um EAS usando o protocolo padrão OAuth 2.0. A relação de confiança oferece a seus usuários uma experiência de logon único, por meio de seu IdP, para o conteúdo inserido do Tableau. Além disso, registrar um EAS permite uma maneira programática de autorizar o acesso à API REST do Tableau usando JSON Web Tokens (JWTs). Para obter mais informações, consulte [Configurar aplicativos conectados com confiança OAuth 2.0](https://help.tableau.com/current/server/pt-br/connected_apps_eas.htm).

### Autenticação confiável

A autenticação confiável (também referida como "tíquetes confiáveis") permite a configuração de uma relação confiável entre o Tableau Server e um ou mais servidores da Web. Quando o Tableau Server recebe solicitações de um servidor Web confiável, ele supõe que o servidor Web já tratou de qualquer autenticação necessária. O Tableau Server recebe a solicitação com um token ou ticket resgatável e apresenta ao usuário uma exibição personalizada que leva em consideração a função e as permissões do usuário. Para obter mais informações, consulte [Autenticação confiável](https://help.tableau.com/current/server/pt-br/trusted_auth.htm).

### LDAP

Você também pode configurar o Tableau Server para usar o LDAP para a autenticação do usuário. Os usuários são autenticados enviando suas credenciais ao Tableau Server, que tentará associar-se à instância do LDAP usando as credenciais do usuário. Se a associação funcionar, as credenciais serão válidas e o Tableau Server concederá uma sessão ao usuário.

A "associação" é a etapa de comunicação/autenticação que acontece quando um cliente tenta acessar um servidor LDAP. O Tableau Server faz isso sozinho ao realizar várias consultas relacionadas à não autenticação (como importar usuários e grupos).

Você pode configurar o tipo de associação que deseja que o Tableau Server use ao verificar as credenciais do usuário. O Tableau Server suporta associação GSSAPI e simples. As associações simples passam as credenciais diretamente para a instância do LDAP. Recomenda-se a configuração de SSL para criptografar a comunicação de associação. A autenticação nesse cenário pode ser fornecida pela solução LDAP nativa ou por um processo externo, como o SAML.

Para obter mais informações sobre como planejar e configurar o LDAP, consulte [Repositório de identidades](https://help.tableau.com/current/server/pt-br/plan_identity_store.htm#plan) e [Referência de configuração do armazenamento de identidades externo](https://help.tableau.com/current/server/pt-br/ldap_config.htm).

### SCIM

O sistema de gerenciamento de usuários entre domínios (SCIM) no Tableau Server é um padrão para automatizar o provisionamento e o gerenciamento de usuários e grupos de provedores de identidade (IdPs) externos baseados em nuvem. Embora o SCIM não seja um método de autenticação, ele provisiona usuários que se autenticam usando os métodos configurados para o Tableau Server. Para obter mais informações, consulte [SCIM](https://help.tableau.com/current/server/pt-br/scim_config_online.htm).

## Outros cenários de autenticação

- API REST: [Entrar e sair (Autenticação)](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_concepts_auth.htm)
    
    **Observação**: a REST API e o tabcmd não oferecem suporte ao logon único (SSO) do SAML.
- Autenticação de dispositivo móvel: [Logon único para o Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/Pt-br/admin_mobile_sso.htm)
- Confiança de certificado de clientes do TSM: [Conexão de clientes do TSM](https://help.tableau.com/current/server/pt-br/tsm_overview.htm#Connecti)

## Autenticação de acesso a dados e de fonte de dados

É possível configurar o Tableau Server para oferecer suporte a uma série de protocolos de autenticação diferentes para várias fontes de dados distintas. A autenticação da conexão de dados pode ser independente da autenticação do Tableau Server.

Por exemplo, é possível configurar a autenticação do usuário no Tableau Server usando a autenticação local, enquanto a autenticação OAuth ou a do SAML estiver sendo configurada para fontes de dados específicas. Consulte [Autenticação de conexões de dados](https://help.tableau.com/current/server/pt-br/security_data_connection_auth.htm).

## Outros artigos nesta seção