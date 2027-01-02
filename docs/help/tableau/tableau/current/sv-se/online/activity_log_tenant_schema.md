---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f7fe21734111daf51f776f734a50db2c9b3959e725419ea63d488f587183046
title: Referens för klienthändelsetyper i aktivitetsloggen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b471bdf4808b66865210ebb38cd932adffee4446ea3e8ff23424764dadfc3079
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Referens för klienthändelsetyper i aktivitetsloggen

I det här ämnet beskriver vi aktivitetsloggens klienthändelsetyper och attribut. Mer information om platshändelser finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_schema.htm).

## Information om händelsetyp

I följande innehåll beskrivs klienthändelsetyper och attribut i aktivitetsloggen. Använd den alfabetiskt sorterade listan över händelsetyper till höger eller **ctrl/cmd-f** för att gå direkt till nyckelord du har i åtanke.

**Obs!** Tidsstämplar för händelser registreras i ISO 8601 UTC.

## Gemensamma attribut

Följande tabell innehåller gemensamma attribut för alla aktivitetsloggens klienthändelser. Mer information om händelsespecifika attribut finns i de enskilda händelsetabellerna i det här ämnet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>eventId</td><td>sträng</td><td>Unik identifierare för händelsen</td></tr><tr><td>eventOutcome</td><td>sträng</td><td>Representerar det slutliga resultatet av åtgärden Möjliga värden:<ul><li><b>success:</b> Åtgärdsförsöket slutfördes.</li><li><b>unauthorized:</b> Den initierande användaren var inte behörig att utföra åtgärden.</li><li><b>client_error:</b> Åtgärden misslyckades på grund av en orsak som kan tillskrivas klienten/anroparen. Till exempel ogiltiga parametrar för API-begäran, tidsgräns för klientanslutningen eller begränsningar.</li><li><b>internal_error:</b> Åtgärden misslyckades på grund av ett oväntat internt fel.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>sträng</td><td>Ger ytterligare information om händelseresultatet</td></tr><tr><td>eventProcessedTime</td><td>sträng</td><td>Tidsstämpel då händelsen var tillgänglig i aktivitetsloggen. Om du vill se tidsstämpeln för när händelsen inträffade använder du attributet <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>sträng</td><td>Tidsstämpel som anger när händelsen inträffade</td></tr><tr><td>eventType</td><td>sträng</td><td>Typ av händelse</td></tr><tr><td>eventVersion</td><td>sträng</td><td>Schemaversion för händelsen</td></tr><tr><td>initiatingSessionId</td><td>sträng</td><td>ID för användarsessionen som initierade åtgärden</td></tr><tr><td>initiatingUrl</td><td>sträng</td><td>URL associerad med begäran som initierade åtgärden, till exempel URL:en för en REST API-slutpunkt som anropades</td></tr><tr><td>initiatingUserAgent</td><td>sträng</td><td>HTTP-användaragent som är kopplad till begäran som initierade åtgärden</td></tr><tr><td>initiatingUserDisplayName</td><td>sträng</td><td>Visningsnamn för användaren som initierade åtgärden</td></tr><tr><td>initiatingUserEmail</td><td>sträng</td><td>E-postadress till den användaren som initierade åtgärden</td></tr><tr><td>initiatingUserId</td><td>sträng</td><td>ID för användaren som initierade åtgärden</td></tr><tr><td>initiatingUserIpAddress</td><td>sträng</td><td>IP-adress för begäran som initierade åtgärden. Antingen en giltig IPv4- eller IPv6-adress.</td></tr><tr><td>initiatingUserRole</td><td>sträng</td><td>Roll eller behörighetsnivå som gjorde det möjligt för den initierande användaren att utföra åtgärden</td></tr><tr><td>podUri</td><td>sträng</td><td>Uniform Resource Identifier (URI) för datacentret där åtgärden inträffade</td></tr><tr><td>siteId</td><td>sträng</td><td>ID för platsen där åtgärden utfördes</td></tr><tr><td>siteName</td><td>sträng</td><td>Namn på platsen där åtgärden utfördes</td></tr><tr><td>siteUri</td><td>sträng</td><td>Uniform Resource Identifier (URI) för platsen där åtgärden inträffade</td></tr><tr><td>tenantId</td><td>sträng</td><td>ID för klienten där åtgärden utfördes</td></tr><tr><td>tenantName</td><td>sträng</td><td>Namn på klienten där åtgärden utfördes</td></tr><tr><td>tenantUri</td><td>sträng</td><td>Uniform Resource Identifier (URI) för klienten där åtgärden inträffade</td></tr><tr><td>traceUuid</td><td>sträng</td><td>Automatiskt genererat UUID som är identiskt över alla händelser i en batch, till exempel flera behörigheter som ändras genom en enda användaråtgärd</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

