---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cf8f19c1cb2819fd2de4eb3f18c54455e4ab280b4dd6de6072f6b5c09bc1bf2
title: Tenantgebeurtenistypen in het activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/nl-nl/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5177d5e08f7834fb226bcf7e988a673bc3cfa3b635ce7e587df3ccde7ef32803
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tenantgebeurtenistypen in het activiteitenlogboek

In dit onderwerp worden de tenantgebeurtenistypen en -kenmerken in het activiteitenlogboek beschreven. Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm) voor meer informatie over sitegebeurtenissen.

## Details over gebeurtenistypen

Hieronder vindt u een beschrijving van tenantgebeurtenistypen en -kenmerken in het activiteitenlogboek. Gebruik de alfabetisch gesorteerde lijst met gebeurtenistypen aan de rechterkant, of **Ctrl/Cmd-f** om direct naar de trefwoorden te gaan die u in gedachten heeft.

**Opmerking:** tijdstempels voor gebeurtenissen worden vastgelegd in ISO 8601 UTC.

## Algemene kenmerken

In de tabel staan algemene kenmerken voor alle tenantgebeurtenissen in het activiteitenlogboek. Voor gebeurtenisspecifieke kenmerken kunt u de tabellen met afzonderlijke gebeurtenissen in dit onderwerp raadplegen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>eventId</td><td>tekenreeks</td><td>Unieke identificatiecode voor de gebeurtenis</td></tr><tr><td>eventOutcome</td><td>tekenreeks</td><td>Geeft het uiteindelijke resultaat van de bewerking weer. Mogelijke waarden zijn:<ul><li><b>succes:</b> de bewerkingspoging is succesvol afgerond.</li><li><b>unauthorized:</b> de initiërende gebruiker is niet geautoriseerd om de bewerking uit te voeren.</li><li><b>client_error:</b> de bewerking is mislukt en de oorzaak kan worden toegeschreven aan de client/aanroeper. Mogelijk oorzaken zijn bijvoorbeeld ongeldige API-aanvraagparameters, een time-out van de clientverbinding, of beperking.</li><li><b>internal_error:</b> de bewerking is mislukt vanwege een onverwachte interne fout.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>tekenreeks</td><td>Geeft aanvullende details over het resultaat van de gebeurtenis</td></tr><tr><td>eventProcessedTime</td><td>tekenreeks</td><td>Tijdstempel waarop de gebeurtenis beschikbaar werd gesteld in het activiteitenlogboek. Gebruik het kenmerk <code>eventTime</code> om het tijdstempel te zien waarop de gebeurtenis plaatsvond.</td></tr><tr><td>eventTime</td><td>tekenreeks</td><td>Tijdstempel waarop de gebeurtenis plaatsvond</td></tr><tr><td>eventType</td><td>tekenreeks</td><td>Type gebeurtenis</td></tr><tr><td>eventVersion</td><td>tekenreeks</td><td>Schemaversie van de gebeurtenis</td></tr><tr><td>initiatingSessionId</td><td>tekenreeks</td><td>ID van de sessie van de gebruiker die de bewerking heeft geïnitieerd</td></tr><tr><td>initiatingUrl</td><td>tekenreeks</td><td>URL die is gekoppeld aan de aanvraag waarmee de bewerking is geïnitieerd, zoals de URL van een REST API-eindpunt dat is aangeroepen.</td></tr><tr><td>initiatingUserAgent</td><td>tekenreeks</td><td>User-Agent HTTP-koptekst die is gekoppeld aan de aanvraag waarmee de bewerking is geïnitieerd</td></tr><tr><td>initiatingUserDisplayName</td><td>tekenreeks</td><td>Weergavenaam van de gebruiker die de bewerking heeft geïnitieerd</td></tr><tr><td>initiatingUserEmail</td><td>tekenreeks</td><td>E-mailadres van de gebruiker die de bewerking heeft geïnitieerd</td></tr><tr><td>initiatingUserId</td><td>tekenreeks</td><td>ID van de gebruiker die de bewerking heeft geïnitieerd</td></tr><tr><td>initiatingUserIpAddress</td><td>tekenreeks</td><td>IP-adres van de externe client van de aanvraag waarmee de bewerking is geïnitieerd. Een geldig IPv4- of IPv6-adres.</td></tr><tr><td>initiatingUserRole</td><td>tekenreeks</td><td>Rol of bevoegdheidsniveau waarmee het de initiërende gebruiker wordt toegestaan om de bewerking uit te voeren</td></tr><tr><td>podUri</td><td>tekenreeks</td><td>Uniform Resource Identifier (URI) van de pod waar de bewerking heeft plaatsgevonden</td></tr><tr><td>siteId</td><td>tekenreeks</td><td>ID van de site waar de bewerking heeft plaatsgevonden</td></tr><tr><td>siteName</td><td>tekenreeks</td><td>Naam van de site waar de bewerking heeft plaatsgevonden</td></tr><tr><td>siteUri</td><td>tekenreeks</td><td>Uniform Resource Identifier (URI) van de site waar de bewerking heeft plaatsgevonden</td></tr><tr><td>tenantId</td><td>tekenreeks</td><td>ID van de tenant waar de bewerking heeft plaatsgevonden</td></tr><tr><td>tenantName</td><td>tekenreeks</td><td>Naam van de tenant waar de bewerking heeft plaatsgevonden</td></tr><tr><td>tenantUri</td><td>tekenreeks</td><td>Uniform Resource Identifier (URI) van de tenant waar de bewerking heeft plaatsgevonden</td></tr><tr><td>traceUuid</td><td>tekenreeks</td><td>Automatisch gegenereerde UUID die identiek is voor alle gebeurtenissen in een batch, zoals meerdere machtigingen die met één gebruikersactie zijn gewijzigd.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

