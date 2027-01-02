---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8ceb10de770a6d166ea4e84514f7019615649ff100be2b8f6524189624cafba
title: Referenz zum Mandantenereignistyp im Aktivitätsprotokoll
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/de-de/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6982fbe38d518235b5f714a73f3a4a4eb12bcda06fcdc3c0323c39d686cb08c
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Referenz zum Mandantenereignistyp im Aktivitätsprotokoll

In diesem Thema werden die Mandantenereignistypen und Attribute im Aktivitätsprotokoll beschrieben. Informationen zu Site-Ereignissen finden Sie in der [Referenz zum Site-Ereignistyp im Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_schema.htm).

## Details zu den einzelnen Ereignistypen

Der folgende Inhalt beschreibt Mandantenereignistypen und Attribute im Aktivitätsprotokoll. Verwenden Sie die alphabetisch sortierte Liste der Ereignistypen auf der rechten Seite oder drücken Sie die Tastenkombination **STRG/CMD-F**, um direkt zu dem gesuchten Keyword zu gelangen.

**Hinweis:** Zeitstempel für Ereignisse werden in ISO 8601 UTC (Coordinated Universal Time) aufgezeichnet.

## Gemeinsame Attribute

Die Tabelle enthält gemeinsame Attribute für alle Mandantenereignisse im Aktivitätsprotokoll. Informationen zu ereignisspezifischen Attributen finden Sie in den einzelnen Ereignistabellen in diesem Thema.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>eventId</td><td>Zeichenfolge</td><td>Eindeutiger Bezeichner für das Ereignis</td></tr><tr><td>eventOutcome</td><td>Zeichenfolge</td><td>Gibt das endgültige Ergebnis des Vorgangs an. Mögliche Werte sind:<ul><li><b>success:</b> Der versuchte Vorgang wurde erfolgreich abgeschlossen.</li><li><b>unauthorized:</b> Der initiierende Benutzer war nicht berechtigt, den Vorgang durchzuführen.</li><li><b>client_error:</b> Der Vorgang ist aus einem Grund fehlgeschlagen, der dem Client/Aufrufer zuzuschreiben ist. Beispiele hierfür wären ungültige Parameter in einer API-Anforderung, eine Zeitüberschreitung in der Clientverbindung oder Drosselung.</li><li><b>internal_error:</b> Der Vorgang ist aufgrund eines unerwarteten internen Fehlers fehlgeschlagen.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>Zeichenfolge</td><td>Gibt zusätzliche Details über das Ergebnis eines Ereignisses an</td></tr><tr><td>eventProcessedTime</td><td>Zeichenfolge</td><td>Zeitstempel des Zeitpunktes, zu dem das Ereignis im Aktivitätsprotokoll verfügbar war. Um den Zeitstempel anzuzeigen, zu dem das Ereignis stattgefunden hat, verwenden Sie das Attribut <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>Zeichenfolge</td><td>Der Zeitstempel des Ereignisses</td></tr><tr><td>eventType</td><td>Zeichenfolge</td><td>Typ des Ereignisses</td></tr><tr><td>eventVersion</td><td>Zeichenfolge</td><td>Schemaversion des Ereignisses</td></tr><tr><td>initiatingSessionId</td><td>Zeichenfolge</td><td>ID der Sitzung des Benutzers, der den Vorgang initiiert hat</td></tr><tr><td>initiatingUrl</td><td>Zeichenfolge</td><td>URL, die mit der Anforderung verknüpft ist, die den Vorgang initiiert hat (z.&nbsp;B. die URL eines REST&nbsp;API-Endpunkts, der aufgerufen wurde).</td></tr><tr><td>initiatingUserAgent</td><td>Zeichenfolge</td><td>HTTP-Header des Benutzeragenten, der mit der Anforderung verknüpft ist, die den Vorgang initiiert hat</td></tr><tr><td>initiatingUserDisplayName</td><td>Zeichenfolge</td><td>Anzeigename des Benutzers, der den Vorgang initiiert hat</td></tr><tr><td>initiatingUserEmail</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der den Vorgang initiiert hat</td></tr><tr><td>initiatingUserId</td><td>Zeichenfolge</td><td>ID des Benutzers, der den Vorgang initiiert hat</td></tr><tr><td>initiatingUserIpAddress</td><td>Zeichenfolge</td><td>IP-Adresse des Remote-Client der Anforderung, die den Vorgang initiiert hat. Ist entweder eine gültige IPv4- oder IPv6-Adresse.</td></tr><tr><td>initiatingUserRole</td><td>Zeichenfolge</td><td>Rollen- oder Berechtigungsebene, die es dem initiierenden Benutzer ermöglicht hat, den Vorgang durchzuführen</td></tr><tr><td>podUri</td><td>Zeichenfolge</td><td>URI (Uniform Resource Identifier) des Pods, in dem der Vorgang stattgefunden hat</td></tr><tr><td>siteId</td><td>Zeichenfolge</td><td>ID der Site, auf der der Vorgang stattgefunden hat</td></tr><tr><td>siteName</td><td>Zeichenfolge</td><td>Der Name der Site, auf der der Vorgang stattgefunden hat</td></tr><tr><td>siteUri</td><td>Zeichenfolge</td><td>URI (Uniform Resource Identifier) der Site, auf der der Vorgang stattgefunden hat</td></tr><tr><td>tenantId</td><td>Zeichenfolge</td><td>ID des Mandanten, in dem der Vorgang stattgefunden hat</td></tr><tr><td>tenantName</td><td>Zeichenfolge</td><td>Name des Mandanten, in dem der Vorgang stattgefunden hat</td></tr><tr><td>tenantUri</td><td>Zeichenfolge</td><td>URI (Uniform Resource Identifier) des Mandanten, in dem der Vorgang stattgefunden hat</td></tr><tr><td>traceUuid</td><td>Zeichenfolge</td><td>Automatisch generierte UUID, die für alle Ereignisse in einem Stapel identisch ist (z.&nbsp;B. wenn mehrere Berechtigungen durch eine einzige Benutzeraktion geändert werden).</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