Händelsen `batch_revoke_personal_access_token` inträffar när en klient avbryts eller tas bort, eller en användare tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>patUserId</td><td>sträng</td><td>ID för användaren vars personliga åtkomsttoken återkallades. Inkluderas inte om personliga åtkomsttoken har återkallats för hela klienten.</td></tr></tbody></table>

## batch\_revoke\_session

Händelsen `batch_revoke_sessions` inträffar när alla sessioner som är associerade med en klient eller användare återkallas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>sessionUserId</td><td>sträng</td><td>ID för användaren vars sessioner återkallades. Inkluderas inte om sessioner har återkallats för hela klienten.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

Händelsen `create_or_update_oidc_config` inträffar när OIDC-konfigurationen ändras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indikerar om hemligheten har uppdaterats. Det faktiska hemliga värdet registreras inte. Det här attributet hjälper administratörer att spåra förändringar i sina organisationer, till exempel ändringar som påverkar systemets funktion eller ser till att schemalagda hemlighetsrotationer utförs korrekt.</td></tr><tr><td>newSettingsValue</td><td>sträng</td><td>Nya OIDC-konfigurationsinställningar</td></tr><tr><td>oldSettingsValue</td><td>sträng</td><td>Tidigare OIDC-konfigurationsinställningar</td></tr><tr><td>resourceId</td><td>sträng</td><td>Resurs-ID för en OIDC-konfiguration</td></tr></tbody></table>

## create\_or\_update\_saml\_config

Händelsen `create_or_update_saml_config` inträffar när SAML-konfigurationen ändras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newSettingsValue</td><td>sträng</td><td>Nya SAML-konfigurationsinställningar</td></tr><tr><td>oldSettingsValue</td><td>sträng</td><td>Tidigare SAML-konfigurationsinställningar</td></tr><tr><td>resourceId</td><td>sträng</td><td>Resurs-ID för en SAML-konfiguration</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

Händelsen `create_or_update_uat_configuration` inträffar när ändringar görs i konfigurationen för UAT (Unified Access Token) JSON-webbtoken (JWT). Händelsen används för att spåra ändringar för säkerhetsefterlevnad och felsökning.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>configId</td><td>sträng</td><td>Unik identifierare (UUID) för UAT JWT-konfigurationen</td></tr><tr><td>isSecretUpdated</td><td>bool</td><td>Indikerar om hemligheten har uppdaterats. Det faktiska hemliga värdet registreras inte. Det här attributet hjälper administratörer att spåra ändringar i värden för offentliga nycklar eller jwks_uri.</td></tr><tr><td>utfärdare</td><td>sträng</td><td>Värde för JWT-utfärdarens anspråk. Används för att identifiera den identitetsprovider som påverkas av konfigurationsändringen.</td></tr><tr><td>newSettingsValue</td><td>sträng</td><td>Nya UAT JWT-konfigurationsinställningar. Värdena är JSON-serialiserade och exkluderar känsliga nycklar, till exempel publicKey och publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>sträng</td><td>Tidigare UAT JWT-konfigurationsinställningar. Värdena är JSON-serialiserade och exkluderar känsliga nycklar, till exempel publicKey och publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

Händelsen `create_personal_access_token` inträffar när en personlig åtkomsttoken genereras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>expiresAt</td><td>sträng</td><td>Tidsstämpel när den personliga åtkomsttoken upphör att gälla. Inkluderas inte om skapandeförsöket misslyckas.</td></tr><tr><td>tokenId</td><td>sträng</td><td>ID för den skapade personliga åtkomsttoken. Inkluderas inte om skapandeförsöket misslyckas.</td></tr><tr><td>tokenName</td><td>sträng</td><td>Namn på den personliga åtkomsttoken</td></tr></tbody></table>

