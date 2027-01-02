---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aec82198c3164c5afd11762ea3f2fdbf2f0912782ad5e3d671c9320bf2fc7beb
title: Requisitos do SAML
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/saml_requ.md
canonical_url: https://help.tableau.com/current/server/pt-br/saml_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edbc29ebb34fa5c51989a65ffb014eb109b722c07870718c271a1b76b256bb7a
description: Review the SAML requirements for Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Requisitos do SAML

Antes de configurar o SAML no Tableau Server, tenha certeza de que o ambiente atende aos requisitos.

**Importante:** as configurações de SAML, com o IdP e no Tableau Server, diferenciam maiúsculas de minúsculas.Por exemplo, as URLs configurados com o IdP e no Tableau Server devem corresponder exatamente.

## Requisitos de certificado e de provedor de identidades (IdP)

Para configurar o Tableau Server para SAML, você precisa do seguinte:

- ******Arquivo de certificado**.****Um arquivo de certificado x509 codificado por PEM com a extensão .crt.Esse arquivo é usado pelo Tableau Server, não pelo IdP.Se você tiver um certificado SSL, é possível, em alguns casos, usar o mesmo certificado com o SAML.Para obter mais informações, consulte [Uso do certificado SSL e arquivos-chave para SAML](#Cert_Name) adiante neste artigo.
    
    O Tableau Server requer um par de chave e certificado para assinar a solicitação enviada ao IdP.Isso reduz a ameaça de um ataque man-in-the-middle, dada a dificuldade de falsificar um pedido assinado.Além disso, o Tableau Server verifica que o AuthNResponse recebe do IdP confiável.O Tableau Server verifica o AuthNResponse usando a assinatura produzida pelo IdP.Os metadados de certificado IdP são fornecidos ao Tableau Server como parte do processo inicial de configuração SAML.
    
    Os pedidos assinados nem sempre são necessários para todos os IDPs.Por padrão, o Tableau Server requer solicitações assinadas.Recomendamos essa configuração para garantir uma transmissão de comunicação mais segura com o IdP.Trabalhe com sua equipe de IdP para entender se a desativação de solicitações assinadas é necessária.Para desativar as solicitações assinadas consulte [Entidade samlSettings](https://help.tableau.com/current/server/pt-br/entity_saml.htm).
- **Algoritmo de assinatura.**O certificado deve usar um algoritmo de assinatura seguro, por exemplo SHA-256.Se você tentar configurar o Tableau Server para SAML com um certificado que usa hash de assinatura SHA-1, o Tableau Server o rejeitará.Você pode configurar o Tableau Server para aceitar o hash SHA-1 menos seguro definindo a chave de configuração do tsm[wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver5).
- **Chave RSA e tamanhos de curva ECDSA.**O certificado do Tableau Server deve ter uma força de chave RSA de 2048, e o certificado IdP deve ter uma força de chave RSA de 2048 ou um tamanho de curva ECDSA de 256.
    
    Você pode configurar o Tableau Server para aceitar os tamanhos menos seguros definindo as respectivas chaves de configuração, [wgserver.saml.min\_allowed.rsa\_key\_size](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver4) e [wgserver.saml.min\_allowed.elliptic\_curve\_size](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver2) .
- ****Arquivo de chave do certificado**.**Um arquivo de chave privada RSA ou DSA com a extensão .key.As chaves RSA devem estar no formato PKCS#1ou PKCS#8.
    
    Os requisitos de proteção de senha são os seguintes:
    
    - O arquivo-chave RSA PKCS#1 não pode ser protegido por senha.
    - Para usar um arquivo de chave protegido por senha, configure o SAML com um arquivo RSA PKCS#8.**Observação:** um arquivo PKCS#8 com uma senha nula não é compatível.
    - Os arquivos-chave protegidos por senha não são aceitos em implantações SAML específicas do site.
    
    **Resumo de suporte**
    
    | Formato de arquivo-chave | Suporte SAML em todo servidor | Suporte SAML no nível do site |
    | --- | --- | --- |
    | PKCS#8 RSA | Sim | Não |
    | PKCS#8 (sem senha/senha nula) | Não | Não |
    | PKCS#1 RSA | Sim | Sim |
    | PKCS#1 RSA (senha) | Não | Não |
    | PKCS#1 DSA (senha) | Não | Não |
- **O IdP deve assinar asserções SAML com um algoritmo de assinatura seguro.**Por padrão, o Tableau Server rejeitará asserções SAML assinadas com o algoritmo SHA-1.Você pode configurar o Tableau Server para aceitar asserções assinadas com o hash SHA-1 menos seguro definindo o a chave de configuração tsm [wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#wgserver5).
- ****Conta de IdP que aceita SAML 2.0 ou posterior**:**Você precisa de uma conta com um provedor de identidades externo.Alguns exemplos são PingFederate, SiteMinder e Open AM.
- ****Provedor IdP compatível com a importação e exportação de metadados XML**.**Embora um arquivo de metadados criado manualmente possa funcionar, o suporte técnico do Tableau não pode ajudar com a solução de problemas ou a geração do arquivo.

- **Nome de usuário:** obrigatório.A configuração do IdP deve incluir o atributo ou declaração "username" e o atributo de configuração SAML correspondente no Tableau Server também deve ser definido como "username".

### Descarregamento de SSL

Se a sua empresa encerrar conexões SSL do IdP em um servidor proxy, antes de enviar a solicitação de autenticação para o Tableau Server, você precisa fazer a configuração proxy.Nesse cenário, o SSL é "descarregado" no servidor proxy, o que significa que a solicitação https é encerrada no servidor proxy e depois encaminhada ao Tableau Server em http.

O Tableau Server valida a mensagem de resposta SAML retornada do IdP.Como o SSL é descarregado no proxy, o Tableau Server valida com o protocolo recebido (http), mas a resposta do IdP é formatada com https, então a validação falhará a menos que o servidor proxy inclua o cabeçalho X-Forwarded-Proto definido como `https`.Consulte [Configurar o Tableau Server para funcionar com um servidor proxy reverso e/ou balanceador de carga](https://help.tableau.com/current/server/pt-br/proxy.htm#Configur).

### Uso do certificado SSL e arquivos-chave para SAML

Se estiver usando um arquivo de certificado x509 codificado por PEM, é possível usar o mesmo arquivo para SAML.Para SSL, o arquivo de certificado é usado para criptografar tráfego.Para SAML, o certificado é usado para autenticação.

Além dos requisitos listados em [Requisitos de certificado e de provedor de identidades (IdP)](#Certific) acima, para usar o mesmo certificado para SSL e SAML, o certificado também deve atender à seguinte condição para trabalhar com o SAML:

- Confirme se o certificado inclui apenas o que se aplica ao Tableau Server e não nenhum outro certificado ou chave.
    
    Para fazer isso, é possível criar uma cópia de backup do arquivo de certificado e, em seguida, abri-la em um editor de texto para revisar o conteúdo.

## Requisitos de gerenciamento de usuário

Ao habilitar o SAML, a autenticação de usuário é realizada fora do Tableau, pelo IdP.No entanto, o gerenciamento do usuário é realizado por um repositório de identidades: um repositório de identidades externo (Active Directory ou LDAP) ou pelo Tableau Server em um repositório de identidades local.Para obter mais informações sobre o planejamento do gerenciamento do usuário com o Tableau Server, consulte [Repositório de identidades](https://help.tableau.com/current/server/pt-br/plan_identity_store.htm).

Ao configurar o repositório de identidades durante a instalação, selecione a opção que reflete como você deseja usar o SAML.Observe que se você quiser usar SAML específico ao site, é obrigatória a configuração do SAML em todo o servidor antes da configuração dos sites individuais.

- **Para SAML específico ao site**: caso tenha vários sites no Tableau Server e queira configurar cada um deles em um IdP específico ou aplicativo de IdP (ou configurar alguns sites para não usarem SAML), configure o Tableau Server para gerenciar usuários com um armazenamento de identidades local.Quando o SAML específico ao site é usado, o Tableau Server depende do IdP para a autenticação e não usa senhas.
- **Para SAML de servidor**: se você configurar o SAML de servidor com um único IdP, poderá configurar o Tableau Server para usar o armazenamento de identidades local ou um armazenamento de identidades externo.Se você estiver usando o Active Directory (AD), precisa desabilitar a opção Habilitar logon automático (Microsoft SSPI).
- **Para autenticação SAML de servidor e autenticação SAML específica ao site:**
    
    - **Ao usar um armazenamento de identidade local**, é importante que você use um nome de usuário que tenha formatação de endereço de e-mail.O uso de um endereço de e-mail completo ajudará a garantir a exclusividade do nome de usuário no Tableau Server, mesmo se dois usuários tiverem o mesmo prefixo de e-mail, mas em domínios de e-mail diferentes.Para garantir a exclusividade nas identidades, aproveite a formatação completa do endereço de e-mail em ambos os sistemas ou atualize o Tableau Server para a versão 2022.1.x ou posterior e execute o trabalho [migração de identidade](https://help.tableau.com/current/server/pt-br/identity_migration.htm) em segundo plano.
    - **Em um ambiente de vários sites**, todos os usuários autenticam por meio do SAML IdP configurado no nível do site.Nesse cenário, você especifica um IdP SAML padrão em todo o servidor para usuários que pertencem a vários sites.Para configurar esse cenário, o Tableau Server deve ser configurado com um repositório de identidades local.
    - **Ignorar domínio ao corresponder o atributo de nome de usuário SAML**.A partir das versões 2021.4.21, 2022.1.17, 2022.3.9 e 2023.1.5 do Tableau Server, você pode configurar o Tableau Server para ignorar a parte do domínio do atributo nome de usuário ao combinar o nome de usuário do provedor de identidade (IdP) com uma conta de usuário no Tableau Server.Por exemplo, o atributo de nome de usuário no IdP pode ser `alice@example.com` para corresponder a um usuário chamado `alice` no Tableau Server.Ignorar a parte do domínio do atributo nome de usuário poderá ser útil se você já tiver usuários definidos no Tableau Server que correspondam à parte do prefixo do atributo nome de usuário, mas não à parte do domínio do atributo nome de usuário.
        
        **Importante**: não recomendamos nome de domínio sem tomar precauções.Especificamente, verifique se os nomes de usuário são exclusivos em todos os domínios configurados que você criou no seu IdP.Configurar o Tableau Server para ignorar o nome de domínio pode resultar em login não intencional do usuário. Considere o caso em que seu IdP foi configurado para vários domínios (por exemplo, `example.com` e `tableau.com`).Se dois usuários com o mesmo nome, mas contas de usuário diferentes (por exemplo, `alice@tableau.com` e `alice@example.com`) estiverem na sua organização, poderá haver uma incompatibilidade de mapeamento.
        
        Para configurar o Tableau Server para ignorar os nomes de domínio no atributo de nome de usuário do IdP, defina `wgserver.ignore_domain_in_username_for_matching` como `true`.Para obter mais informações, consulte [wgserver.ignore\_domain\_in\_username\_for\_matching](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#ignore_domain).
        
        **Observações:**
        
        - Este comando só funciona em implantações do Tableau Server que estão em `legacy-identity-mode` ou implantações que não foram atualizadas por meio do [migração de identidade](https://help.tableau.com/current/server/pt-br/identity_migration.htm) para usar o Serviço de Identidade.
        - Ao alterar o comando tsm para ignorar o nome de domínio no atributo nome de usuário, todos os nomes de usuário no Tableau Server deverão ter um nome de domínio.

**Observação**: a [REST API](https://onlinehelp.tableau.com/current/api/rest_api/en-us/help.htm) e o [tabcmd](http://onlinehelp.tableau.com/current/server/pt-br/tabcmd.htm) não oferecem suporte ao logon único (SSO) do SAML.Para fazer logon, especifique o nome e a senha de um usuário criados no servidor.O usuário pode ser gerenciado pelo repositório de identidades local ou por um repositório de identidades externo, dependendo de como configurou o Tableau Server.As chamadas de REST API ou tabcmd terão as permissões do usuário pelo qual você faz logon.

## Notas e requisitos de compatibilidade do SAML

- **Nomes de usuário correspondentes**: o nome de usuário armazenado no Tableau Server deve corresponder ao atributo de nome de usuário configurado enviado pelo IdP na asserção SAML.Por padrão, o Tableau Server espera que a declaração de entrada contenha um atributo denominado "nome de usuário" com as informações desse usuário.Por exemplo, se o nome de usuário de Jane Smith estiver armazenado no PingFederate como jsmith, também deverá ser armazenado no Tableau Server como jsmith.
    
    **Ao configurar SAML durante a autenticação**
    
    Se estiver configurando o SAML como parte da instalação inicial do Tableau Server, verifique se a conta que você planeja usar existe no IdP antes de executar a instalação.Durante a instalação do Tableau Server, crie a conta de administrador do servidor.
    
    **Ao executar vários domínios**
    
    Se você usar um Active Directory ou repositório de identidades externo LDAP e estiver em execução em vários domínios (isto é, os usuários pertencem a vários domínios ou a instalação do Tableau Server inclui vários domínios), o IdP deve enviar os atributos do nome _e_ domínio do usuário para um usuário na asserção SAML.Esses atributos de nome de usuário e domínio devem corresponder exatamente ao nome de usuário e domínio armazenados no Tableau Server.Execute _um_ destes procedimentos:
    
    - Definir `domain\username` no campo de nome de usuário
    - Defina o domínio no campo de domínio e defina o nome de usuário no campo de nome de usuário
    
    Ao definir o atributo de domínio, você pode usar o nome de domínio totalmente qualificado (FQDN) ou o nome abreviado.
    
    Onde o domínio não for especificado, ele será considerado o domínio padrão.
    
    Para obter mais informações, consulte [Suporte a vários domínios](https://help.tableau.com/current/server/pt-br/users_manage_ad.htm#multiple_domains) e a seção "Asserções de correspondência" na guia **Usar TSM CLI** de [Configurar SAML em todo o servidor](https://help.tableau.com/current/server/pt-br/config_saml.htm).
- **Algoritmo de assinatura**: o Tableau Server usa o algoritmo de assinatura SHA256.
- **Logout único (SLO)**: o Tableau Server é compatível com SLO iniciado por provedor de serviços (SP) e SLO iniciado por provedor de identidade (IdP) para SAML em todo o servidor e SAML específico do site.
    
    Para garantir que o SLO funcione conforme o esperado, a associação HTTP POST-SAML é necessária.Para obter mais informações, consulte a seção [Associação HTTP-POST](#binding) abaixo.Para obter suporte na solução de problemas de SLO, consulte o artigo [Logout único iniciado por IDP não se comporta como esperado](https://help.salesforce.com/s/issue?id=a02Ka00000mmzqj) da base de conhecimento.
- **Tipos de autenticação externa**: o Tableau Server oferece suporte ao uso de um tipo de autenticação externa ao mesmo tempo.
- **SSL mútua**: o Tableau Server não suporta SSL mútuo (SSL bidirecional) e SAML juntos.Caso queira usar o SSL mútuo, configure esta opção no IdP.
- **Codificação de asserções**: as asserções devem ser codificadas por UTF-8.
- **Asserções de criptografia e SAML**:
    
    - **SAML em todo servidor**: quando Tableau Server é configurado para SAML em todo o servidor, o Tableau Server aceita asserções criptografadas do IdP.As asserções de criptografia são habilitadas pelo certificado que você carrega como parte da configuração inicial para SAML em todo o servidor.Solicitações e respostas SAML podem ser enviadas por HTTP ou HTTPS.
    - **SAML em todo site**: quando o Tableau Server é configurado para SAML em todo o site, o Tableau Server não aceita asserções criptografadas do IdP.No entanto, todas as solicitações e respostas da SAML são enviadas pelo HTTPS para proteger a comunicação com o IdP.Solicitações e respostas HTTP não são suportadas.
- **Identidade do usuário no Tableau Server para usuários do tabcmd**: conforme descrito na seção [Requisitos de gerenciamento de usuário](#saml_user_mgmt) acima, para usar o tabcmd, faça logon com um usuário definido no servidor.Não é possível usar contas SAML com o **tabcmd**.
- **Uso do SAML SSO com Tableau Desktop**: por padrão, o Tableau Desktop permite a autenticação SAML iniciada em SP.
    
    Caso seu IdP não suporte esta funcionalidade, é possível desabilitar o logon com SAML para Tableau Desktop usando o comando a seguir:
    
    `tsm authentication saml configure --desktop-access disable`
    
    Para obter mais informações, consulte [tsm authentication saml <commands>](https://help.tableau.com/current/server/pt-br/cli_authentication_tsm.htm#TSMsaml).
- **Instalações distribuídas**: versões TSM do Tableau Server (2018.2 e mais recente) usam o Serviço de arquivos do cliente para compartilhar arquivos em um cluster de vários nós.Depois de configurar o SAML no nó inicial do cluster, o Serviço de arquivo do cliente distribuirá arquivos de certificado principais para os outros nós.
- **URL de logon**: para que os usuários possam fazer logon, o seu IdP deve ser configurado com o endpoint de Login do SAML que envia uma solicitação POST para a seguinte URL:
    
    `https://<tableauserver>/wg/saml/SSO/index.html`.
- **URL de logout**: para que os usuários possam fazer logout após o logon com o SAML (logout único ou SLO), seu IdP deve ser configurado com um endpoint de Logout do SAML que envia uma solicitação POST para a URL a seguir:
    
    `https://<tableauserver>/wg/saml/SingleLogout/index.html`.
    
    **Observação:** o Tableau Server é compatível com SLO iniciado por provedor de serviços (SP) e SLO iniciado por provedor de identidade (IdP) para SAML em todo o servidor e SAML específico do site.
- **URL de redirecionamento pós-logout**: por padrão, quando um usuário faz logout do Tableau Server, a página de logon é exibida. 
    
    Para exibir uma página diferente após o logout, use o comando `tsm authentication saml configure` com a opção `-su` ou `--signout-url`.
    
    - Para especificar uma URL absoluta, use uma URL totalmente qualificada que comece com `http://` ou `https://`, como neste exemplo:
        
        `tsm authentication saml configure -su https://example.com`
    - Para especificar uma URL relativa Tableau Server, use uma página que inicie com um / (slash):
        
        `tsm authentication saml configure -su /ourlogoutpage.html`
- **Active Directory Federation Service (AD FS)**: é necessário configurar o AD FS para retornar atributos adicionais para a autenticação do Tableau com SAML.Os atributos ID do nome e nome de usuário podem ser mapeados no mesmo atributo AD: SAM-Account-Name
    
    Para obter informações sobre configuração, consulte [Configurar SAML com AD FS no Tableau Server](https://help.tableau.com/current/server/pt-br/saml_config_adfs_server.htm).
- **AuthNContextClassRef** : AuthNContextClassRef é um atributo SAML opcional que impõe a validação de certos "contextos" de autenticação em fluxos iniciados pelo IdP.Você pode definir valores separados por vírgulas para este atributo com TSM.Quando esse atributo é definido, o Tableau Server valida que a resposta SAML contém pelo menos um dos valores listados.Se a resposta SAML não contiver um dos valores configurados, a autenticação será rejeitada, mesmo que o usuário tenha autenticado com sucesso com o IdP.
    
    Deixar esse atributo opcional em branco resultará em comportamento padrão: qualquer resposta SAML autenticada com sucesso resultará em um usuário sendo concedido a uma sessão dentro do Tableau Server.
    
    Este valor é compatível somente com SAML em todo o servidor.Se o SAML do site estiver configurado, o atributo `AuthNContextClassRef` será ignorado.
    
    - Para definir esse valor com a interface da Web TSM, consulte [Configurar SAML em todo o servidor](https://help.tableau.com/current/server/pt-br/config_saml.htm).
    - Para definir esse valor com [tsm configuration set](https://help.tableau.com/current/server/pt-br/cli_configuration_tsm.htm#TSMSet), use a chave `wgserver.saml.authcontexts`, para definir uma lista de valores separada por vírgula.
    - Para definir esse valor com um arquivo de configuração JSON, consulte [Entidade samlSettings](https://help.tableau.com/current/server/pt-br/entity_saml.htm).

## Usar logon único SAML em aplicativos de clientes do Tableau

Os usuários do Tableau Server com credenciais do SAML podem fazer logon no servidor do aplicativo do Tableau Desktop ou do Tableau Mobile.Para obter total compatibilidade, é recomendável que a versão do aplicativo do cliente Tableau corresponda à do servidor.Para se conectarem por meio do SAML específico ao site, os usuários devem executar a versão 10.0 ou posterior do aplicativo do cliente do Tableau.

A conexão com o Tableau Server a partir do Tableau Desktop ou do Tableau Mobile usa uma conexão iniciada pelo provedor de serviços (SP).

### Redirecionamento de usuários autenticados de volta aos clientes do Tableau

Quando um usuário faz logon no Tableau Server (usando um fluxo de trabalho iniciado por SP), Tableau Server envia uma solicitação SAML (`AuthnRequest`) para o IdP, que inclui o valor **RelayState** do aplicativo do Tableau. Se o usuário fez logon no Tableau Server a partir de um cliente do Tableau, como Tableau Desktop ou Tableau Mobile, é importante que o valor RelayState seja retornado na resposta SAML do IdP ao Tableau para direcionar os usuários para um recurso específico do Tableau.

Quando o usuário inicia o processo de logon para o Tableau Server diretamente do IdP (usando um fluxo de trabalho iniciado pelo IdP), o IdP pode incluir um valor **RelayState** na resposta SAML para direcionar os usuários para um recurso específico do Tableau. Por exemplo, o valor RelayState pode ser definido como `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`.

Quando o valor RelayState não é retornado corretamente nestes cenários, o usuário é direcionado para a página inicial do Tableau Server no navegador da Web, em vez de ser redirecionado para o aplicativo no qual fez logon.

Trabalhe com o provedor de identidades e a equipe de TI interna para confirmar se esse valor será incluído como parte da resposta SAML do IdP e mantido por qualquer dispositivo de rede (como um proxy ou balanceador de carga) que reside entre o IdP e Tableau Server.

## Requisitos de dados em XML

Como parte da configuração de SAML, há troca de metadados XML entre o Tableau Server e o IdP.Esses metadados XML são usados para verificar as informações de autenticação de um usuário, quando ele inicia o processo de logon no Tableau Server.

O Tableau Server e o IdP geram seus próprios metadados.Cada conjunto de metadados deve conter as informações descritas na seguinte lista.Se um dos conjuntos estiver com informações ausentes, poderão ocorrer erros ao configurar o SAML ou quando os usuários tentarem fazer logon.

### HTTP-POST

Para SAML em todo o servidor, o Tableau Server oferece suporte somente a solicitações HTTP POST para comunicações SAML.No documento XML de metadados do SAML que é exportado pelo IdP, o atributo `Binding` precisa ser configurado como HTTP-POST

**Observações:**

- O Tableau Server não oferece suporte à associação HTTP-REDIRECT para logout único (SLO).Mais especificamente, a associação HTTP-REDIRECT não é compatível com SLO iniciados por SP (quando um usuário clica em Sair do diretório do Tableau Server) ou SLO iniciados por IdP (quando um usuário faz logout do provedor de identidade).Alguns provedores de identidade podem usar a associação HTTP-REDIRECT para solicitações de SLO.O uso de HTTP-REDIRECT para SLO fará com que o logout falhe porque o Tableau Server não processará corretamente as solicitações de logout enviadas via HTTP-REDIRECT.Verifique se o IdP está configurado para usar a associação HTTP-POST em todas as comunicações SAML.
- O SAML específico do site oferece suporte à associação HTTP-Redirect.Para obter mais informações, consulte [Configurar SAML para um site específico](https://help.tableau.com/current/server/pt-br/saml_site_specific.htm).

- Com o atributo `Binding` definido como `HTTP-POST`, os metadados do SAML exportados pelo Tableau Server e pelo IdP devem conter os elementos a seguir.
    
    - O elemento que especifica a URL para a qual o IdP vai redirecionar após a autenticação ser efetuada com êxito.Isso é necessário nos metadados do Provedor de serviços, não nos metadados do Provedor de identidade.
        
        `<md:AssertionConsumerService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://<tableau-server>/wg/saml/SSO/index.html index="0" isDefault="true"/>`
        
        Para o SAML do site, o endpoint `Location` é `/samlservice/public/sp/metadata?alias=<site alias>`.
    - O elemento de endpoint de logoff aparece nos metadados do Tableau Server e especifica a URL que o IdP usará para o endpoint de logout do Tableau Server:Se esse elemento não estiver nos metadados IdP, o Tableau Server não poderá negociar um endpoint de logoff com o IdP e o recurso Logoff do SAML não estará disponível no Tableau Server:
        
        `<md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/slo"`
    - Verifique se o XML de IdP inclui um elemento SingleSignOnService, no qual a associação é definida para `HTTP-POST`, conforme o exemplo a seguir:
        
        `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`
    - Esse elemento deve aparecer nos metadados IdP e especifica a URL que o Tableau Server usará para o endpoint de logout do IdP.
        
        `<md:SingleLogoutService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/slo"/>`

### Atributo com nome _username_

Configure o IdP para retornar uma asserção que inclua o atributo `username` no elemento `saml:AttributeStatement`.O tipo de atributo da asserção deve ser `xs:string` (_não_ deve ser digitado como `xs:any`).

Veja o exemplo a seguir.

<saml:Assertion _assertion-element-attributes_\>
  <saml:Issuer>_issuer-information_</saml:Issuer>
  <Signature xmlns="http://www.w3.org/2000/09/xmldsig#">
    ...
  </Signature>
  <saml:Subject>
    ...
  </saml:Subject>
  <saml:Conditions _condition-attributes_ >
    ...
  </saml:Conditions>
  <saml:AuthnStatement _authn-statement-attributes_ >
    ...
  </saml:AuthnStatement>

  <saml:AttributeStatement>
    <saml:Attribute Name="username" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:basic">
    <saml:AttributeValue xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="xs:string">
          **_user-name_**
    </saml:AttributeValue>
    </saml:Attribute>
  </saml:AttributeStatement>
</saml:Assertion>

Por padrão, o Tableau Server lerá o atributo `username` no AuthNResponse que retornou do Idp.No entanto, alguns IdPs podem retornar um atributo diferente que é indicado para identificar o usuário.

Para alterar o atributo SAML que passa o valor `username`, execute o comando TSM a seguir:

`tsm authentication saml map-assertions --user-name <USER-NAME>`.

Consulte [tsm authentication](https://help.tableau.com/current/server/pt-br/cli_authentication_tsm.htm#tsm).

### Associação dinâmica a grupos usando asserções SAML

A partir de Tableau Server 2024.2, se SAML (ou site SAML) está configurado e a configuração do recurso habilitada (em todo o servidor ou em nível de site), você poderá controlar dinamicamente a associação ao grupo por meio de declarações personalizadas incluídas na resposta XML SAML enviada pelo provedor de identidade (IdP).

Quando configurado, durante a autenticação do usuário, o IdP envia a asserção SAML que contém duas declarações personalizadas de associação de grupo: grupo (`https://tableau.com/groups`) e nomes de grupos (por exemplo, "Grupo1" e "Grupo2") para inserir o usuário. O Tableau valida a declaração e, em seguida, permite o acesso aos grupos e ao conteúdo cujas permissões dependem desses grupos.

Para mais informações, veja [Associação dinâmica a grupos usando asserções](https://help.tableau.com/current/server/pt-br/groups_create_local.htm#assertions).

**Exemplo de resposta SAML XML**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="https://tableau.com/groups"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group1
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">Group2
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>

### Atributos do usuário em asserções SAML

A partir do Tableau Sever 2026.2, quando configurado e a configuração do recurso estiver habilitada, você poderá passar asserções de atributos de usuários na resposta SAML XML enviada pelo provedor de identidade (IdP) para o Tableau Server durante o logon. Esses atributos de usuário podem ser usados com as funções de atributo de usuário do Tableau (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) para controlar e personalizar dinamicamente o conteúdo. O Tableau valida a asserção e, em seguida, permite o acesso ao conteúdo.

Para obter mais informações, consulte [Personalizar e controlar o acesso aos dados usando atributos de usuário](https://help.tableau.com/current/server/pt-br/config_saml.htm#user_attributes)..

**Exemplo de resposta SAML XML**

<saml2p:Response
  xmlns:saml2p="urn:oasis:names:tc:SAML:2.0:protocol"
    .....
    .....
  <saml2:Assertion
    .....
    .....
    xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion"
    <saml2:AttributeStatement
  		xmlns:saml2="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml2:Attribute
    		Name="Region"
			NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South
			</saml2:AttributeValue>
			<saml2:AttributeValue
				xmlns:xs="http://www.w3.org/2001/XMLSchema"
				xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
				xsi:type="xs:string">South West
			</saml2:AttributeValue>
    	<saml2:Attribute>
    </saml2:AttributeStatement>
  </saml2:Assertion>
</saml2p:Response>