Das Ereignis `batch_revoke_personal_access_token` tritt ein, wenn ein Mandant ausgesetzt oder gelöscht wird oder ein Benutzer entfernt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>patUserId</td><td>Zeichenfolge</td><td>ID des Benutzers, dessen PATs widerrufen wurden. Nicht enthalten, wenn PATs für den gesamten Mandanten widerrufen wurden.</td></tr></tbody></table>

## batch\_revoke\_session

Das Ereignis `batch_revoke_sessions` tritt ein, wenn alle mit einem Mandanten oder Benutzer verknüpften Sitzungen widerrufen werden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>sessionUserId</td><td>Zeichenfolge</td><td>ID des Benutzers, dessen Sitzungen widerrufen wurden. Nicht enthalten, wenn Sitzungen für den gesamten Mandanten widerrufen wurden.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

Das Ereignis `create_or_update_oidc_config` tritt ein, wenn die OIDC-Konfiguration geändert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>isSecretUpdated</td><td>Boolesch</td><td>Gibt an, ob das Geheimnis aktualisiert wurde. Der eigentliche Wert für das Geheimnis wird nicht aufgezeichnet. Mithilfe dieses Attributs können Administratoren Änderungen in ihrer Organisation nachverfolgen (z.&nbsp;B. Änderungen, die die Systemfunktionalität beeinträchtigen) oder sicherstellen, dass geplante Rotationen von Geheimnissen ordnungsgemäß durchgeführt werden.</td></tr><tr><td>newSettingsValue</td><td>Zeichenfolge</td><td>Neue OIDC-Konfigurationseinstellungen</td></tr><tr><td>oldSettingsValue</td><td>Zeichenfolge</td><td>Vorherige OIDC-Konfigurationseinstellungen</td></tr><tr><td>resourceId</td><td>Zeichenfolge</td><td>Ressourcen-ID einer OIDC-Konfiguration</td></tr></tbody></table>

## create\_or\_update\_saml\_config

Das Ereignis `create_or_update_saml_config` tritt ein, wenn die SAML-Konfiguration geändert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newSettingsValue</td><td>Zeichenfolge</td><td>Neue SAML-Konfigurationseinstellungen</td></tr><tr><td>oldSettingsValue</td><td>Zeichenfolge</td><td>Vorherige SAML-Konfigurationseinstellungen</td></tr><tr><td>resourceId</td><td>Zeichenfolge</td><td>Ressourcen-ID einer SAML-Konfiguration</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