## create\_private\_connection

Händelsen `create_private_connection` inträffar när en privat anslutning skapas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>beskrivning</td><td>sträng</td><td>Beskrivning av den privata anslutningen</td></tr><tr><td>endpointServiceName</td><td>sträng</td><td>Namn på AWS-slutpunktstjänsten för den privata anslutningen</td></tr><tr><td>name</td><td>sträng</td><td>Namn på den privata anslutningen</td></tr><tr><td>privateConnectionId</td><td>sträng</td><td>ID för den privata anslutning som skapades</td></tr><tr><td>region</td><td>sträng</td><td>AWS-region där den privata anslutningen skapas</td></tr></tbody></table>

## create\_site

Händelsen `create_site` inträffar när en plats skapas i en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## create\_tenant

Händelsen `create_tenant` inträffar när en klient skapas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## create\_user

Händelsen `create_user` inträffar när en ny användare skapas i en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>e-post</td><td>sträng</td><td>E-post till användaren som lagts till i klienten</td></tr><tr><td>language</td><td>sträng</td><td>Språkkod för användaren som lagts till i klienten</td></tr><tr><td>locale</td><td>sträng</td><td>Språkzonskod för användaren som lagts till i klienten</td></tr><tr><td>userId</td><td>sträng</td><td>Unikt ID för användaren som lagts till i klienten</td></tr><tr><td>userName</td><td>sträng</td><td>Användarnamn för användaren som lagts till i klienten</td></tr></tbody></table>

## create\_uat\_revocation

Händelsen `create_uat_revocation` inträffar när en JSON-webbtoken (JWT) läggs till i blockeringslistan. Den här händelsen används för att spåra ändringar för säkerhetsefterlevnad och åtkomstkontroll.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>revokedJwtRecords</td><td>sträng</td><td>JSON-matris med JWT-poster som har lagts till i blockeringslistan. Varje post innehåller ”jti” (JWT ID) och ”exp” (förfallotidsstämpel i Unix Epoch-sekunder).</td></tr></tbody></table>

## delete\_oidc\_config

Händelsen `delete_oidc_config` inträffar när OIDC-konfigurationen tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>idpConfigurationId</td><td>sträng</td><td>ID för IdP-konfigurationen</td></tr><tr><td>idpConfigurationName</td><td>sträng</td><td>Namn på IdP-konfigurationen</td></tr><tr><td>resourceId</td><td>sträng</td><td>Resurs-ID för OIDC-konfigurationen</td></tr></tbody></table>

## delete\_private\_connection

Händelsen `delete_private_connection` inträffar när en privat anslutning tas bort i en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>privateConnectionId</td><td>sträng</td><td>ID för den borttagna privata anslutningen</td></tr></tbody></table>

## delete\_saml\_config

Händelsen `delete_saml_config` inträffar när SAML-konfigurationen tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>idpConfigurationId</td><td>sträng</td><td>ID för IdP-konfigurationen</td></tr><tr><td>idpConfigurationName</td><td>sträng</td><td>Namn på IdP-konfigurationen</td></tr><tr><td>resourceId</td><td>sträng</td><td>Resurs-ID för SAML-konfigurationen</td></tr></tbody></table>

## delete\_site

Händelsen `delete_site` inträffar när en plats tas bort från en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## delete\_tenant

Händelsen `delete_tenant` inträffar när en klient tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## delete\_user

Händelsen `delete_user` inträffar när en användare tas bort från en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>e-post</td><td>sträng</td><td>E-post till användaren som tagits bort</td></tr><tr><td>userId</td><td>sträng</td><td>ID för användaren som tagits bort</td></tr><tr><td>userName</td><td>sträng</td><td>Användarnamn för användaren som tagits bort</td></tr></tbody></table>

## delete\_uat\_configuration