De gebeurtenis `batch_revoke_personal_access_token` vindt plaats wanneer een tenant wordt geschorst of verwijderd, of wanneer een gebruiker wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>patUserId</td><td>tekenreeks</td><td>ID van de gebruiker wiens PAT's zijn ingetrokken. Niet opgenomen indien PAT's voor de volledige tenant zijn ingetrokken.</td></tr></tbody></table>

## batch\_revoke\_session

De gebeurtenis `batch_revoke_sessions` treedt op wanneer alle sessies die aan een tenant of gebruiker zijn gekoppeld, worden ingetrokken.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>sessionUserId</td><td>tekenreeks</td><td>ID van de gebruiker wiens sessies zijn ingetrokken. Niet opgenomen indien sessies voor de volledige tenant zijn ingetrokken.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

De gebeurtenis `create_or_update_oidc_config` vindt plaats wanneer de OIDC-configuratie wordt gewijzigd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>isSecretUpdated</td><td>booleaanse waarde</td><td>Geeft aan of het geheim is bijgewerkt. De daadwerkelijke geheime waarde wordt niet vastgelegd. Met dit kenmerk kunnen beheerders wijzigingen in hun organisatie bijhouden, bijvoorbeeld wijzigingen die van invloed zijn op de functionaliteit van het systeem of die ervoor zorgen dat gepland rouleren van geheimen correct wordt uitgevoerd.</td></tr><tr><td>newSettingsValue</td><td>tekenreeks</td><td>Nieuwe OIDC-configuratie-instellingen</td></tr><tr><td>oldSettingsValue</td><td>tekenreeks</td><td>Vorige OIDC-configuratie-instellingen</td></tr><tr><td>resourceId</td><td>tekenreeks</td><td>Resource-ID van een OIDC-configuratie</td></tr></tbody></table>

## create\_or\_update\_saml\_config

De gebeurtenis `create_or_update_saml_config` vindt plaats wanneer de SAML-configuratie wordt gewijzigd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newSettingsValue</td><td>tekenreeks</td><td>Nieuwe SAML-configuratie-instellingen</td></tr><tr><td>oldSettingsValue</td><td>tekenreeks</td><td>Vorige SAML-configuratie-instellingen</td></tr><tr><td>resourceId</td><td>tekenreeks</td><td>Resource-ID van een SAML-configuratie</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