Das Ereignis `create_or_update_uat_configuration` tritt auf, wenn Änderungen an der Konfiguration des Unified Access Token (UAT) JSON Web Token (JWT) vorgenommen werden. Dieses Ereignis wird verwendet, um Änderungen im Hinblick auf die Einhaltung der Sicherheitsvorschriften und die Fehlerbehebung nachzuverfolgen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>configId</td><td>Zeichenfolge</td><td>Eindeutiger Bezeichner (Unique Identifier, UUID) der UAT JWT-Konfiguration</td></tr><tr><td>isSecretUpdated</td><td>Boolesch</td><td>Gibt an, ob das Geheimnis aktualisiert wurde. Der eigentliche Wert für das Geheimnis wird nicht aufgezeichnet. Dieses Attribut hilft Administratoren, Änderungen an den Werten von öffentlichen Schlüsseln oder jwks_uri nachzuverfolgen.</td></tr><tr><td>issuer</td><td>Zeichenfolge</td><td>JWT-Aussteller-Anspruchswert. Wird verwendet, um den von der Konfigurationsänderung betroffenen Identitätsanbieter zu identifizieren.</td></tr><tr><td>newSettingsValue</td><td>Zeichenfolge</td><td>Neue UAT JWT-Konfigurationseinstellungen. Die Werte sind in JSON serialisiert und schließen vertrauliche Schlüssel wie publicKey und publicKeyActive aus.</td></tr><tr><td>oldSettingsValue</td><td>Zeichenfolge</td><td>Vorherige UAT JWT-Konfigurationseinstellungen. Die Werte sind in JSON serialisiert und schließen vertrauliche Schlüssel wie publicKey und publicKeyActive aus.</td></tr></tbody></table>

## create\_personal\_access\_token

Das Ereignis `create_personal_access_token` tritt ein, wenn ein PAT (Personal Access Token, Persönliches Zugriffstoken) generiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>expiresAt</td><td>Zeichenfolge</td><td>Zeitstempel des Zeitpunkts, zu dem das PAT abläuft. Nicht enthalten, wenn der Erstellungsversuch fehlgeschlagen ist.</td></tr><tr><td>tokenId</td><td>Zeichenfolge</td><td>ID des PATs, das erstellt wird. Nicht enthalten, wenn der Erstellungsversuch fehlgeschlagen ist.</td></tr><tr><td>tokenName</td><td>Zeichenfolge</td><td>Name des PATs</td></tr></tbody></table>

## create\_private\_connection

Das Ereignis `create_private_connection` tritt ein, wenn eine private Verbindung erstellt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>Beschreibung</td><td>Zeichenfolge</td><td>Beschreibung der privaten Verbindung</td></tr><tr><td>endpointServiceName</td><td>Zeichenfolge</td><td>AWS-Endpunktdienst-Name der privaten Verbindung</td></tr><tr><td>name</td><td>Zeichenfolge</td><td>Name der privaten Verbindung</td></tr><tr><td>privateConnectionId</td><td>Zeichenfolge</td><td>ID der erstellten privaten Verbindung</td></tr><tr><td>region</td><td>Zeichenfolge</td><td>AWS-Region, in der die private Verbindung erstellt wird</td></tr></tbody></table>

## create\_site

Das Ereignis `create_site` tritt ein, wenn eine Site in einem Mandanten erstellt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## create\_tenant

Das Ereignis `create_tenant` tritt ein, wenn ein Mandant erstellt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## create\_user

Das Ereignis `create_user` tritt ein, wenn ein neuer Benutzer in einem Mandanten erstellt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>language</td><td>Zeichenfolge</td><td>Sprachcode des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>locale</td><td>Zeichenfolge</td><td>Gebietsschemacode des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>userId</td><td>Zeichenfolge</td><td>Eindeutiger Bezeichner des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>userName</td><td>Zeichenfolge</td><td>Benutzername des Benutzers, der dem Mandanten hinzugefügt wird</td></tr></tbody></table>

## create\_uat\_revocation

Das Ereignis `create_uat_revocation` tritt auf, wenn der Sperrliste ein JSON-Webtoken (JWT) hinzugefügt wird. Dieses Ereignis wird verwendet, um Änderungen im Hinblick auf die Einhaltung von Sicherheitsvorschriften und die Zugriffskontrolle nachzuverfolgen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>revokedJwtRecords</td><td>Zeichenfolge</td><td>JSON-Array von JWT-Datensätzen, die der Sperrliste hinzugefügt wurden. Jeder Datensatz enthält „jti“ (JWT-ID) und „exp“ (Ablaufzeitstempel in Unix-Epochesekunden).</td></tr></tbody></table>

## delete\_oidc\_config

Das Ereignis `delete_oidc_config` tritt ein, wenn die OIDC-Konfiguration gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>idpConfigurationId</td><td>Zeichenfolge</td><td>ID der IdP-Konfiguration</td></tr><tr><td>idpConfigurationName</td><td>Zeichenfolge</td><td>Name der IdP-Konfiguration</td></tr><tr><td>resourceId</td><td>Zeichenfolge</td><td>Ressourcen-ID der OIDC-Konfiguration</td></tr></tbody></table>