Händelsen `delete_uat_configuration` inträffar när en JSON-webbtokenkonfiguration (JWT) tas bort för en identitetsprovider (IdP). Den här händelsen används för att spåra ändringar för säkerhetsefterlevnad och åtkomstövervakning.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>configId</td><td>sträng</td><td>Unik identifierare (UUID) för den borttagna UAT JWT-konfigurationen</td></tr><tr><td>utfärdare</td><td>sträng</td><td>Värdet för JWT-utfärdarens anspråk för den borttagna konfigurationen. Används för att identifiera berörd identitetsprovider.</td></tr></tbody></table>

## delete\_uat\_revocation

Händelsen `delete_uat_revocation` inträffar när en JSON-webbtoken (JWT) tas bort från blockeringslistan.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>jti</td><td>sträng</td><td>JWT-ID borttaget från blockeringslistan</td></tr></tbody></table>

## get\_sites

Händelsen `get_sites` inträffar när en lista över platser under en klient efterfrågas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## get\_users

Händelsen `get_user` inträffar när en lista över användare inom en klient eller plats efterfrågas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## jwt\_login

Händelsen `jwt_login` inträffar när du loggar in i Tableau Cloud Manager (TCM) med en JSON-webbtoken (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>jti</td><td>sträng</td><td>JWT ID-anspråk. Används för att spåra token vid inloggning till TCM.</td></tr><tr><td>jwtType</td><td>sträng</td><td>Den typ av JWT som används för inloggningsförfrågan</td></tr><tr><td>newSessionId</td><td>sträng</td><td>ID för sessionen som skapades av inloggningsbegäran. Det här attributet ingår inte för misslyckade inloggningsförsök.</td></tr></tbody></table>

## list\_personal\_access\_tokens

Händelsen `list_personal_access_tokens` inträffar när alla giltiga personliga åtkomsttoken i Tableau Cloud Manager (TCM) efterfrågas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## merge\_tenant

Händelsen `merge_tenant` inträffar när en Tableau Cloud Manager-klient slås samman med en annan klient. Den här konsolideringen gör det möjligt för molnadministratörer att hantera alla platser under en klient och dra nytta av enhetlig styrning.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>sourceTenantId</td><td>sträng</td><td>ID för källklienten i sammanslagningsåtgärden</td></tr><tr><td>sourceTenantName</td><td>sträng</td><td>Namn på källklienten i sammanslagningsåtgärden</td></tr><tr><td>sourceTenantUri</td><td>sträng</td><td>Uniform Resource Identifier (URI) för källklienten i sammanslagningsåtgärden</td></tr></tbody></table>

## migrate\_site

Händelsen `migrate_site` inträffar när en plats migreras till en klient.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## personal\_access\_token\_login

Händelsen `personal_access_token_login` inträffar när en personlig åtkomsttoken används för att logga in i Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newSessionId</td><td>sträng</td><td>ID för sessionen som skapades av den här inloggningsbegäran. Inkluderas inte om inloggningen misslyckades.</td></tr><tr><td>tokenId</td><td>sträng</td><td>ID för den personliga åtkomsttoken som användes för att logga in</td></tr><tr><td>tokenName</td><td>sträng</td><td>Namn på den personliga åtkomsttoken</td></tr></tbody></table>

## reactivate\_site

Händelsen `reactivate_site` inträffar när en plats i en klient återaktiveras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## revoke\_personal\_access\_token

Händelsen `revoke_personal_access_token` inträffar när en personlig åtkomsttoken återkallas i Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>tokenId</td><td>sträng</td><td>ID för den återkallade personliga åtkomsttoken</td></tr><tr><td>tokenName</td><td>sträng</td><td>Namn på den personliga åtkomsttoken</td></tr></tbody></table>

## revoke\_session

Händelsen `revoke_session` inträffar när en användare loggas ut på grund av en återkallad session, till exempel att användaren aktivt loggar ut eller att sessionen löper ut.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td colspan="3">Den här händelsen använder bara gemensamma attribut. Mer information finns i avsnittet <a href="#common-attributes">Gemensamma attribut</a> i det här ämnet.</td></tr></tbody></table>

## site\_capacity\_change

`site_capacity_change`\-händelsen inträffar när kapacitetstilldelningen för en specifik plats ändras. Varje händelse gäller en enskild kapacitetstyp. Om du ändrar flera kapaciteter skapas en separat händelse för var och en.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>capacityName</td><td>sträng</td><td>Kanoniskt namn på den kapacitetstyp som ändrades</td></tr><tr><td>newCapacityAmount</td><td>heltal</td><td>Nytt kapacitetsbelopp som har tilldelats till platsen</td></tr><tr><td>oldCapacityAmount</td><td>heltal</td><td>Tidigare kapacitetsbelopp som har tilldelats till platsen</td></tr></tbody></table>

## site\_capacity\_default\_change

`site_capacity_default_change`\-händelsen inträffar när standardtilldelningen av platskapacitet ändras på klientnivå. Standardvärdet gäller för nya platser som läggs till i klienten och ändrar inte befintliga platser. Eftersom ändringen ställer in klientens standardvärde istället för att ändra en specifik plats är attributen `siteId`, `siteName` och `siteUri` null.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>capacityName</td><td>sträng</td><td>Kanoniskt namn på den kapacitetstyp som ändrades</td></tr><tr><td>newCapacityAmount</td><td>heltal</td><td>Ny standardkapacitet</td></tr><tr><td>oldCapacityAmount</td><td>heltal</td><td>Tidigare standardkapacitet</td></tr></tbody></table>

## site\_limits\_change

Händelsen `site_limits_change` inträffar när licenskapacitetsgränser på platsnivå för platsroller (Creator, Explorer eller Viewer) ändras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newCreatorCapacity</td><td>heltal</td><td>Nytt värde för gränsen för Creator-platsrollen. Inkluderas inte om den nya gränsen är standardmolngränsen.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den nya Creator-gränsen ställdes in till standardmolngränsen</td></tr><tr><td>newExplorerCapacity</td><td>heltal</td><td>Nytt värde för gränsen för Explorer-platsrollen. Inkluderas inte om den nya gränsen är standardmolngränsen.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den nya Explorer-gränsen ställdes in till standardmolngränsen</td></tr><tr><td>newViewerCapacity</td><td>heltal</td><td>Nytt värde för gränsen för Viewer-platsrollen. Inkluderas inte om den nya gränsen är standardmolngränsen.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den nya Viewer-gränsen ställdes in till standardmolngränsen</td></tr><tr><td>oldCreatorCapacity</td><td>heltal</td><td>Tidigare värde för gränsen för Creator-platsrollen. Inkluderas inte om den tidigare gränsen var standardmolngränsen.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den tidigare Creator-gränsen ställdes in till standardmolngränsen</td></tr><tr><td>oldExplorerCapacity</td><td>heltal</td><td>Tidigare värde för gränsen för Explorer-platsrollen. Inkluderas inte om den tidigare gränsen var standardmolngränsen.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den tidigare Explorer-gränsen ställdes in till standardmolngränsen</td></tr><tr><td>oldViewerCapacity</td><td>heltal</td><td>Tidigare värde för gränsen för Viewer-platsrollen. Inkluderas inte om den tidigare gränsen var standardmolngränsen.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>bool</td><td>Den tidigare Viewer-gränsen ställdes in till standardmolngränsen</td></tr></tbody></table>

## suspend\_site

Händelsen `suspend_site` inträffar när en plats i en klient avbryts.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>suspensionSource</td><td>sträng</td><td>Källa för platsavbrytandet</td></tr></tbody></table>

## tcm\_activity\_log\_access

Händelsen `tcm_activity_log_access` inträffar när Tableau Cloud Managers (TCM:s) aktivitetsloggdata används.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>eventProcessedTimeEnd</td><td>sträng</td><td>Sluttid (baserat på händelsens tidsstämpel för bearbetning) för dataåtkomsten. Anta att alla tillgängliga data har använts om strängen inte inkluderas.</td></tr><tr><td>eventProcessedTimeStart</td><td>sträng</td><td>Starttid (baserat på händelsens tidsstämpel för bearbetning) för dataåtkomsten. Anta att alla tillgängliga data har använts om strängen inte inkluderas.</td></tr><tr><td>eventTypeAccessed</td><td>sträng</td><td>Typ av händelser som har använts. Anta att alla tillgängliga data har använts om strängen inte inkluderas.</td></tr></tbody></table>

## track\_private\_connection\_usage

Händelsen `track_private_connection_usage` övervakar användningen av privata anslutningar på en klient och loggar data varje timme.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>endpointId</td><td>sträng</td><td>Slutpunkts-ID för den privata anslutningens virtuella privata moln (VPC)</td></tr><tr><td>endpointServiceName</td><td>sträng</td><td>Namn på AWS-slutpunktstjänsten för den privata anslutningen</td></tr><tr><td>endpointServiceRegion</td><td>sträng</td><td>Region för AWS-slutpunktstjänsten för den privata anslutningen</td></tr><tr><td>usageQuantity</td><td>lång</td><td>Mängden data (i byte) som överförs via en privat anslutning. Det här värdet speglar användningen för timmen före loggposten.</td></tr></tbody></table>

## update\_personal\_access\_token

Händelsen `update_personal_access_token` inträffar när en personlig åtkomsttoken uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>expiresAt</td><td>sträng</td><td>Tidsstämpel när den personliga åtkomsttoken upphör att gälla</td></tr><tr><td>tokenId</td><td>sträng</td><td>ID för den skapade personliga åtkomsttoken. Inkluderas inte om skapandeförsöket misslyckas.</td></tr><tr><td>tokenName</td><td>sträng</td><td>Namn på den personliga åtkomsttoken</td></tr></tbody></table>

## update\_private\_connection

Händelsen `update_private_connection` inträffar när en privat anslutning uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newDescription</td><td>sträng</td><td>Ny beskrivning av den privata anslutningen</td></tr><tr><td>newSiteIds</td><td>sträng</td><td>Kommaavgränsad lista med nya plats-ID:n för privata anslutningar.</td></tr><tr><td>oldDescription</td><td>sträng</td><td>Tidigare beskrivning av den privata anslutningen</td></tr><tr><td>oldSiteIds</td><td>sträng</td><td>Kommaavgränsad lista med tidigare plats-ID:n för privata anslutningar.</td></tr><tr><td>privateConnectionId</td><td>sträng</td><td>ID för den uppdaterade privata anslutningen</td></tr></tbody></table>

## update\_session

Händelsen `update_session` inträffar när en sessions tidsgräns uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>expiresAt</td><td>sträng</td><td>Ny tidsgräns för sessionen</td></tr></tbody></table>

## update\_tenant

Händelsen `update_tenant` inträffar när klientens namn eller status uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newStatus</td><td>sträng</td><td>Klientens status efter uppdateringen</td></tr><tr><td>newTenantName</td><td>sträng</td><td>Klientens namn efter uppdateringen</td></tr><tr><td>newTenantOrg62Id</td><td>sträng</td><td>Klientens Org62-ID efter uppdateringen</td></tr><tr><td>newTenantUri</td><td>sträng</td><td>Klientens Uniform Resource Identifier (URI) efter uppdateringen</td></tr><tr><td>oldStatus</td><td>sträng</td><td>Klientens status innan uppdateringen</td></tr><tr><td>oldTenantOrg62Id</td><td>sträng</td><td>Klientens Org62-ID innan uppdateringen</td></tr></tbody></table>

## update\_user

Händelsen `update_user` inträffar när en befintlig användare i klienten uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>newEmail</td><td>sträng</td><td>Ny e-post för användaren</td></tr><tr><td>newLanguage</td><td>sträng</td><td>Ny språkkod för användaren</td></tr><tr><td>newLocale</td><td>sträng</td><td>Ny språkzonskod för användaren</td></tr><tr><td>oldEmail</td><td>sträng</td><td>Tidigare e-post för användaren</td></tr><tr><td>oldLanguage</td><td>sträng</td><td>Tidigare språkkod för användaren</td></tr><tr><td>oldLocale</td><td>sträng</td><td>Tidigare språkzonskod för användaren</td></tr><tr><td>userId</td><td>sträng</td><td>Unikt ID för användaren som lagts till</td></tr><tr><td>userName</td><td>sträng</td><td>Användarnamn för användaren som lagts till i klienten</td></tr></tbody></table>

## update\_user\_site\_role

Händelsen `update_user_site_role` inträffar när en användares åtkomst till en plats uppdateras genom att användarens platsroll läggs till, ändras eller tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>e-post</td><td>sträng</td><td>E-post till användaren som lagts till i klienten</td></tr><tr><td>newIdp</td><td>sträng</td><td>Ny autentiseringsmetod som tilldelas till platsanvändaren, eller null om användaren tas bort från platsen</td></tr><tr><td>newRole</td><td>sträng</td><td>Ny roll för användaren på platsen, eller null om användaren tas bort från platsen</td></tr><tr><td>oldIdp</td><td>sträng</td><td>Tidigare autentiseringsmetod som tilldelades till platsanvändaren, eller null om användaren inte hade en tidigare roll på platsen</td></tr><tr><td>oldRole</td><td>sträng</td><td>Tidigare roll för användaren på platsen, eller null om användaren inte hade en tidigare roll på platsen</td></tr><tr><td>userId</td><td>sträng</td><td>Användarens unika identifierare</td></tr><tr><td>userName</td><td>sträng</td><td>Användarnamn för användaren som lagts till på platsen</td></tr></tbody></table>

## update\_user\_tenant\_role

Händelsen `update_user_tenant_role` inträffar när en användares åtkomst till en klient uppdateras genom att rollen som molnadministratör läggs till, ändras eller tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>e-post</td><td>sträng</td><td>E-post till användaren som lagts till i klienten</td></tr><tr><td>newIdp</td><td>sträng</td><td>Ny autentiseringsmetod som tilldelas till klientanvändaren, eller null om användaren tas bort från klienten</td></tr><tr><td>newRole</td><td>sträng</td><td>Ny roll för användaren i klienten, eller null om användaren tas bort från klienten</td></tr><tr><td>oldIdp</td><td>sträng</td><td>Tidigare autentiseringsmetod som tilldelades till klientanvändaren, eller null om användaren inte hade en tidigare roll i klienten</td></tr><tr><td>oldRole</td><td>sträng</td><td>Tidigare roll för användaren i klienten, eller null om användaren inte hade en tidigare roll i klienten</td></tr><tr><td>userId</td><td>sträng</td><td>Användarens unika identifierare</td></tr><tr><td>userName</td><td>sträng</td><td>Användarnamn för användaren som lagts till i klienten</td></tr></tbody></table>

## user\_login\_create\_session

Händelsen `user_login_create_session` inträffar när en användare loggar in i Tableau Cloud Manager (TCM) via inloggningssidan eller annan interaktiv inloggning.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>expiresAt</td><td>sträng</td><td>Tidsstämpel när sessionen löper ut. Inkluderas inte om skapandeförsöket misslyckas.</td></tr><tr><td>idpId</td><td>sträng</td><td>ID för identitetsprovidern, som indikerar hur användaren är autentiserad</td></tr><tr><td>idpName</td><td>sträng</td><td>Namn på identitetsprovidern, som indikerar hur användaren är autentiserad</td></tr><tr><td>newSessionId</td><td>sträng</td><td>Nytt ID för sessionsnyckeln. Inkluderas inte om skapandeförsöket misslyckas.</td></tr></tbody></table>

## validate\_uat\_jwt

Händelsen `validate_uat_jwt` inträffar vid validering av en JSON-webbtoken (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>configId</td><td>sträng</td><td>Det JWT-konfigurations-ID som används för valideringen</td></tr><tr><td>jti</td><td>sträng</td><td>JWT ID-anspråk. Används för att spåra token vid inloggning.</td></tr><tr><td>jwtIssuer</td><td>sträng</td><td>Anspråk från JWT-utfärdare (iss)</td></tr><tr><td>resourceId</td><td>sträng</td><td>ID för resursen som överfördes till valideringsslutpunkten. Antingen tenantId eller siteId.</td></tr><tr><td>scope</td><td>sträng</td><td>JWT-omfattningsanspråk som används för auktorisering</td></tr><tr><td>tokenExpirationTime</td><td>sträng</td><td>Anspråksvärde för JWT-förfallotid (exp)</td></tr><tr><td>användarnamn</td><td>sträng</td><td>Användarnamn som ingår i JWT</td></tr></tbody></table>