De gebeurtenis `create_or_update_uat_configuration` vindt plaats wanneer er wijzigingen worden aangebracht in de UAT-JWT-configuratie (Unified Access Token-JSON Web Token). Deze gebeurtenis wordt gebruikt om wijzigingen bij te houden voor beveiligingscompliance en probleemoplossing.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>configId</td><td>tekenreeks</td><td>Unieke ID (UUID) van de UAT-JWT-configuratie</td></tr><tr><td>isSecretUpdated</td><td>booleaanse waarde</td><td>Geeft aan of het geheim is bijgewerkt. De daadwerkelijke geheime waarde wordt niet vastgelegd. Met dit kenmerk kunnen beheerders wijzigingen in openbare sleutel- of jwks_uri-waarden bijhouden.</td></tr><tr><td>issuer</td><td>tekenreeks</td><td>Claimwaarde van de JWT-uitgever. Wordt gebruikt om de IdP te identificeren waarop de configuratiewijziging van toepassing is.</td></tr><tr><td>newSettingsValue</td><td>tekenreeks</td><td>Nieuwe UAT-JWT-configuratie-instellingen. De waarden zijn JSON geserialiseerd en sluiten gevoelige sleutels uit, zoals publicKey en publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>tekenreeks</td><td>Vorige UAT-JWT-configuratie-instellingen. De waarden zijn JSON geserialiseerd en sluiten gevoelige sleutels uit, zoals publicKey en publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

De gebeurtenis `create_personal_access_token` vindt plaats wanneer een persoonlijk toegangstoken (PAT) wordt gegenereerd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>expiresAt</td><td>tekenreeks</td><td>Tijdstempel van wanneer het PAT verloopt. Niet opgenomen als het maken mislukt is.</td></tr><tr><td>tokenId</td><td>tekenreeks</td><td>ID van het gemaakte PAT. Niet opgenomen als het maken mislukt is.</td></tr><tr><td>tokennaam</td><td>tekenreeks</td><td>Naam van het PAT</td></tr></tbody></table>

## create\_private\_connection

De gebeurtenis `create_private_connection` vindt plaats wanneer een privéverbinding wordt gemaakt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>description</td><td>tekenreeks</td><td>Beschrijving van de privéverbinding</td></tr><tr><td>endpointServiceName</td><td>tekenreeks</td><td>AWS-eindpuntservicenaam van de privéverbinding</td></tr><tr><td>name</td><td>tekenreeks</td><td>Naam van de privéverbinding</td></tr><tr><td>privateConnectionId</td><td>tekenreeks</td><td>ID van de gemaakte privéverbinding</td></tr><tr><td>region</td><td>tekenreeks</td><td>AWS-regio waar de privéverbinding wordt gemaakt</td></tr></tbody></table>

## create\_site

De gebeurtenis `create_site` vindt plaats wanneer een site in een tenant wordt gemaakt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## create\_tenant

De gebeurtenis `create_tenant` vindt plaats wanneer een tenant wordt gemaakt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## create\_user

De gebeurtenis `create_user` vindt plaats wanneer een nieuwe gebruiker in een tenant wordt gemaakt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>email</td><td>tekenreeks</td><td>E-mailadres van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>language</td><td>tekenreeks</td><td>Taalcode van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>locale</td><td>tekenreeks</td><td>Landinstellingscode van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>userId</td><td>tekenreeks</td><td>Unieke ID van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>userName</td><td>tekenreeks</td><td>Gebruikersnaam van de gebruiker die aan de tenant is toegevoegd</td></tr></tbody></table>

## create\_uat\_revocation

De gebeurtenis `create_uat_revocation` vindt plaats wanneer een JSON Web Token (JWT) wordt toegevoegd aan de blokkeringslijst. Deze gebeurtenis wordt gebruikt om wijzigingen bij te houden voor beveiligingscompliance en toegangsbeheer.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>revokedJwtRecords</td><td>tekenreeks</td><td>JSON-array van JWT-records die worden toegevoegd aan de blokkeringslijst. Elke record bevat 'jti' (JWT-ID) en 'exp' (vervaltijdstempel in Unix Epoch-seconden).</td></tr></tbody></table>

## delete\_oidc\_config

De `delete_oidc_config` gebeurtenis vindt plaats wanneer de OIDC-configuratie wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>idpConfigurationId</td><td>tekenreeks</td><td>ID van de IdP-configuratie</td></tr><tr><td>idpConfigurationName</td><td>tekenreeks</td><td>Naam van de IdP-configuratie</td></tr><tr><td>resourceId</td><td>tekenreeks</td><td>Resource-ID van de OIDC-configuratie</td></tr></tbody></table>