## delete\_private\_connection

Das Ereignis `delete_private_connection` tritt ein, wenn eine private Verbindung in einem Mandanten gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>privateConnectionId</td><td>Zeichenfolge</td><td>ID der gelöschten privaten Verbindung</td></tr></tbody></table>

## delete\_saml\_config

Das Ereignis `delete_saml_config` tritt ein, wenn die SAML-Konfiguration gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>idpConfigurationId</td><td>Zeichenfolge</td><td>ID der IdP-Konfiguration</td></tr><tr><td>idpConfigurationName</td><td>Zeichenfolge</td><td>Name der IdP-Konfiguration</td></tr><tr><td>resourceId</td><td>Zeichenfolge</td><td>Ressourcen-ID der SAML-Konfiguration</td></tr></tbody></table>

## delete\_site

Das Ereignis `delete_site` tritt ein, wenn eine Site in einem Mandanten gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## delete\_tenant

Das Ereignis `delete_tenant` tritt ein, wenn ein Mandant gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## delete\_user

Das Ereignis `delete_user` tritt ein, wenn ein Benutzer in einem Mandanten gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der entfernt wird</td></tr><tr><td>userId</td><td>Zeichenfolge</td><td>ID des Benutzers, der entfernt wird</td></tr><tr><td>userName</td><td>Zeichenfolge</td><td>Benutzername des Benutzers, der entfernt wird</td></tr></tbody></table>

## delete\_uat\_configuration

Das Ereignis `delete_uat_configuration` tritt auf, wenn eine JSON-Webtoken-Konfiguration (JWT) für einen Identitätsanbieter (IdP) entfernt wird. Dieses Ereignis wird verwendet, um Änderungen für die Sicherheit, die Einhaltung von Vorschriften und die Zugriffsüberwachung nachzuverfolgen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>configId</td><td>Zeichenfolge</td><td>Eindeutiger Bezeichner (Unique Identifier, UUID) der gelöschten UAT JWT-Konfiguration</td></tr><tr><td>issuer</td><td>Zeichenfolge</td><td>JWT-Aussteller-Anspruchswert der gelöschten Konfiguration. Wird verwendet, um den betroffenen IdP zu identifizieren.</td></tr></tbody></table>

## delete\_uat\_revocation

Das Ereignis `delete_uat_revocation` tritt auf, wenn ein JSON-Webtoken (JWT) aus der Sperrliste gelöscht wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>jti</td><td>Zeichenfolge</td><td>JWT-ID wurde aus der Sperrliste gelöscht</td></tr></tbody></table>

## get\_sites

Das Ereignis `get_sites` tritt ein, wenn eine Liste von Sites unter einem Mandanten angefordert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## get\_users

Das Ereignis `get_user` tritt ein, wenn eine Liste von Benutzern in einem Mandanten angefordert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## jwt\_login

Das Ereignis `jwt_login` tritt auf, wenn Sie sich mit einem JSON-Webtoken (JWT) bei Tableau Cloud Manager (TCM) anmelden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>jti</td><td>Zeichenfolge</td><td>JWT-ID-Anspruch. Wird verwendet, um das Token bei der Anmeldung in TCM nachzuverfolgen.</td></tr><tr><td>jwtType</td><td>Zeichenfolge</td><td>Typ des für die Anmeldeanforderung verwendeten JWT</td></tr><tr><td>newSessionId</td><td>Zeichenfolge</td><td>ID der Sitzung, die durch die Anmeldeanforderung erstellt wird. Dieses Attribut wird bei fehlgeschlagenen Anmeldeversuchen nicht berücksichtigt.</td></tr></tbody></table>

## list\_personal\_access\_tokens

Das Ereignis `list_personal_access_tokens` tritt ein, wenn alle gültigen PATs in TCM (Tableau Cloud Manager) angefordert werden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## merge\_tenant

Das Ereignis `merge_tenant` tritt ein, wenn ein Tableau Cloud Manager-Mandant mit einem anderen Mandanten zusammengeführt wird. Diese Zusammenlegung ermöglicht es Cloud-Administratoren, alle Sites unter einem einzigen Mandanten zu verwalten und von einer vereinheitlichten Governance zu profitieren.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>sourceTenantId</td><td>Zeichenfolge</td><td>ID des Quellmandanten im Zusammenführungsvorgang</td></tr><tr><td>sourceTenantName</td><td>Zeichenfolge</td><td>Name des Quellmandanten im Zusammenführungsvorgang</td></tr><tr><td>sourceTenantUri</td><td>Zeichenfolge</td><td>URI (Uniform Resource Identifier) des Quellmandanten im Zusammenführungsvorgang</td></tr></tbody></table>

