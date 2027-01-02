---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e79e0a21db0d96865db3616de85146346f509ab34eb2fb14a9ba6f77b0ce50f1
title: Referência do tipo de evento de locatário do registro de atividades
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/pt-br/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6179d7d336629d8fb9dd9f51e506626bc5d14ebd7d5dd504d0f63043ad526098
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Referência do tipo de evento de locatário do registro de atividades

Este tópico descreve os tipos e atributos de evento de locatário do Registro de atividades. Para obter informações sobre eventos do site, consulte [Referência do tipo de evento de site do registro de atividades](https://help.tableau.com/current/online/pt-br/activity_log_schema.htm).

## Detalhes do tipo de evento

O conteúdo a seguir descreve os tipos de eventos e atributos do locatário no Registro de atividades. Use a lista de tipos de eventos em ordem alfabética à direita ou **ctrl/cmd-f** para ir diretamente às palavras-chave que você tem em mente.

**Observação:** os registros de data e hora dos eventos são registrados no padrão ISO 8601 UTC.

## Atributos comuns

A tabela contém atributos comuns para todos os eventos de locatário do Registro de atividades. Para atributos específicos de eventos, revise as tabelas de eventos individuais neste tópico.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>eventId</td><td>cadeia de caracteres</td><td>Identificador exclusivo do evento</td></tr><tr><td>eventOutcome</td><td>cadeia de caracteres</td><td>Representa o resultado final da operação. Os possíveis valores são:<ul><li><b>sucesso:</b> a tentativa de operação foi concluída com sucesso.</li><li><b>não autorizado:</b> o usuário iniciador não estava autorizado a executar a operação.</li><li><b>client_error:</b> a operação falhou devido a uma causa atribuível ao cliente/chamador. Por exemplo, parâmetros de solicitação de API inválidos, tempo limite de conexão do cliente ou limitação.</li><li><b>internal_error:</b> a operação falhou devido a um erro interno inesperado.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>cadeia de caracteres</td><td>Fornece detalhes adicionais sobre o resultado do evento</td></tr><tr><td>eventProcessedTime</td><td>cadeia de caracteres</td><td>Carimbo de data/hora de quando o evento ficou disponível no Registro de atividade. Para ver o carimbo de data/hora de quando o evento ocorreu, use o atributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>cadeia de caracteres</td><td>Carimbo de data/hora de quando o evento ocorreu</td></tr><tr><td>eventType</td><td>cadeia de caracteres</td><td>Tipo do evento</td></tr><tr><td>eventVersion</td><td>cadeia de caracteres</td><td>Versão do esquema do evento</td></tr><tr><td>initiatingSessionId</td><td>cadeia de caracteres</td><td>ID da sessão do usuário que iniciou a operação</td></tr><tr><td>initiatingUrl</td><td>cadeia de caracteres</td><td>URL associada à solicitação que iniciou a operação, como a URL de um ponto de extremidade da API REST que foi invocado.</td></tr><tr><td>initiatingUserAgent</td><td>cadeia de caracteres</td><td>Cabeçalho HTTP do agente do usuário associado à solicitação que iniciou a operação</td></tr><tr><td>initiatingUserDisplayName</td><td>cadeia de caracteres</td><td>ID do usuário que iniciou a operação</td></tr><tr><td>initiatingUserEmail</td><td>cadeia de caracteres</td><td>O endereço de e-mail do usuário que iniciou a operação</td></tr><tr><td>initiatingUserId</td><td>cadeia de caracteres</td><td>ID do usuário que iniciou a operação</td></tr><tr><td>initiatingUserIpAddress</td><td>cadeia de caracteres</td><td>Endereço IP do cliente remoto da solicitação que iniciou a operação. Um endereço IPv4 ou IPv6 válido.</td></tr><tr><td>initiatingUserRole</td><td>cadeia de caracteres</td><td>Nível de função ou privilégio que permitiu ao usuário iniciador executar a operação</td></tr><tr><td>podUri</td><td>cadeia de caracteres</td><td>Identificador uniforme de recurso (URI) do pod onde a operação ocorreu</td></tr><tr><td>siteId</td><td>cadeia de caracteres</td><td>ID do site do Tableau em que ocorreu a operação</td></tr><tr><td>siteName</td><td>cadeia de caracteres</td><td>Nome do local onde ocorreu a operação</td></tr><tr><td>siteUri</td><td>cadeia de caracteres</td><td>Identificador uniforme de recursos (URI) do site onde a operação ocorreu</td></tr><tr><td>tenantId</td><td>cadeia de caracteres</td><td>ID do locatário onde ocorreu a operação</td></tr><tr><td>tenantName</td><td>cadeia de caracteres</td><td>Nome do locatário em que ocorreu a operação</td></tr><tr><td>tenantUri</td><td>cadeia de caracteres</td><td>Identificador uniforme de recurso (URI) do locatário onde a operação ocorreu</td></tr><tr><td>traceUuid</td><td>cadeia de caracteres</td><td>UUID gerado automaticamente idêntico em todos os eventos em um lote, como várias permissões alteradas por uma única ação do usuário.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

O evento `batch_revoke_personal_access_token` ocorre quando um locatário é suspenso ou excluído, ou um usuário é removido.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>patUserId</td><td>cadeia de caracteres</td><td>ID do usuário cujos PATs foram revogados. Não incluído se os PATs foram revogados para todo o locatário.</td></tr></tbody></table>

## batch\_revoke\_session

O evento `batch_revoke_sessions` ocorre quando todas as sessões associadas a um locatário ou usuário são revogadas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>sessionUserId</td><td>cadeia de caracteres</td><td>ID do usuário cujas sessões foram revogadas. Não incluído se as sessões foram revogadas para todo o locatário.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

O evento `create_or_update_oidc_config` é registrado quando a configuração OIDC é alterada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indica se o segredo foi atualizado. O valor do segredo real não é registrado. Esse atributo ajuda os administradores a rastrear alterações em suas organizações, como aquelas que afetam a funcionalidade do sistema ou garantem que as rotações secretas agendadas sejam realizadas corretamente.</td></tr><tr><td>newSettingsValue</td><td>cadeia de caracteres</td><td>Novas definições de configuração OIDC</td></tr><tr><td>oldSettingsValue</td><td>cadeia de caracteres</td><td>Configurações anteriores do OIDC</td></tr><tr><td>resourceId</td><td>cadeia de caracteres</td><td>ID do recurso de uma configuração OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

O evento `create_or_update_saml_config` é registrado quando a configuração SAML é alterada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newSettingsValue</td><td>cadeia de caracteres</td><td>Novas definições de configuração SAML</td></tr><tr><td>oldSettingsValue</td><td>cadeia de caracteres</td><td>Configurações anteriores do SAML</td></tr><tr><td>resourceId</td><td>cadeia de caracteres</td><td>ID do recurso de uma configuração SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

O evento `create_or_update_uat_configuration` ocorre quando são feitas alterações na configuração do token da Web JSON (JWT) do token de acesso unificado (UAT). Esse evento é usado para rastrear alterações para segurança, conformidade e solução de problemas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>configId</td><td>cadeia de caracteres</td><td>Identificador exclusivo (UUID) da configuração de UAT JWT</td></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indica se o segredo foi atualizado. O valor do segredo real não é registrado. Esse atributo ajuda os administradores a rastrear as alterações nos valores de chave pública ou jwks_uri.</td></tr><tr><td>issuer</td><td>cadeia de caracteres</td><td>Valor de declaração de emissor do JWT. Usado para identificar o IdP afetado pela alteração de configuração.</td></tr><tr><td>newSettingsValue</td><td>cadeia de caracteres</td><td>Novas definições de configuração de UAT JWT. Os valores são JSON serializados e excluem chaves confidenciais, como publicKey e publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>cadeia de caracteres</td><td>Definições de configuração de UAT JWT anteriores. Os valores são JSON serializados e excluem chaves confidenciais, como publicKey e publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

O evento `create_personal_access_token` ocorre quando um token acesso pessoal (PAT) é gerado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>expiresAt</td><td>cadeia de caracteres</td><td>O registro de data e hora em que o PAT expira. Não incluído se a tentativa de criação falhou.</td></tr><tr><td>ID do token</td><td>cadeia de caracteres</td><td>ID do PAT criado. Não incluído se a tentativa de criação falhou.</td></tr><tr><td>tokenName</td><td>cadeia de caracteres</td><td>Nome da PAT</td></tr></tbody></table>

## create\_private\_connection

O evento `create_private_connection` ocorre quando uma conexão privada é criada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>description</td><td>cadeia de caracteres</td><td>Descrição da conexão privada</td></tr><tr><td>Nome do serviço de ponto de extremidade</td><td>cadeia de caracteres</td><td>Nome de serviço do endpoint AWS da conexão privada</td></tr><tr><td>nome</td><td>cadeia de caracteres</td><td>Nome da conexão privada</td></tr><tr><td>privateConnectionId</td><td>cadeia de caracteres</td><td>ID da conexão privada criada</td></tr><tr><td>region</td><td>cadeia de caracteres</td><td>Região AWS onde a conexão privada é criada</td></tr></tbody></table>

## create\_site

O evento `create_site` ocorre quando um site é criado em um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## create\_tenant

O evento `create_tenant` ocorre quando um locatário é criado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## create\_user

O evento `create_user` ocorre quando um novo usuário é criado em um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>email</td><td>cadeia de caracteres</td><td>E-mail do usuário adicionado ao locatário</td></tr><tr><td>language</td><td>cadeia de caracteres</td><td>Código de idioma do usuário adicionado ao locatário</td></tr><tr><td>locale</td><td>cadeia de caracteres</td><td>Código do usuário adicionado ao locatário</td></tr><tr><td>userId</td><td>cadeia de caracteres</td><td>Identificador exclusivo do usuário adicionado ao locatário</td></tr><tr><td>userName</td><td>cadeia de caracteres</td><td>Nome de usuário do usuário adicionado ao locatário</td></tr></tbody></table>

## create\_uat\_revocation

O evento `create_uat_revocation` ocorre quando um token da Web JSON (JWT) é adicionado à lista de bloqueio. Esse evento é usado para rastrear alterações para conformidade de segurança e controle de acesso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>revokedJwtRecords</td><td>cadeia de caracteres</td><td>Matriz JSON de registros de JWT adicionados à lista de bloqueio. Cada registro contém “jti” (JWT ID) e “exp” (carimbo de data/hora de expiração em segundos da época Unix).</td></tr></tbody></table>

## delete\_oidc\_config

O evento `delete_oidc_config` ocorre quando a configuração do OIDC é excluída.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>idpConfigurationId</td><td>cadeia de caracteres</td><td>ID da configuração do IdP</td></tr><tr><td>idpConfigurationName</td><td>cadeia de caracteres</td><td>Nome da configuração do IdP</td></tr><tr><td>resourceId</td><td>cadeia de caracteres</td><td>ID do recurso da configuração do OIDC</td></tr></tbody></table>

## delete\_private\_connection

O evento `delete_private_connection` O ocorre quando uma conexão privada é excluída em um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>privateConnectionId</td><td>cadeia de caracteres</td><td>ID da conexão privada excluída</td></tr></tbody></table>

## delete\_saml\_config

O evento `delete_saml_config` ocorre quando a configuração do SAML é excluída.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>idpConfigurationId</td><td>cadeia de caracteres</td><td>ID da configuração do IdP</td></tr><tr><td>idpConfigurationName</td><td>cadeia de caracteres</td><td>Nome da configuração do IdP</td></tr><tr><td>resourceId</td><td>cadeia de caracteres</td><td>ID do recurso da configuração do SAML</td></tr></tbody></table>

## delete\_site

O evento `delete_site` ocorre quando um site é excluído de um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## delete\_tenant

O evento `delete_tenant` ocorre quando um locatário é excluído.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## delete\_user

O evento `delete_user` ocorre quando um usuário é excluído de um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>email</td><td>cadeia de caracteres</td><td>E-mail do usuário removido</td></tr><tr><td>userId</td><td>cadeia de caracteres</td><td>ID do usuário removido</td></tr><tr><td>userName</td><td>cadeia de caracteres</td><td>Nome de usuário do usuário removido</td></tr></tbody></table>

## delete\_uat\_configuration

O evento `delete_uat_configuration` ocorre quando uma configuração de token da Web JSON (JWT) é removida para um provedor de identidade (IdP). Esse evento é usado para rastrear alterações para segurança, conformidade e monitoramento de acesso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>configId</td><td>cadeia de caracteres</td><td>Identificador exclusivo (UUID) da configuração de UAT JWT excluído</td></tr><tr><td>issuer</td><td>cadeia de caracteres</td><td>Valor de declaração de emissor do JWT da configuração excluída. Usado para identificar o IdP afetado.</td></tr></tbody></table>

## delete\_uat\_revocation

O evento `delete_uat_revocation` ocorre quando um token da Web JSON (JWT) é excluído da lista de bloqueio.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>jti</td><td>cadeia de caracteres</td><td>JWT ID excluído da lista de bloqueio</td></tr></tbody></table>

## get\_sites

O evento `get_sites` ocorre quando uma lista de sites sob um locatário é solicitada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## get\_users

O evento `get_user` ocorre quando uma lista de usuários dentro de um locatário ou site é solicitada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## jwt\_login

O evento `jwt_login` ocorre ao fazer logon no Tableau Cloud Manager (TCM) usando um token da Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>jti</td><td>cadeia de caracteres</td><td>Declaração de JWT ID. Usada para rastrear o token ao fazer logon no TCM.</td></tr><tr><td>jwtType</td><td>cadeia de caracteres</td><td>Tipo de JWT usado para a solicitação de logon</td></tr><tr><td>newSessionId</td><td>cadeia de caracteres</td><td>ID da sessão criada pela solicitação de logon. Esse atributo não está incluso para tentativas de logon com falha.</td></tr></tbody></table>

## list\_personal\_access\_tokens

O evento `list_personal_access_tokens` ocorre quando todos os tokens de acesso pessoal (PATs) válidos no Tableau Cloud Manager (TCM) são solicitados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## merge\_tenant

O evento `merge_tenant` ocorre quando um locatário do Tableau Cloud Manager é mesclado a outro locatário. Essa consolidação permite que os administradores de nuvem gerenciem todos os sites sob um único locatário e se beneficiem da governança unificada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>sourceTenantId</td><td>cadeia de caracteres</td><td>ID do locatário de origem na operação de mesclagem</td></tr><tr><td>sourceTenantName</td><td>cadeia de caracteres</td><td>Nome do locatário de origem na operação de mesclagem</td></tr><tr><td>sourceTenantUri</td><td>cadeia de caracteres</td><td>Identificador uniforme de recurso (URI) do locatário de origem na operação de mesclagem</td></tr></tbody></table>

## migrate\_site

O evento `migrate_site` ocorre quando um site é migrado para um locatário.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## personal\_access\_token\_login

O evento `personal_access_token_login` ocorre quando um token de acesso pessoal (PAT) é usado para fazer logon no Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newSessionId</td><td>cadeia de caracteres</td><td>ID da sessão criada por esta solicitação de login. Não incluído se o login falhou.</td></tr><tr><td>ID do token</td><td>cadeia de caracteres</td><td>ID do PAT usado para fazer login</td></tr><tr><td>tokenName</td><td>cadeia de caracteres</td><td>Nome da PAT</td></tr></tbody></table>

## reactivate\_site

O evento `reactivate_site` ocorre quando um site em um locatário é reativado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## revoke\_personal\_access\_token

O evento `revoke_personal_access_token` ocorre quando um token de acesso pessoal (PAT) é revogado no Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>ID do token</td><td>cadeia de caracteres</td><td>ID do PAT revogado</td></tr><tr><td>tokenName</td><td>cadeia de caracteres</td><td>Nome da PAT</td></tr></tbody></table>

## revoke\_session

O evento `revoke_session` ocorre quando um usuário é desconectado devido a uma sessão revogada, como um usuário que efetua logout explicitamente ou a sessão expira.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td colspan="3">Este evento usa apenas atributos comuns. Para obter mais informações, consulte a seção <a href="#common-attributes">tabela de recursos</a> neste tópico.</td></tr></tbody></table>

## site\_capacity\_change

O evento `site_capacity_change` ocorre quando a alocação da capacidade de um site específico é alterada. Cada evento se aplica a um único tipo de capacidade. A alteração de várias capacidades produz um evento separado para cada uma.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>capacityName</td><td>cadeia de caracteres</td><td>Nome canônico do tipo de capacidade que foi alterado</td></tr><tr><td>newCapacityAmount</td><td>inteiro</td><td>Novo valor de capacidade alocado ao site</td></tr><tr><td>oldCapacityAmount</td><td>inteiro</td><td>Valor da capacidade anterior alocado para o site</td></tr></tbody></table>

## site\_capacity\_default\_change

O evento `site_capacity_default_change` ocorre quando a alocação de capacidade do site padrão é alterada no nível do locatário. O padrão se aplica a novos sites adicionados ao locatário e não altera os sites existentes. Como a alteração define o padrão do locatário em vez de modificar um site específico, os atributos `siteId`, `siteName` e `siteUri` são nulos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>capacityName</td><td>cadeia de caracteres</td><td>Nome canônico do tipo de capacidade que foi alterado</td></tr><tr><td>newCapacityAmount</td><td>inteiro</td><td>Novo valor de capacidade padrão</td></tr><tr><td>oldCapacityAmount</td><td>inteiro</td><td>Valor de capacidade padrão anterior</td></tr></tbody></table>

## site\_limits\_change

O evento `site_limits_change` ocorre quando os limites de capacidade de licença em nível de site para funções de site (Creator, Explorer ou Viewer) são alterados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newCreatorCapacity</td><td>inteiro</td><td>Novo valor para o limite de função do site Creator. Não incluído se o novo limite for o limite padrão da nuvem.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>O novo limite do Creator foi definido como o limite padrão da nuvem</td></tr><tr><td>newExplorerCapacity</td><td>inteiro</td><td>Novo valor para o limite de função do site Explorer. Não incluído se o novo limite for o limite padrão da nuvem.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>O novo limite do Explorer é definido como o limite padrão da nuvem</td></tr><tr><td>newViewerCapacity</td><td>inteiro</td><td>Novo valor para o limite de função do site Viewer. Não incluído se o novo limite for o limite padrão da nuvem.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>O novo limite de Viewer é definido como o limite padrão da nuvem</td></tr><tr><td>oldCreatorCapacity</td><td>inteiro</td><td>Valor anterior para o limite de função do site Creator. Não incluído se o limite anterior era o limite padrão da nuvem.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>O limite anterior do Creator foi definido como o limite padrão da nuvem</td></tr><tr><td>oldExplorerCapacidade</td><td>inteiro</td><td>Valor anterior para o limite de função do site Explorer. Não incluído se o limite anterior era o limite padrão da nuvem.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>O limite anterior do Explorer foi definido como o limite padrão da nuvem</td></tr><tr><td>oldViewerCapacity</td><td>inteiro</td><td>Valor anterior para o limite de função do site Viewer. Não incluído se o limite anterior era o limite padrão da nuvem.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>O limite do Viewer anterior foi definido como o limite padrão da nuvem</td></tr></tbody></table>

## suspend\_site

O evento `suspend_site` ocorre quando um site em um locatário é suspenso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>suspensionSource</td><td>cadeia de caracteres</td><td>Fonte para a suspensão do site</td></tr></tbody></table>

## tcm\_activity\_log\_access

O evento `tcm_activity_log_access` ocorre quando os dados do Log de atividades do Tableau Cloud Manager (TCM) são acessados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>eventProcessedTimeEnd</td><td>cadeia de caracteres</td><td>Hora de término (com base no registro de data e hora do processamento dos eventos) dos dados acessados. Se não for incluído, suponha que todos os dados disponíveis foram acessados.</td></tr><tr><td>eventProcessedTimeStart</td><td>cadeia de caracteres</td><td>Hora de início (com base no registro de data e hora do processamento dos eventos) dos dados acessados. Se não for incluído, suponha que todos os dados disponíveis foram acessados.</td></tr><tr><td>eventTypeAccessed</td><td>cadeia de caracteres</td><td>Tipo de eventos acessados. Se não for incluído, suponha que todos os dados disponíveis foram acessados.</td></tr></tbody></table>

## track\_private\_connection\_usage

O evento `track_private_connection_usage` monitora o uso da conexão privada em um locatário, registrando dados a cada hora.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>endpointId</td><td>cadeia de caracteres</td><td>A ID do endpoint da nuvem virtual privada (VPC) da conexão privada</td></tr><tr><td>Nome do serviço de ponto de extremidade</td><td>cadeia de caracteres</td><td>Nome de serviço do endpoint AWS da conexão privada</td></tr><tr><td>endpointServiceRegion</td><td>cadeia de caracteres</td><td>Região de serviço do endpoint AWS da conexão privada</td></tr><tr><td>usageQuantity</td><td>longo</td><td>A quantidade de dados transferidos por meio de uma conexão privada, em bytes. Esse valor reflete o uso da hora anterior à entrada do registro.</td></tr></tbody></table>

## update\_personal\_access\_token

O evento `update_personal_access_token` ocorre quando um token acesso pessoal (PAT) é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>expiresAt</td><td>cadeia de caracteres</td><td>O registro de data e hora em que o PAT expira</td></tr><tr><td>ID do token</td><td>cadeia de caracteres</td><td>ID do PAT criado. Não incluído se a tentativa de criação falhou.</td></tr><tr><td>tokenName</td><td>cadeia de caracteres</td><td>Nome da PAT</td></tr></tbody></table>

## update\_private\_connection

O evento `update_private_connection` ocorre quando uma conexão privada é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newDescription</td><td>cadeia de caracteres</td><td>Nova descrição da conexão privada</td></tr><tr><td>newSiteIds</td><td>cadeia de caracteres</td><td>Lista separada por vírgula das novas IDs do site de conexão privada.</td></tr><tr><td>oldDescription</td><td>cadeia de caracteres</td><td>Descrição anterior da conexão privada</td></tr><tr><td>oldSiteIds</td><td>cadeia de caracteres</td><td>Lista separada por vírgula de IDs do site de conexão privada anteriores.</td></tr><tr><td>privateConnectionId</td><td>cadeia de caracteres</td><td>ID da conexão privada atualizada</td></tr></tbody></table>

## update\_session

O evento `update_session` ocorre quando o tempo de expiração de uma sessão é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>expiresAt</td><td>cadeia de caracteres</td><td>Novo tempo de expiração da sessão</td></tr></tbody></table>

## update\_tenant

O evento `update_tenant` ocorre quando o nome ou status do locatário é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newStatus</td><td>cadeia de caracteres</td><td>Status do locatário após a atualização</td></tr><tr><td>newTenantName</td><td>cadeia de caracteres</td><td>Nome do locatário após a atualização</td></tr><tr><td>newTenantOrg62Id</td><td>cadeia de caracteres</td><td>ID do locatário Org62 após a atualização</td></tr><tr><td>newTenantUri</td><td>cadeia de caracteres</td><td>Identificador Uniforme de Recursos (URI) do Locatário após a atualização</td></tr><tr><td>oldStatus</td><td>cadeia de caracteres</td><td>Status do locatário antes da atualização</td></tr><tr><td>oldTenantOrg62Id</td><td>cadeia de caracteres</td><td>ID do locatário Org62 antes da atualização</td></tr></tbody></table>

## update\_user

O evento `update_user` ocorre quando um usuário existente no locatário é atualizado.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>newEmail</td><td>cadeia de caracteres</td><td>Novo e-mail do usuário</td></tr><tr><td>newLanguage</td><td>cadeia de caracteres</td><td>Novo código de idioma do usuário</td></tr><tr><td>newLocale</td><td>cadeia de caracteres</td><td>Novo código de localidade do usuário</td></tr><tr><td>oldEmail</td><td>cadeia de caracteres</td><td>E-mail anterior do usuário</td></tr><tr><td>oldLanguage</td><td>cadeia de caracteres</td><td>Código de idioma anterior do usuário</td></tr><tr><td>oldLocale</td><td>cadeia de caracteres</td><td>Código de localidade anterior do usuário</td></tr><tr><td>userId</td><td>cadeia de caracteres</td><td>ID exclusiva do usuário adicionada</td></tr><tr><td>userName</td><td>cadeia de caracteres</td><td>Nome de usuário do usuário adicionado ao locatário</td></tr></tbody></table>

## update\_user\_site\_role

O evento `update_user_site_role` ocorre quando o acesso de um usuário a um site é atualizado, seja adicionando, alterando ou removendo sua função no site.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>email</td><td>cadeia de caracteres</td><td>E-mail do usuário adicionado ao locatário</td></tr><tr><td>newIdp</td><td>cadeia de caracteres</td><td>Novo método de autenticação atribuído ao usuário do site, ou nulo se o usuário estiver sendo removido do site.</td></tr><tr><td>newRole</td><td>cadeia de caracteres</td><td>Nova função do usuário no site, ou nula se o usuário estiver sendo removido do site.</td></tr><tr><td>oldIdp</td><td>cadeia de caracteres</td><td>Método de autenticação anterior atribuído ao usuário do site, ou nulo se o usuário não tinha uma função no site anteriormente.</td></tr><tr><td>oldRole</td><td>cadeia de caracteres</td><td>Função anterior do usuário no site, ou nulo se o usuário não tinha uma função anterior no site.</td></tr><tr><td>userId</td><td>cadeia de caracteres</td><td>O identificador exclusivo do usuário</td></tr><tr><td>userName</td><td>cadeia de caracteres</td><td>Nome de usuário do usuário adicionado ao site</td></tr></tbody></table>

## update\_user\_tenant\_role

O evento `update_user_tenant_role` ocorre quando o acesso de um usuário a um locatário é atualizado adicionando, alterando ou removendo a função de administrador de nuvem.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>email</td><td>cadeia de caracteres</td><td>E-mail do usuário adicionado ao locatário</td></tr><tr><td>newIdp</td><td>cadeia de caracteres</td><td>Novo método de autenticação atribuído ao usuário locatário ou nulo se o usuário estiver sendo removido do locatário.</td></tr><tr><td>newRole</td><td>cadeia de caracteres</td><td>Nova função do usuário no locatário ou nula se o usuário estiver sendo removido do locatário.</td></tr><tr><td>oldIdp</td><td>cadeia de caracteres</td><td>Método de autenticação anterior atribuído ao usuário locatário ou nulo se o usuário não tinha uma função no locatário anteriormente.</td></tr><tr><td>oldRole</td><td>cadeia de caracteres</td><td>Função anterior do usuário no locatário, ou nulo se o usuário não tinha uma função anterior no locatário.</td></tr><tr><td>userId</td><td>cadeia de caracteres</td><td>O identificador exclusivo do usuário</td></tr><tr><td>userName</td><td>cadeia de caracteres</td><td>Nome de usuário do usuário adicionado ao locatário</td></tr></tbody></table>

## user\_login\_create\_session

O evento `user_login_create_session` ocorre quando um usuário faz login no Tableau Cloud Manager (TCM) por meio da página de login ou outro login interativo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>expiresAt</td><td>cadeia de caracteres</td><td>Registro de data e hora em que a sessão expira. Não incluído se a tentativa de criação falhou.</td></tr><tr><td>idpId</td><td>cadeia de caracteres</td><td>ID do IdP, indicando como o usuário é autenticado.</td></tr><tr><td>idpName</td><td>cadeia de caracteres</td><td>Nome do IdP, indicando como o usuário é autenticado.</td></tr><tr><td>newSessionId</td><td>cadeia de caracteres</td><td>Nova ID da chave de sessão. Não incluído se a tentativa de criação falhou.</td></tr></tbody></table>

## validate\_uat\_jwt

O evento `validate_uat_jwt` ocorre ao validar um token da Web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nome do Atributo</th><th>Tipo</th><th>Descrição</th></tr><tr><td>configId</td><td>cadeia de caracteres</td><td>ID de configuração de JWT usada para validação</td></tr><tr><td>jti</td><td>cadeia de caracteres</td><td>Declaração de JWT ID. Usada para rastrear o token ao fazer logon.</td></tr><tr><td>jwtIssuer</td><td>cadeia de caracteres</td><td>Declaração do emissor (iss) do JWT</td></tr><tr><td>resourceId</td><td>cadeia de caracteres</td><td>ID do recurso passado para o endpoint de validação. tenantId ou siteId.</td></tr><tr><td>scope</td><td>cadeia de caracteres</td><td>Declaração de escopo do JWT usada para autorização</td></tr><tr><td>tokenExpirationTime</td><td>cadeia de caracteres</td><td>Valor da declaração do tempo de expiração (exp) do JWT</td></tr><tr><td>username</td><td>cadeia de caracteres</td><td>Nome de usuário incluído no JWT</td></tr></tbody></table>