## delete\_private\_connection

De gebeurtenis `delete_private_connection` vindt plaats wanneer een privéverbinding in een tenant wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>privateConnectionId</td><td>tekenreeks</td><td>ID van de verwijderde privéverbinding</td></tr></tbody></table>

## delete\_saml\_config

De `delete_saml_config` gebeurtenis vindt plaats wanneer de SAML-configuratie wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>idpConfigurationId</td><td>tekenreeks</td><td>ID van de IdP-configuratie</td></tr><tr><td>idpConfigurationName</td><td>tekenreeks</td><td>Naam van de IdP-configuratie</td></tr><tr><td>resourceId</td><td>tekenreeks</td><td>Resource-ID van de SAML-configuratie</td></tr></tbody></table>

## delete\_site

De gebeurtenis `delete_site` vindt plaats wanneer een site uit een tenant wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## delete\_tenant

De gebeurtenis `delete_tenant` vindt plaats wanneer een tenant wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## delete\_user

De gebeurtenis `delete_user` vindt plaats wanneer een gebruiker uit een tenant wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>email</td><td>tekenreeks</td><td>E-mailadres van de verwijderde gebruiker</td></tr><tr><td>userId</td><td>tekenreeks</td><td>ID van de verwijderde gebruiker</td></tr><tr><td>userName</td><td>tekenreeks</td><td>Gebruikersnaam van de verwijderde gebruiker</td></tr></tbody></table>

## delete\_uat\_configuration

De gebeurtenis `delete_uat_configuration` vindt plaats wanneer een JSON Web Token (JWT)-configuratie voor een identiteitsprovider (IdP) wordt verwijderd. Deze gebeurtenis wordt gebruikt om wijzigingen bij te houden voor beveiligingscompliance en toegangsbewaking.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>configId</td><td>tekenreeks</td><td>Unieke ID (UUID) van de verwijderde UAT-JWT-configuratie</td></tr><tr><td>issuer</td><td>tekenreeks</td><td>Claimwaarde van de JWT-uitgever van de verwijderde configuratie. Wordt gebruikt om de betreffende IdP te identificeren.</td></tr></tbody></table>

## delete\_uat\_revocation

De gebeurtenis `delete_uat_revocation` vindt plaats wanneer een JSON Web Token (JWT) wordt verwijderd uit de blokkeringslijst.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>jti</td><td>tekenreeks</td><td>JWT-ID die is verwijderd uit de blokkeringslijst</td></tr></tbody></table>

## get\_sites

De gebeurtenis `get_sites` vindt plaats wanneer een lijst met sites onder een tenant wordt opgevraagd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## get\_users

De gebeurtenis `get_user` vindt plaats wanneer een lijst met gebruikers binnen een tenant of site wordt opgevraagd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## jwt\_login