## migrate\_site

Das Ereignis `migrate_site` tritt ein, wenn eine Site in einen Mandanten migriert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## personal\_access\_token\_login

Das Ereignis `personal_access_token_login` tritt ein, wenn ein PAT zum Anmelden bei Tableau Cloud Manager verwendet wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newSessionId</td><td>Zeichenfolge</td><td>ID der Sitzung, die durch diese Anmeldeanforderung erstellt wird. Nicht enthalten, wenn die Anmeldung fehlgeschlagen ist.</td></tr><tr><td>tokenId</td><td>Zeichenfolge</td><td>ID des PATs, das zur Anmeldung verwendet wird</td></tr><tr><td>tokenName</td><td>Zeichenfolge</td><td>Name des PATs</td></tr></tbody></table>

## reactivate\_site

Das Ereignis `reactivate_site` tritt ein, wenn eine Site in einem Mandanten reaktiviert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## revoke\_personal\_access\_token

Das Ereignis `revoke_personal_access_token` tritt ein, wenn ein PAT in Tableau Cloud Manager widerrufen wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>tokenId</td><td>Zeichenfolge</td><td>ID des PATs, das widerrufen wird</td></tr><tr><td>tokenName</td><td>Zeichenfolge</td><td>Name des PATs</td></tr></tbody></table>

## revoke\_session

Das Ereignis `revoke_session` tritt ein, wenn ein Benutzer aufgrund einer widerrufenen Sitzung abgemeldet wird (z. B. wenn sich ein Benutzer explizit abmeldet oder die Sitzung abläuft).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td colspan="3">Dieses Ereignis verwendet nur gemeinsame Attribute. Weitere Informationen finden Sie im Abschnitt <a href="#common-attributes">Gemeinsame Attribute</a> weiter unter in diesem Thema.</td></tr></tbody></table>

## site\_capacity\_change

Das Ereignis `site_capacity_change` tritt ein, wenn die Kapazitätszuteilung für eine bestimmte Site geändert wird. Jedes Ereignis gilt für einen einzelnen Kapazitätstyp. Das Ändern mehrerer Kapazitäten erzeugt für jede ein separates Ereignis.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>capacityName</td><td>Zeichenfolge</td><td>Kanonischer Name des Kapazitätstyps, der geändert wurde</td></tr><tr><td>newCapacityAmount</td><td>Ganzzahl</td><td>Neuer Kapazitätsbetrag, der der Site zugeteilt wird</td></tr><tr><td>oldCapacityAmount</td><td>Ganzzahl</td><td>Vorheriger Kapazitätsbetrag, der der Site zugeteilt war</td></tr></tbody></table>

## site\_capacity\_default\_change

Das Ereignis `site_capacity_default_change` tritt ein, wenn die standardmäßige Site-Kapazitätszuteilung auf der Mandantenebene geändert wird. Der Standardwert gilt für neue Sites, die dem Mandanten hinzugefügt werden, und ändert vorhandene Sites nicht. Da die Änderung den Mandanten-Standardwert festlegt und nicht eine bestimmte Site ändert, sind die Attribute `siteId`, `siteName` und `siteUri` NULL.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>capacityName</td><td>Zeichenfolge</td><td>Kanonischer Name des Kapazitätstyps, der geändert wurde</td></tr><tr><td>newCapacityAmount</td><td>Ganzzahl</td><td>Neuer standardmäßiger Kapazitätsbetrag</td></tr><tr><td>oldCapacityAmount</td><td>Ganzzahl</td><td>Vorheriger standardmäßiger Kapazitätsbetrag</td></tr></tbody></table>

## site\_limits\_change

