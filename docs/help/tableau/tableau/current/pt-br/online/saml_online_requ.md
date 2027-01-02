---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3f7d150d93ba7ba66afd6cf882955a9df89770104d6da81e170474d0fa96bad
title: Requisitos do SAML para o Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/saml_online_requ.md
canonical_url: https://help.tableau.com/current/online/pt-br/saml_online_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41394689b6c68d29410d59cc70dcc956c6817680b72061b790ae0322f3a068e
description: Review the SAML requirements for Tableau Cloud and TCM.
---
[Pular para o conteúdo principal](#main-content)

# Requisitos do SAML para o Tableau Cloud

Antes de configurar o SAML para o Tableau Cloud ou Tableau Cloud Manager (TCM), obtenha o que é necessário para atender aos requisitos.

- [Requisitos do provedor de identidades (IdP) para a configuração do Tableau](#idp-reqs)
- [Notas e requisitos de compatibilidade do SAML](#compatibility-notes)
- [Usar logon único SAML em aplicativos clientes do Tableau](#saml-sso-tableau-client)
- [Efeitos da alteração do tipo de autenticação no Tableau Bridge](#bridge-consequences)
- [Requisitos de dados em XML](#xml-data-reqs)

**Observação:** a configuração separada e a integração do aplicativo são necessárias para habilitar a autenticação SAML para Tableau Cloud e TCM.

## Requisitos do provedor de identidades (IdP) para a configuração do Tableau

Para configurar o Tableau Cloud ou TCM para SAML, você precisa do seguinte:

- **SSO com MFA está habilitado.** A partir de fevereiro de 2022, a autenticação multifator (MFA) por meio do seu provedor de identidade SSO (IdP) SAML é um requisito do Tableau.
    
    > [!WARNING]
    > 
    > **Importante:** além desses requisitos, recomendamos que você dedique uma conta de administrador do site sempre configurada para a [TableauID com MFA](https://help.tableau.com/current/online/pt-br/to_security_mfa.htm). Em caso de um problema com o SAML ou o IdP, uma conta do Tableau dedicada com MFA garante que você sempre terá acesso ao seu site.
- Acesso do administrador ao site do Tableau Cloud ou locatário. Você deve ter acesso de administrador ao site do Tableau Cloud ou locatário no qual deseja habilitar o SAML.
- Lista de usuários do SSO para acessar o Tableau Cloud ou TCM. Você deve coletar os nomes de usuário (em formato de endereço de e-mail) para os usuários aos quais você deseja permitir acesso de logon único (SSO) ao Tableau.
- Conta de IdP que suporta SAML 2.0. Você precisa de uma conta com um provedor de identidades externo. Alguns exemplos incluem PingFederate, SiteMinder e Open AM. O IdP deve aceitar o SAML 2.0. Você deve ter acesso de administrador para essa conta.
- SHA256 é usado como algoritmo de assinatura. Desde maio de 2020, o Tableau bloqueia asserções de IdP e certificados que são assinados com o algoritmo SHA-1.
- Provedor IdP compatível com a importação e exportação de metadados XML. Embora um arquivo de metadados criado manualmente possa funcionar, o suporte técnico do Tableau não pode ajudar com a solução de problemas ou a geração do arquivo.
- Provedor de IdP que impõe uma idade máxima de token de 24 dias ou menos (2073600 segundos). Se o IdP permitir uma idade máxima de tokens que seja maior do que a configuração de idade máxima no Tableau (2073600 segundos), então o Tableau não reconhecerá o token como válido. Nesse cenário, os usuários receberão mensagens de erro (_Falha ao entrar. Tente novamente._) ao tentar fazer SIGN no Tableau Cloud ou TCM.

## Notas e requisitos de compatibilidade do SAML

- Iniciado por SP ou IdP: o Tableau aceita a autenticação SAML iniciada no provedor de identidade (IdP) ou provedor de serviços (SP).
- **Logout único (SLO)**: o Tableau oferece suporte a SLO iniciado por provedor de serviços (SP) e SLO iniciado por provedor de identidade (IdP).
    
    **Observação:** para obter a URL do SLO para seu site ou locatário, baixe e consulte o arquivo XML de metadados que seu site do Tableau Cloud ou locatário gera. Você pode localizar isso indo até _um_ dos locais a seguir:
    
    - No Tableau Cloud, Configurações > Autenticação > Nova configuração ou Editar configuração.
    - No TCM, Configurações > Autenticação.
- tabcmd e REST API: para usar o [tabcmd](https://help.tableau.com/current/online/pt-br/tabcmd.htm) ou a [REST API do Tableau](https://help.tableau.com/current/api/rest_api/pt-br/help.htm "Abre a ajuda da API REST em uma nova guia"), os usuários devem fazer logon no Tableau Cloud usando uma token de acesso pessoal (PAT). Para usar o [API REST do Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/pt-br/reference/index.html "Abre a ajuda da API REST do TCM em uma nova guia"), os usuários devem fazer login no TCM usando um token de acesso pessoal (PAT).
- Asserções criptografadas: o Tableau oferece suporte a asserções criptografadas ou em texto simples.
- **Reconfiguração do Tableau Bridge obrigatória:** o Tableau Bridge é compatível com a autenticação SAML, mas uma alteração de autenticação requer a reconfiguração do cliente do Bridge. Para obter informações, consulte [Efeitos da alteração do tipo de autenticação no Tableau Bridge](#bridge-consequences)
- **Algoritmo de assinatura exigido**: para todos os novos certificados SAML, o Tableau Cloud ou TCM requer o algoritmo de assinatura SHA256 (ou superior).
- **Tamanhos de chave RSA e curva ECDSA:** o certificado IdP precisa ter uma força de chave RSA de 2048 ou tamanho de curva ECDSA de 256.
- **Atributo NameID:** o Tableau requer o atributo NameID na resposta SAML.
- **Domínios personalizados:** Se você configurar um [Usar um domínio personalizado com Tableau Cloud](https://help.tableau.com/current/online/pt-br/custom_domain.htm) para o site do Tableau Cloud, deverá atualizar a ID da entidade e a URL do ACS do Tableau Cloud nas configurações do aplicativo do IDP para refletir o domínio personalizado. Por exemplo, se o seu domínio personalizado for `analytics.example.com`, atualize essas URLs para usar esse domínio em vez das URLs do Tableau Cloud padrão.

## Usar logon único SAML em aplicativos clientes do Tableau

**Observação:** se aplica somente ao Tableau Cloud.

Usuários do Tableau Cloud com credenciais SAML também podem fazer logon no site a partir do Tableau Desktop ou do aplicativo Tableau Mobile. Para melhor compatibilidade, recomenda-se que a versão da aplicação do cliente Tableau corresponda àquela do Tableau Cloud.

A conexão com o Tableau Cloud a partir do Tableau Desktop ou do Tableau Mobile usa uma conexão iniciada pelo provedor de serviços.

### Redirecionamento de usuários autenticados de volta aos clientes do Tableau

Quando um usuário faz logon no Tableau Cloud (usando um fluxo de trabalho iniciado por SP), Tableau Cloud envia uma solicitação SAML (`AuthnRequest`) para o IdP, que inclui o valor **RelayState** do aplicativo do Tableau. Se o usuário fez logon no Tableau Cloud a partir de um cliente do Tableau, como Tableau Desktop ou Tableau Mobile, é importante que o valor RelayState seja retornado na resposta SAML do IdP ao Tableau para direcionar os usuários para um recurso específico do Tableau.

Quando o usuário inicia o processo de logon para o Tableau Cloud diretamente do IdP (usando um fluxo de trabalho iniciado pelo IdP), o IdP pode incluir um valor **RelayState** na resposta SAML para direcionar os usuários para um recurso específico do Tableau. Por exemplo, o valor RelayState pode ser definido como `/#/site/[site-url]/views/[view-name]/[workbook-tab-name]`.

Quando o valor RelayState não é retornado corretamente nestes cenários, o usuário é direcionado para a página inicial do Tableau Cloud no navegador da Web, em vez de ser redirecionado para o aplicativo no qual fez logon.

Trabalhe com o provedor de identidades e a equipe de TI interna para confirmar se esse valor será incluído como parte da resposta SAML do IdP.

### Efeitos da alteração do tipo de autenticação no Tableau Bridge

Quando você altera o tipo de autenticação do site ou modifica o IdP, os publicadores que usam o Tableau Bridge para atualizações de extração agendadas precisarão desvincular e vincular novamente o cliente e autenticar novamente usando o novo método ou configuração de IdP.

Para planejamentos herdados, desvincular o cliente Bridge remove todas as fontes de dados, portanto, você deve configurar os planejamentos de atualização novamente. Para agendamentos online, após revincular o cliente, você deve reconfigurar o pool de clientes do Bridge.

A alteração no tipo de autenticação não afeta as consultas em tempo real do Bridge ou atualizações executadas diretamente do site do Tableau Cloud (como para os dados subjacentes na nuvem).

Recomendamos alertar os clientes do Bridge sobre alterações na autenticação do site antes de executar a ação. Caso contrário, eles serão notificados por meio de erros de autenticação rebebidos do cliente do Bridge, ou quando o cliente abrir uma área de fonte de dados em branco.

## Requisitos de dados em XML

Configure o SAML com documentos de metadados XML gerados pelo Tableau Cloud ou TCM e IdP. Durante o processo de autenticação, o IdP e o Tableau trocam informações de autenticação usando esses documentos XML. Se o XML não atende aos requisitos, erros podem ocorrer ao configurar o SAML ou quando os usuários tentarem fazer logon.

### HTTP POST e HTTP REDIRECT

Tableau Cloud ou o TCM aceita solicitações HTTP POST e REDIRECT para comunicações SAML. No documento XML de metadados SAML exportado pelo IdP, o atributo `Binding` pode ser definido como:

- HTTP-POST
- Redirecionamento HTTP
- HTTP-POST-SimpleSign

### Associação dinâmica a grupos usando asserções SAML

**Observação:** se aplica somente ao Tableau Cloud.

A partir de Junho de 2024 (Tableau 2024.2), se SAML está configurado e a configuração do recurso habilitada, você poderá controlar dinamicamente a associação ao grupo por meio de declarações personalizadas incluídas na resposta XML SAML enviada pelo provedor de identidade (IdP).

Quando configurado, durante a autenticação do usuário, o IdP envia a asserção SAML que contém duas declarações personalizadas de associação de grupo: grupo (`https://tableau.com/groups`) e nomes de grupos (por exemplo, "Grupo1" e "Grupo2") para inserir o usuário. O Tableau valida a declaração e, em seguida, permite o acesso aos grupos e ao conteúdo cujas permissões dependem desses grupos.

Para mais informações, veja [Associação dinâmica a grupos usando asserções](https://help.tableau.com/current/online/pt-br/to_add_users_groups.htm#assertions) .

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

### Atributos do usuário em asserções SAML

**Observação:** se aplica somente ao Tableau Cloud.

Desde de outubro de 2025 (Tableau 2025.3), quando configurado e a configuração do recurso estiver habilitada, você poderá passar asserções de atributos de usuários na resposta SAML XML enviada pelo provedor de identidade (IdP) para o Tableau Cloud durante o logon. Esses atributos de usuário podem ser usados com as funções de atributo de usuário do Tableau (`USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`) para controlar e personalizar dinamicamente o conteúdo. O Tableau valida a asserção e, em seguida, permite o acesso ao conteúdo.

Para obter mais informações, consulte [Personalizar e controlar o acesso aos dados usando atributos de usuário](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#user_attributes)..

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