De gebeurtenis `jwt_login` vindt plaats bij aanmelding bij Tableau Cloud Manager (TCM) met behulp van een JSON Web Token (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>jti</td><td>tekenreeks</td><td>JWT-ID-claim. Wordt gebruikt om het token te volgen bij aanmelding bij TCM.</td></tr><tr><td>jwtType</td><td>tekenreeks</td><td>Het type JWT dat wordt gebruikt voor de inlogaanvraag</td></tr><tr><td>newSessionId</td><td>tekenreeks</td><td>ID van de sessie die door de inlogaanvraag is gemaakt. Dit kenmerk wordt niet opgenomen voor mislukte inlogpogingen.</td></tr></tbody></table>

## list\_personal\_access\_tokens

De gebeurtenis `list_personal_access_tokens` vindt plaats wanneer alle geldige persoonlijke toegangstokens (PAT's) in Tableau Cloud Manager (TCM) worden opgevraagd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## merge\_tenant

De gebeurtenis `merge_tenant` vindt plaats wanneer een Tableau Cloud Manager-tenant wordt samengevoegd met een andere tenant. Dankzij deze consolidatie kunnen Cloud-beheerders alle sites onder één tenant beheren en profiteren van uniforme governance.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>sourceTenantId</td><td>tekenreeks</td><td>ID van de brontenant in de samenvoegingsbewerking</td></tr><tr><td>sourceTenantName</td><td>tekenreeks</td><td>Naam van de brontenant in de samenvoegingsbewerking</td></tr><tr><td>sourceTenantUri</td><td>tekenreeks</td><td>Uniform Resource Identifier (URI) van de brontenant in de samenvoegingsbewerking</td></tr></tbody></table>

## migrate\_site

De gebeurtenis `migrate_site` vindt plaats wanneer een site wordt gemigreerd naar een tenant.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## personal\_access\_token\_login

De gebeurtenis `personal_access_token_login` vindt plaats wanneer een persoonlijke toegangstoken (PAT) wordt gebruikt voor aanmelding bij Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newSessionId</td><td>tekenreeks</td><td>ID van de sessie die door deze inlogaanvraag is gemaakt. Niet opgenomen als het inloggen is mislukt.</td></tr><tr><td>tokenId</td><td>tekenreeks</td><td>ID van het PAT dat gebruikt is voor het inloggen</td></tr><tr><td>tokennaam</td><td>tekenreeks</td><td>Naam van het PAT</td></tr></tbody></table>

## reactivate\_site

De gebeurtenis `reactivate_site` vindt plaats wanneer een site in een tenant opnieuw wordt geactiveerd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## revoke\_personal\_access\_token

De gebeurtenis `revoke_personal_access_token` vindt plaats wanneer een persoonlijk toegangstoken (PAT) wordt ingetrokken in Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>tokenId</td><td>tekenreeks</td><td>ID van het ingetrokken PAT</td></tr><tr><td>tokennaam</td><td>tekenreeks</td><td>Naam van het PAT</td></tr></tbody></table>

## revoke\_session

De gebeurtenis `revoke_session` vindt plaats wanneer een gebruiker wordt uitgelogd vanwege een ingetrokken sessie, bijvoorbeeld wanneer een gebruiker zich expliciet uitlogt of wanneer de sessie verloopt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td colspan="3">Deze gebeurtenis maakt alleen gebruik van algemene kenmerken. Zie het gedeelte <a href="#common-attributes">Algemene kenmerken</a> in dit onderwerp voor meer informatie.</td></tr></tbody></table>

## site\_capacity\_change

De gebeurtenis `site_capacity_change` vindt plaats wanneer de capaciteitstoewijzing voor een specifieke site wordt gewijzigd. Elke gebeurtenis is van toepassing op één capaciteitstype. Het wijzigen van meerdere capaciteiten levert voor elke capaciteit een aparte gebeurtenis op.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>capacityName</td><td>tekenreeks</td><td>Canonieke naam van het capaciteitstype dat is gewijzigd</td></tr><tr><td>newCapacityAmount</td><td>geheel getal</td><td>Nieuwe hoeveelheid capaciteit die aan de site is toegewezen</td></tr><tr><td>oldCapacityAmount</td><td>geheel getal</td><td>Vorige hoeveelheid capaciteit die aan de site is toegewezen</td></tr></tbody></table>

## site\_capaciteit\_default\_change

De gebeurtenis `site_capacity_default_change` vindt plaats wanneer de standaardtoewijzing van sitecapaciteit op tenantniveau wordt gewijzigd. De standaardinstelling is van toepassing op nieuwe sites die aan de tenant worden toegevoegd en verandert niets aan bestaande sites. Omdat de wijziging de standaardtenant instelt in plaats van een specifieke site te wijzigen, zijn de kenmerken `siteId`, `siteName` en `siteUri` null.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>capacityName</td><td>tekenreeks</td><td>Canonieke naam van het capaciteitstype dat is gewijzigd</td></tr><tr><td>newCapacityAmount</td><td>geheel getal</td><td>Nieuwe standaardhoeveelheid capaciteit</td></tr><tr><td>oldCapacityAmount</td><td>geheel getal</td><td>Vorige standaardhoeveelheid capaciteit</td></tr></tbody></table>

## site\_limits\_change

De gebeurtenis `site_limits_change` vindt plaats wanneer de licentiecapaciteitslimieten op siteniveau voor siterollen (Creator, Explorer of Viewer) worden gewijzigd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newCreatorCapacity</td><td>geheel getal</td><td>Nieuwe waarde voor de limiet voor de siterol Creator. Niet opgenomen als de nieuwe limiet de standaard cloudlimiet is.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Nieuwe Creator-limiet is ingesteld op de standaard cloudlimiet</td></tr><tr><td>newExplorerCapacity</td><td>geheel getal</td><td>Nieuwe waarde voor de limiet voor de siterol Explorer. Niet opgenomen als de nieuwe limiet de standaard cloudlimiet is.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Nieuwe Explorer-limiet is ingesteld op de standaard cloudlimiet</td></tr><tr><td>newViewerCapacity</td><td>geheel getal</td><td>Nieuwe waarde voor de limiet voor de siterol Viewer. Niet opgenomen als de nieuwe limiet de standaard cloudlimiet is.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Nieuwe Viewer-limiet is ingesteld op de standaard cloudlimiet</td></tr><tr><td>oldCreatorCapacity</td><td>geheel getal</td><td>Vorige waarde voor de limiet voor de siterol Creator. Niet opgenomen als de vorige limiet de standaard cloudlimiet was.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Vorige Creator-limiet was ingesteld op de standaard cloudlimiet</td></tr><tr><td>oldExplorerCapacity</td><td>geheel getal</td><td>Vorige waarde voor de limiet voor de siterol Explorer. Niet opgenomen als de vorige limiet de standaard cloudlimiet was.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Vorige Explorer-limiet was ingesteld op de standaard cloudlimiet</td></tr><tr><td>oldViewerCapacity</td><td>geheel getal</td><td>Vorige waarde voor de limiet voor de siterol Viewer. Niet opgenomen als de vorige limiet de standaard cloudlimiet was.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>booleaanse waarde</td><td>Vorige Viewer-limiet was ingesteld op de standaard cloudlimiet</td></tr></tbody></table>

## suspend\_site

De gebeurtenis `suspend_site` vindt plaats wanneer een site in een tenant wordt opgeschort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>suspensionSource</td><td>tekenreeks</td><td>Bron voor de site-opschorting</td></tr></tbody></table>

## tcm\_activity\_log\_access

De gebeurtenis `tcm_activity_log_access` vindt plaats wanneer data in het Tableau Cloud Manager (TCM)-activiteitenlogboek worden geopend.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>eventProcessedTimeEnd</td><td>tekenreeks</td><td>Eindtijd (gebaseerd op het verwerkte tijdstempel van de gebeurtenis) van de geopende data. Als dit niet is opgenomen, kunt u ervan uitgegaan dat alle beschikbare data zijn geopend.</td></tr><tr><td>eventProcessedTimeStart</td><td>tekenreeks</td><td>Starttijd (gebaseerd op het verwerkte tijdstempel van de gebeurtenis) van de geopende data. Als dit niet is opgenomen, kunt u ervan uitgegaan dat alle beschikbare data zijn geopend.</td></tr><tr><td>eventTypeAccessed</td><td>tekenreeks</td><td>Typen gebeurtenissen waartoe toegang is verkregen. Als dit niet is opgenomen, kunt u ervan uitgegaan dat alle beschikbare data zijn geopend.</td></tr></tbody></table>

## track\_private\_connection\_usage

De gebeurtenis `track_private_connection_usage` bewaakt het gebruik van privéverbindingen in een tenant en registreert elk uur de data.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>endpointId</td><td>tekenreeks</td><td>De eindpunt-ID van de virtuele privécloud (VPC) van de privéverbinding</td></tr><tr><td>endpointServiceName</td><td>tekenreeks</td><td>AWS-eindpuntservicenaam van de privéverbinding</td></tr><tr><td>endpointServiceRegion</td><td>tekenreeks</td><td>AWS-eindpuntserviceregio van de privéverbinding</td></tr><tr><td>usageQuantity</td><td>lang</td><td>De hoeveelheid data die via een privéverbinding wordt verzonden, in bytes. Deze waarde weerspiegelt het gebruik tijdens het uur vóór de logboekvermelding.</td></tr></tbody></table>

## update\_personal\_access\_token

De gebeurtenis `update_personal_access_token` vindt plaats wanneer een persoonlijk toegangstoken (PAT) wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>expiresAt</td><td>tekenreeks</td><td>Tijdstempel van wanneer het PAT verloopt</td></tr><tr><td>tokenId</td><td>tekenreeks</td><td>ID van het gemaakte PAT. Niet opgenomen als het maken mislukt is.</td></tr><tr><td>tokennaam</td><td>tekenreeks</td><td>Naam van het PAT</td></tr></tbody></table>

## update\_private\_connection

De gebeurtenis `update_private_connection` vindt plaats wanneer een privéverbinding wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newDescription</td><td>tekenreeks</td><td>Nieuwe beschrijving van de privéverbinding</td></tr><tr><td>newSiteIds</td><td>tekenreeks</td><td>Door komma's gescheiden lijst met nieuwe privéverbindingssite-ID's.</td></tr><tr><td>oldDescription</td><td>tekenreeks</td><td>Vorige beschrijving van de privéverbinding</td></tr><tr><td>oldSiteIds</td><td>tekenreeks</td><td>Door komma's gescheiden lijst met eerdere privéverbindingssite-ID's.</td></tr><tr><td>privateConnectionId</td><td>tekenreeks</td><td>ID van de bijgewerkte privéverbinding</td></tr></tbody></table>

## update\_session

De gebeurtenis `update_session` vindt plaats wanneer de vervaltijd van een sessie wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>expiresAt</td><td>tekenreeks</td><td>Nieuwe vervaltijd van de sessie</td></tr></tbody></table>

## update\_tenant

De gebeurtenis `update_tenant` vindt plaats wanneer de naam of status van de tenant wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newStatus</td><td>tekenreeks</td><td>Status van de tenant nadat deze is bijgewerkt</td></tr><tr><td>newTenantName</td><td>tekenreeks</td><td>Naam van de tenant nadat deze is bijgewerkt</td></tr><tr><td>newTenantOrg62Id</td><td>tekenreeks</td><td>Org62-ID van de tenant nadat deze is bijgewerkt</td></tr><tr><td>newTenantUri</td><td>tekenreeks</td><td>Uniform Resource Identifier (URI) van de tenant nadat deze is bijgewerkt</td></tr><tr><td>oldStatus</td><td>tekenreeks</td><td>Status van de tenant voordat deze werd bijgewerkt</td></tr><tr><td>oldTenantOrg62Id</td><td>tekenreeks</td><td>Org62-ID van de tenant voordat deze werd bijgewerkt</td></tr></tbody></table>

## update\_user

De gebeurtenis `update_user` vindt plaats wanneer een bestaande gebruiker in de tenant wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>newEmail</td><td>tekenreeks</td><td>Nieuw e-mailadres van de gebruiker</td></tr><tr><td>newLanguage</td><td>tekenreeks</td><td>Nieuwe taalcode van de gebruiker</td></tr><tr><td>newLocale</td><td>tekenreeks</td><td>Nieuwe landinstellingscode van de gebruiker</td></tr><tr><td>oldEmail</td><td>tekenreeks</td><td>Vorige e-mailadres van de gebruiker</td></tr><tr><td>oldLanguage</td><td>tekenreeks</td><td>Vorige taalcode van de gebruiker</td></tr><tr><td>oldLocale</td><td>tekenreeks</td><td>Vorige landinstellingscode van de gebruiker</td></tr><tr><td>userId</td><td>tekenreeks</td><td>Unieke ID van de toegevoegde gebruiker</td></tr><tr><td>userName</td><td>tekenreeks</td><td>Gebruikersnaam van de gebruiker die aan de tenant is toegevoegd</td></tr></tbody></table>

## update\_user\_site\_role

De gebeurtenis `update_user_site_role` vindt plaats wanneer de toegang van een gebruiker tot een site wordt bijgewerkt, door de siterol van de gebruiker toe te voegen, te wijzigen of te verwijderen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>email</td><td>tekenreeks</td><td>E-mailadres van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>newIdp</td><td>tekenreeks</td><td>Nieuwe verificatiemethode die aan de sitegebruiker is toegewezen, of null als de gebruiker van de site wordt verwijderd.</td></tr><tr><td>newRole</td><td>tekenreeks</td><td>Nieuwe rol van de gebruiker op de site, of null als de gebruiker van de site wordt verwijderd.</td></tr><tr><td>oldIdp</td><td>tekenreeks</td><td>Vorige verificatiemethode die aan de sitegebruiker was toegewezen, of null als de gebruiker nog geen rol op de site had.</td></tr><tr><td>oldRole</td><td>tekenreeks</td><td>Vorige rol van de gebruiker op de site, of null als de gebruiker nog geen rol op de site had.</td></tr><tr><td>userId</td><td>tekenreeks</td><td>De unieke ID van de gebruiker</td></tr><tr><td>userName</td><td>tekenreeks</td><td>Gebruikersnaam van de gebruiker die aan de site is toegevoegd</td></tr></tbody></table>

## update\_user\_tenant\_role

De gebeurtenis `update_user_tenant_role` vindt plaats wanneer de toegang van een gebruiker tot een tenant wordt bijgewerkt, door de rol van cloudbeheerder toe te voegen, te wijzigen of te verwijderen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>email</td><td>tekenreeks</td><td>E-mailadres van de gebruiker die aan de tenant is toegevoegd</td></tr><tr><td>newIdp</td><td>tekenreeks</td><td>Nieuwe verificatiemethode die aan de tenantgebruiker is toegewezen, of null als de gebruiker uit de tenant wordt verwijderd.</td></tr><tr><td>newRole</td><td>tekenreeks</td><td>Nieuwe rol van de gebruiker in de tenant, of null als de gebruiker uit de tenant wordt verwijderd.</td></tr><tr><td>oldIdp</td><td>tekenreeks</td><td>Vorige verificatiemethode die aan de tenantgebruiker was toegewezen, of null als de gebruiker nog geen rol in de tenant had.</td></tr><tr><td>oldRole</td><td>tekenreeks</td><td>Vorige rol van de gebruiker in de tenant, of null als de gebruiker nog geen rol in de tenant had.</td></tr><tr><td>userId</td><td>tekenreeks</td><td>De unieke ID van de gebruiker</td></tr><tr><td>userName</td><td>tekenreeks</td><td>Gebruikersnaam van de gebruiker die aan de tenant is toegevoegd</td></tr></tbody></table>

## user\_login\_create\_session

De gebeurtenis `user_login_create_session` vindt plaats wanneer een gebruiker zich aanmeldt bij Tableau Cloud Manager (TCM) via de aanmeldpagina of andere interactieve login.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>expiresAt</td><td>tekenreeks</td><td>Tijdstempel van wanneer de sessie verloopt. Niet opgenomen als het maken mislukt is.</td></tr><tr><td>idpId</td><td>tekenreeks</td><td>ID van de IdP, die aangeeft hoe de gebruiker wordt geverifieerd.</td></tr><tr><td>idpName</td><td>tekenreeks</td><td>Naam van de IdP, die aangeeft hoe de gebruiker wordt geverifieerd.</td></tr><tr><td>newSessionId</td><td>tekenreeks</td><td>Nieuwe ID van de sessiesleutel. Niet opgenomen als het maken mislukt is.</td></tr></tbody></table>

## validate\_uat\_jwt

De gebeurtenis `validate_uat_jwt` vindt plaats bij het valideren van een JSON Web Token (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>configId</td><td>tekenreeks</td><td>JWT-configuratie-ID die wordt gebruikt voor validatie</td></tr><tr><td>jti</td><td>tekenreeks</td><td>JWT-ID-claim. Wordt gebruikt om het token bij aanmelding te volgen.</td></tr><tr><td>jwtIssuer</td><td>tekenreeks</td><td>'iss' (uitgever)-claim van het JWT</td></tr><tr><td>resourceId</td><td>tekenreeks</td><td>ID van de resource die is doorgegeven aan het validatie-eindpunt. Dit is tenantId of siteId.</td></tr><tr><td>scope</td><td>tekenreeks</td><td>'scope'-claim van het JWT die wordt gebruikt voor autorisatie</td></tr><tr><td>tokenExpirationTime</td><td>tekenreeks</td><td>Waarde van de 'exp' (vervaltijd)-claim van het JWT</td></tr><tr><td>username</td><td>tekenreeks</td><td>Gebruikersnaam die is opgenomen in het JWT</td></tr></tbody></table>