Das Ereignis `site_limits_change` tritt ein, wenn Lizenzkapazitätslimits auf Site-Ebene für Site-Rollen (Creator, Explorer oder Viewer) geändert werden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newCreatorCapacity</td><td>Ganzzahl</td><td>Neues Limit für die Site-Rolle „Creator“. Nicht enthalten, wenn das neue Limit das standardmäßige Cloud-Limit ist.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das neue Limit für „Creator“ wurde auf das standardmäßige Cloud-Limit festgelegt.</td></tr><tr><td>newExplorerCapacity</td><td>Ganzzahl</td><td>Neues Limit für die Site-Rolle „Explorer“. Nicht enthalten, wenn das neue Limit das standardmäßige Cloud-Limit ist.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das neue Limit für „Explorer“ wird auf das standardmäßige Cloud-Limit festgelegt.</td></tr><tr><td>newViewerCapacity</td><td>Ganzzahl</td><td>Neues Limit für die Site-Rolle „Viewer“. Nicht enthalten, wenn das neue Limit das standardmäßige Cloud-Limit ist.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das neue Limit für „Viewer“ wird auf das standardmäßige Cloud-Limit festgelegt.</td></tr><tr><td>oldCreatorCapacity</td><td>Ganzzahl</td><td>Vorheriges Limit für die Site-Rolle „Creator“. Nicht enthalten, wenn das vorherige Limit das standardmäßige Cloud-Limit war.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das vorherige Limit für „Creator“ wurde auf das standardmäßige Cloud-Limit festgelegt.</td></tr><tr><td>oldExplorerCapacity</td><td>Ganzzahl</td><td>Vorheriges Limit für die Site-Rolle „Explorer“. Nicht enthalten, wenn das vorherige Limit das standardmäßige Cloud-Limit war.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das vorherige Limit für „Explorer“ wurde auf das standardmäßige Cloud-Limit festgelegt.</td></tr><tr><td>oldViewerCapacity</td><td>Ganzzahl</td><td>Vorheriges Limit für die Site-Rolle „Viewer“. Nicht enthalten, wenn das vorherige Limit das standardmäßige Cloud-Limit war.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>Boolesch</td><td>Das vorherige Limit für „Viewer“ wurde auf das standardmäßige Cloud-Limit festgelegt.</td></tr></tbody></table>

## suspend\_site

Das Ereignis `suspend_site` tritt ein, wenn eine Site in einem Mandanten ausgesetzt wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>suspensionSource</td><td>Zeichenfolge</td><td>Quelle für die Site-Aussetzung</td></tr></tbody></table>

## tcm\_activity\_log\_access

Das Ereignis `tcm_activity_log_access` tritt ein, wenn auf TCM-Aktivitätsprotokolldaten (Tableau Cloud Manager) zugegriffen wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>eventProcessedTimeEnd</td><td>Zeichenfolge</td><td>Endzeitpunkt (laut dem Zeitstempel des verarbeiteten Ereignisses) des Zugriffs auf Daten. Wenn nicht enthalten, wird davon ausgegangen, dass auf sämtliche verfügbaren Daten zugegriffen wurde.</td></tr><tr><td>eventProcessedTimeStart</td><td>Zeichenfolge</td><td>Startzeitpunkt (laut dem Zeitstempel des verarbeiteten Ereignisses) des Zugriffs auf Daten. Wenn nicht enthalten, wird davon ausgegangen, dass auf sämtliche verfügbaren Daten zugegriffen wurde.</td></tr><tr><td>eventTypeAccessed</td><td>Zeichenfolge</td><td>Typ der Ereignisse von Zugriff. Wenn nicht enthalten, wird davon ausgegangen, dass auf sämtliche verfügbaren Daten zugegriffen wurde.</td></tr></tbody></table>

## track\_private\_connection\_usage

Das Ereignis `track_private_connection_usage` überwacht die Nutzung privater Verbindungen in einem Mandanten und protokolliert stündlich Daten.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>endpointId</td><td>Zeichenfolge</td><td>Die VPC-Endpunkt-ID (Virtual Private Cloud) der privaten Verbindung</td></tr><tr><td>endpointServiceName</td><td>Zeichenfolge</td><td>AWS-Endpunktdienst-Name der privaten Verbindung</td></tr><tr><td>endpointServiceRegion</td><td>Zeichenfolge</td><td>AWS-Endpunktdienst-Region der privaten Verbindung</td></tr><tr><td>usageQuantity</td><td>Lang</td><td>Die Menge an Daten (in Byte), die über eine private Verbindung übertragen wurden. Dieser Wert gibt die Nutzung der Stunde vor dem Protokolleintrag wider.</td></tr></tbody></table>

## update\_personal\_access\_token

Das Ereignis `update_personal_access_token` tritt ein, wenn ein PAT aktualisiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>expiresAt</td><td>Zeichenfolge</td><td>Zeitstempel des Zeitpunkts, zu dem das PAT abläuft</td></tr><tr><td>tokenId</td><td>Zeichenfolge</td><td>ID des PATs, das erstellt wird. Nicht enthalten, wenn der Erstellungsversuch fehlgeschlagen ist.</td></tr><tr><td>tokenName</td><td>Zeichenfolge</td><td>Name des PATs</td></tr></tbody></table>

## update\_private\_connection

Das Ereignis `update_private_connection` tritt ein, wenn eine private Verbindung aktualisiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newDescription</td><td>Zeichenfolge</td><td>Neue Beschreibung der privaten Verbindung</td></tr><tr><td>newSiteIds</td><td>Zeichenfolge</td><td>Kommagetrennte Liste neuer Site-IDs einer privaten Verbindung.</td></tr><tr><td>oldDescription</td><td>Zeichenfolge</td><td>Vorherige Beschreibung der privaten Verbindung</td></tr><tr><td>oldSiteIds</td><td>Zeichenfolge</td><td>Kommagetrennte Liste der vorherigen Site-IDs einer privaten Verbindung.</td></tr><tr><td>privateConnectionId</td><td>Zeichenfolge</td><td>ID der aktualisierten privaten Verbindung</td></tr></tbody></table>

## update\_session

Das Ereignis `update_session` tritt ein, wenn die Ablaufzeit einer Sitzung aktualisiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>expiresAt</td><td>Zeichenfolge</td><td>Neue Ablaufzeit der Sitzung</td></tr></tbody></table>

## update\_tenant

Das Ereignis `update_tenant` tritt ein, wenn der Mandantenname oder -status aktualisiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newStatus</td><td>Zeichenfolge</td><td>Mandantenstatus nach der Aktualisierung</td></tr><tr><td>newTenantName</td><td>Zeichenfolge</td><td>Mandantenname nach der Aktualisierung</td></tr><tr><td>newTenantOrg62Id</td><td>Zeichenfolge</td><td>Mandanten-Org62-ID nach der Aktualisierung</td></tr><tr><td>newTenantUri</td><td>Zeichenfolge</td><td>Mandanten-URI (Uniform Resource Identifier) nach der Aktualisierung</td></tr><tr><td>oldStatus</td><td>Zeichenfolge</td><td>Mandantenstatus vor der Aktualisierung</td></tr><tr><td>oldTenantOrg62Id</td><td>Zeichenfolge</td><td>Mandanten-Org62-ID vor der Aktualisierung</td></tr></tbody></table>

## update\_user

Das Ereignis `update_user` tritt ein, wenn ein vorhandener Benutzer in dem Mandanten aktualisiert wird.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>newEmail</td><td>Zeichenfolge</td><td>Neue E-Mail-Adresse des Benutzers</td></tr><tr><td>newLanguage</td><td>Zeichenfolge</td><td>Neuer Sprachcode des Benutzers</td></tr><tr><td>newLocale</td><td>Zeichenfolge</td><td>Neuer Gebietsschemacode des Benutzers</td></tr><tr><td>oldEmail</td><td>Zeichenfolge</td><td>Vorherige E-Mail-Adresse des Benutzers</td></tr><tr><td>oldLanguage</td><td>Zeichenfolge</td><td>Vorheriger Sprachcode des Benutzers</td></tr><tr><td>oldLocale</td><td>Zeichenfolge</td><td>Vorheriger Gebietsschemacode des Benutzers</td></tr><tr><td>userId</td><td>Zeichenfolge</td><td>Eindeutige ID des Benutzers, der hinzugefügt wird</td></tr><tr><td>userName</td><td>Zeichenfolge</td><td>Benutzername des Benutzers, der dem Mandanten hinzugefügt wird</td></tr></tbody></table>

## update\_user\_site\_role

Das Ereignis `update_user_site_role` tritt ein, wenn der Zugriff eines Benutzers auf eine Site aktualisiert wird, entweder durch Hinzufügen, Ändern oder Entfernen seiner Site-Rolle.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>newIdp</td><td>Zeichenfolge</td><td>Neue Authentifizierungsmethode, die dem Site-Benutzer zugewiesen wird, oder „Null“, wenn der Benutzer aus der Site entfernt wird.</td></tr><tr><td>newRole</td><td>Zeichenfolge</td><td>Neue Rolle des Benutzers auf der Site oder „Null“, wenn der Benutzer aus der Site entfernt wird.</td></tr><tr><td>oldIdp</td><td>Zeichenfolge</td><td>Vorherige Authentifizierungsmethode, die dem Site-Benutzer zugewiesen war, oder „Null“, wenn der Benutzer zuvor keine Rolle auf der Site besessen hatte.</td></tr><tr><td>oldRole</td><td>Zeichenfolge</td><td>Vorherige Rolle des Benutzers auf der Site oder „Null“, wenn der Benutzer zuvor keine Rolle auf der Site besessen hatte.</td></tr><tr><td>userId</td><td>Zeichenfolge</td><td>Die eindeutige ID des Benutzers</td></tr><tr><td>userName</td><td>Zeichenfolge</td><td>Benutzername des Benutzers, der der Site hinzugefügt wird</td></tr></tbody></table>

## update\_user\_tenant\_role

Das Ereignis `update_user_tenant_role` tritt ein, wenn der Zugriff eines Benutzers auf einen Mandanten aktualisiert wird, entweder durch Hinzufügen, Ändern oder Entfernen der Cloud-Administratorrolle.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>email</td><td>Zeichenfolge</td><td>E-Mail-Adresse des Benutzers, der dem Mandanten hinzugefügt wird</td></tr><tr><td>newIdp</td><td>Zeichenfolge</td><td>Neue Authentifizierungsmethode, die dem Mandantenbenutzer zugewiesen wird, oder „Null“, wenn der Benutzer aus dem Mandanten entfernt wird.</td></tr><tr><td>newRole</td><td>Zeichenfolge</td><td>Neue Rolle des Benutzers in dem Mandanten oder „Null“, wenn der Benutzer aus dem Mandanten entfernt wird.</td></tr><tr><td>oldIdp</td><td>Zeichenfolge</td><td>Vorherige Authentifizierungsmethode, die dem Mandantenbenutzer zugewiesen war, oder „Null“, wenn der Benutzer zuvor keine Rolle in dem Mandanten besessen hatte.</td></tr><tr><td>oldRole</td><td>Zeichenfolge</td><td>Vorherige Rolle des Benutzers in dem Mandanten oder „Null“, wenn der Benutzer zuvor keine Rolle in dem Mandanten besessen hatte.</td></tr><tr><td>userId</td><td>Zeichenfolge</td><td>Die eindeutige ID des Benutzers</td></tr><tr><td>userName</td><td>Zeichenfolge</td><td>Benutzername des Benutzers, der dem Mandanten hinzugefügt wird</td></tr></tbody></table>

## user\_login\_create\_session

Das Ereignis `user_login_create_session` tritt ein, wenn sich ein Benutzer über die Anmeldeseite oder eine andere interaktive Anmeldung bei Tableau Cloud Manager (TCM) anmeldet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>expiresAt</td><td>Zeichenfolge</td><td>Zeitstempel des Zeitpunkts, zu dem die Sitzung abläuft. Nicht enthalten, wenn der Erstellungsversuch fehlgeschlagen ist.</td></tr><tr><td>idpId</td><td>Zeichenfolge</td><td>ID des IdP, die angibt, wie der Benutzer authentifiziert wird.</td></tr><tr><td>idpName</td><td>Zeichenfolge</td><td>Name des IdP, der angibt, wie der Benutzer authentifiziert wird.</td></tr><tr><td>newSessionId</td><td>Zeichenfolge</td><td>Neue ID des Sitzungsschlüssels. Nicht enthalten, wenn der Erstellungsversuch fehlgeschlagen ist.</td></tr></tbody></table>

## validate\_uat\_jwt

Das Ereignis `validate_uat_jwt` tritt beim Überprüfen eines JSON-Webtokens (JWT) auf.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td>configId</td><td>Zeichenfolge</td><td>Für die Validierung verwendete JWT-Konfigurations-ID</td></tr><tr><td>jti</td><td>Zeichenfolge</td><td>JWT-ID-Anspruch. Wird verwendet, um das Token bei der Anmeldung nachzuverfolgen.</td></tr><tr><td>jwtIssuer</td><td>Zeichenfolge</td><td>Anspruch des JWT-Ausstellers (iss)</td></tr><tr><td>resourceId</td><td>Zeichenfolge</td><td>ID der Ressource, die an den Validierungsendpunkt übergeben wurde. Ist entweder tenantId oder siteId.</td></tr><tr><td>scope</td><td>Zeichenfolge</td><td>Für die Autorisierung verwendeter JWT-Bereichsanspruch</td></tr><tr><td>tokenExpirationTime</td><td>Zeichenfolge</td><td>JWT-Ablaufzeit (exp) Anspruchswert</td></tr><tr><td>username</td><td>Zeichenfolge</td><td>Im JWT enthaltener Benutzername</td></tr></tbody></table>