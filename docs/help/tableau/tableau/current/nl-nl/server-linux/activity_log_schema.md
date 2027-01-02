---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfc09c247734e77e966f58b418f72891cee982a127f638fbcf15e88ccfe51025
title: Sitegebeurtenistypen in het activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b3195efee68d6191ba58a53e3c76889f137726838488dfaf4e1198e104b59d3
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sitegebeurtenistypen in het activiteitenlogboek

In dit onderwerp worden de sitegebeurtenistypen en -kenmerken in het activiteitenlogboek beschreven.

## Details over gebeurtenistypen

Hieronder vindt u een beschrijving van sitegebeurtenistypen en -kenmerken in het activiteitenlogboek.Gebruik de alfabetisch gesorteerde lijst met gebeurtenistypen aan de rechterkant, of **Ctrl/Cmd-f** om direct naar de trefwoorden te gaan die u in gedachten heeft.

**Opmerking:** tijdstempels voor gebeurtenissen worden vastgelegd in ISO 8601 UTC.

## Algemene kenmerken

In de tabel staan algemene kenmerken voor alle sitegebeurtenissen in het activiteitenlogboek.Voor gebeurtenisspecifieke kenmerken kunt u de tabellen met afzonderlijke gebeurtenissen in dit onderwerp raadplegen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>actorUserId</td><td>geheel getal</td><td>ID van de gebruiker die de actie heeft uitgevoerd en de gebeurtenis heeft geïnitieerd</td></tr><tr><td>actorUserLuid</td><td>tekenreeks</td><td>LUID van de gebruiker die de actie heeft uitgevoerd en de gebeurtenis heeft geïnitieerd</td></tr><tr><td>eventOutcome</td><td>tekenreeks</td><td>Geeft het uiteindelijke resultaat van de bewerking weer.Mogelijke waarden zijn:<ul><li><b>succes:</b> de bewerkingspoging is succesvol afgerond.</li><li><b>unauthorized:</b> de initiërende gebruiker is niet geautoriseerd om de bewerking uit te voeren.</li><li><b>client_error:</b> de bewerking is mislukt en de oorzaak kan worden toegeschreven aan de client/aanroeper.Mogelijk oorzaken zijn bijvoorbeeld ongeldige API-aanvraagparameters, een time-out van de clientverbinding, of beperking.</li><li><b>internal_error:</b> de bewerking is mislukt vanwege een onverwachte interne fout.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>tekenreeks</td><td>Geeft aanvullende details over het resultaat van de gebeurtenis</td></tr><tr><td>eventProcessedTime</td><td>tekenreeks</td><td>Tijdstempel waarop de gebeurtenis beschikbaar werd gesteld in het activiteitenlogboek.Dit kenmerk is van toepassing op gebeurtenissen die zijn geschreven na de Hyperforce-migratie van maart 2026.Gebruik het kenmerk <code>eventTime</code> om het tijdstempel te zien waarop de gebeurtenis plaatsvond.</td></tr><tr><td>eventTime</td><td>tekenreeks</td><td>Tijdstempel waarop de gebeurtenis plaatsvond</td></tr><tr><td>initiatingUserId</td><td>geheel getal</td><td>ID van de initiërende gebruiker.Deze waarde is meestal hetzelfde als <code>actorUserId</code> en verschilt alleen bij gedelegeerde verificatie, zoals vertrouwde tickets of imitatie.Tijdens imitatie is dit de ID van de beheerder die de sessie heeft geïnitieerd.Als de sessie geen initiërende gebruiker heeft of als er geen sessie bestaat, gebruikt <code>initiatingUserId</code> de waarde van <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>tekenreeks</td><td>LUID van de initiërende gebruiker.Bij imitatie is dit de LUID van de beheerder die de imitatie heeft geïnitieerd.Bij een standaardaanmelding is de waarde hetzelfde als <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>tekenreeks</td><td>Naam van de licentierol van de gebruiker toen de gebeurtenis plaatsvond</td></tr><tr><td>serviceName</td><td>tekenreeks</td><td>Naam van de service die de gebeurtenis heeft geïnitieerd, zoals vizportal, vizqlserver of sitesaml.</td></tr><tr><td>siteLuid</td><td>tekenreeks</td><td>LUID van de Tableau-site waar de gebeurtenis plaatsvond</td></tr><tr><td>siteRoleId</td><td>geheel getal</td><td>De siterol-ID van de gebruiker.De waarden zijn als volgt: 0 = Sitebeheerder Explorer, 1 = Supportgebruiker, 2 = Explorer kan publiceren, 3 = Explorer, 7 = Gast, 8 = Zonder licentie, 9 = Viewer, 10 = Creator en 11 = Sitebeheerder Creator.</td></tr><tr><td>systemAdminLevel</td><td>geheel getal</td><td>Geeft aan of de gebruiker een systeembeheerder is.De waarden zijn als volgt: 10 = systeembeheerder en 0 = geen systeembeheerder.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

De gebeurtenis `add_delete_user_to_group` wordt geregistreerd wanneer er een gebruiker wordt toegevoegd aan of verwijderd uit een groep.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>groupId</td><td>geheel getal</td><td>De ID van de groep</td></tr><tr><td>groupLuid</td><td>tekenreeks</td><td>De LUID van de groep</td></tr><tr><td>groupOperation</td><td>tekenreeks</td><td>Groepsbewerking, gebruiker toevoegen aan of verwijderen uit een groep</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>userId</td><td>geheel getal</td><td>De ID van de gebruiker</td></tr><tr><td>userLuid</td><td>tekenreeks</td><td>De LUID van de gebruiker</td></tr></tbody></table>

## content\_owner\_change

De gebeurtenis `content_owner_change` wordt geregistreerd wanneer de eigenaar van de inhoud verandert.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de eigenaar de inhoud heeft gewijzigd</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>LUID van de inhoud die door de eigenaar is gewijzigd</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>Naam van de inhoud waarvan de eigenaar de naam heeft gewijzigd</td></tr><tr><td>contentType</td><td>tekenreeks</td><td>Het type inhoud, zoals een databron, werkmap of weergave</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>newOwnerId</td><td>geheel getal</td><td>De ID van de nieuwe eigenaar van de inhoud</td></tr><tr><td>newOwnerLuid</td><td>tekenreeks</td><td>De LUID van de nieuwe eigenaar van de inhoud</td></tr><tr><td>oldOwnerId</td><td>geheel getal</td><td>De ID van de oude eigenaar van de inhoud</td></tr><tr><td>oldOwnerLuid</td><td>tekenreeks</td><td>De LUID van de oude eigenaar van de inhoud</td></tr></tbody></table>

## create\_delete\_group

De gebeurtenis `create_delete_group` wordt geregistreerd wanneer er een groep wordt gemaakt of verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>groupDomain</td><td>tekenreeks</td><td>Het domein van de groep, zoals lokaal</td></tr><tr><td>groupId</td><td>geheel getal</td><td>De ID van de groep</td></tr><tr><td>groupLuid</td><td>tekenreeks</td><td>De LUID van de groep</td></tr><tr><td>groupName</td><td>tekenreeks</td><td>De naam van de groep waarvan de rechten zijn gewijzigd</td></tr><tr><td>groupOperation</td><td>tekenreeks</td><td>Groepsbewerking, maken of verwijderen</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr></tbody></table>

## create\_permissions

De gebeurtenis `create_permissions` wordt geregistreerd wanneer er een nieuwe expliciete machtigingsregel wordt gemaakt.

**Opmerking:** verouderd in oktober 2024.Gebruik in plaats daarvan de gebeurtenis [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td>Het type inhoud, zoals een project of werkmap, waarvan de machtigingen zijn gewijzigd</td></tr><tr><td>capabilityId</td><td>geheel getal</td><td>De ID van de mogelijkheid.Een mogelijkheid verwijst naar de mogelijkheid om een bepaalde actie, zoals weergeven, filteren, downloaden of verwijderen, uit te voeren op inhoud</td></tr><tr><td>capabilityValue</td><td>tekenreeks</td><td>Beschrijving van de mogelijkheid</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van het inhoudsitem</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>granteeValue</td><td>tekenreeks</td><td>De bijgewerkte machtigingswaarde, zoals 'gebruiker toestaan' of 'groep toestaan'</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr></tbody></table>

## delete\_all\_permissions

De gebeurtenis `delete_all_permissions` wordt geregistreerd wanneer alle expliciete machtigingsregels voor inhoud worden verwijderd, meestal wanneer inhoud wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td>Het type inhoud, zoals een project of werkmap, waarvan de machtigingen zijn gewijzigd</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van de inhoud</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr></tbody></table>

## delete\_permissions

De gebeurtenis `delete_permissions` wordt geregistreerd wanneer een expliciete machtigingsregel uit een inhoudsitem wordt verwijderd via de REST API.Zie [Machtigingsmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_permissions.htm) in de Help van de Tableau REST API voor meer informatie.

Andere manieren om machtigingen te verwijderen, worden geregistreerd als verschillende gebeurtenissen:

- Het verwijderen van een mogelijkheid in het dialoogvenster Machtigingen wordt geregistreerd als een `set_permissions`\-gebeurtenis met het `permissionType``unspecified`, omdat de volledige machtigingenset van de ontvanger wordt vervangen.
- Het verwijderen van inhoud wordt geregistreerd als `delete_all_permissions`.
- Het verwijderen van een gebruiker of groep wordt geregistreerd als `delete_permissions_grantee`.

Als u alle verwijderde machtigingen wilt vastleggen, monitort u `set_permissions`, `delete_all_permissions` en `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td>Het type inhoud, zoals een project of werkmap, waarvan de machtigingen zijn gewijzigd</td></tr><tr><td>capabilityId</td><td>geheel getal</td><td>De ID van de mogelijkheid.Een mogelijkheid verwijst naar de mogelijkheid om een bepaalde actie, zoals weergeven, filteren, downloaden of verwijderen, uit te voeren op inhoud</td></tr><tr><td>capabilityValue</td><td>tekenreeks</td><td>Beschrijving van de mogelijkheid</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van de inhoud</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger.Deze waarde kan null zijn als de ontvanger onlangs is verwijderd of als de LUID-opzoekservice niet beschikbaar is.Het kenmerk <code>granteeId</code> is altijd aanwezig.</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>granteeValue</td><td>tekenreeks</td><td>De bijgewerkte machtigingswaarde, zoals 'gebruiker toestaan' of 'groep toestaan'</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr></tbody></table>

## delete\_permissions\_grantee

De gebeurtenis `delete_permissions_grantee` wordt geregistreerd wanneer alle expliciete machtigingsregels voor een gebruiker of groep worden verwijderd, meestal wanneer de gebruiker of groep wordt verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger.Deze waarde kan null zijn als de ontvanger onlangs is verwijderd of als de LUID-opzoekservice niet beschikbaar is.Het kenmerk <code>granteeId</code> is altijd aanwezig.</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr></tbody></table>

## display\_sheet\_tabs

De gebeurtenis `display_sheet_tabs` wordt geregistreerd wanneer de waarde 'Tabbladweergaven' in een werkmap wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>displayTabs</td><td>booleaanse waarde</td><td>Geeft aan of de werkbladen van de werkmap als tabbladen worden weergegeven of niet</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>workbookId</td><td>geheel getal</td><td>De ID van de werkmap</td></tr></tbody></table>

## move\_content

De gebeurtenis `move_content` wordt geregistreerd wanneer er inhoud wordt verplaatst, bijvoorbeeld wanneer er een werkmap tussen projecten wordt verplaatst.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de eigenaar de inhoud heeft gewijzigd</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>LUID van de inhoud die door de eigenaar is gewijzigd</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>Naam van de inhoud waarvan de eigenaar de naam heeft gewijzigd</td></tr><tr><td>contentType</td><td>tekenreeks</td><td>Het type inhoud, zoals een databron, werkmap of weergave</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>newContainerLuid</td><td>tekenreeks</td><td>LUID van de nieuwe container</td></tr><tr><td>newContainerType</td><td>tekenreeks</td><td>Het nieuwe type container, zoals een project</td></tr><tr><td>oldContainerLuid</td><td>tekenreeks</td><td>LUID van de vorige container</td></tr><tr><td>oldContainerType</td><td>tekenreeks</td><td>Het vorige type container, zoals een project</td></tr></tbody></table>

## project\_lock\_unlock

De gebeurtenis `project_lock_unlock` wordt geregistreerd wanneer er projectmachtigingen worden vergrendeld of ontgrendeld.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>controllingProjectLuid</td><td>tekenreeks</td><td>LUID van het project dat de machtigingen voor het geneste project beheert</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>projectLuid</td><td>tekenreeks</td><td>LUID van het project</td></tr><tr><td>projectOperation</td><td>tekenreeks</td><td>Projectuitvoering: vergrendelen of ontgrendelen</td></tr></tbody></table>

## set\_permissions

De gebeurtenis `set_permissions` wordt geregistreerd wanneer er een machtigingsregel voor een inhoudsitem wordt gemaakt of bijgewerkt, meestal wanneer u wijzigingen opslaat in het dialoogvenster Machtigingen.Het verwijderen van een machtigingsregel wordt ook geregistreerd als deze gebeurtenis, met het `permissionType``unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td><p>Het type inhoud, zoals project of werkmap, waarvan de machtigingen zijn gewijzigd</p></td></tr><tr><td>capabilityId</td><td>geheel getal</td><td>De ID van de mogelijkheid.Een mogelijkheid verwijst naar de mogelijkheid om een bepaalde actie, zoals weergeven, filteren, downloaden of verwijderen, uit te voeren op specifieke inhoud.</td></tr><tr><td>capabilityValue</td><td>tekenreeks</td><td>Beschrijving van de mogelijkheid</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn ingesteld</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van het inhoudsitem</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn ingesteld</td></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger.Deze waarde kan null zijn als de ontvanger onlangs is verwijderd of als de LUID-opzoekservice niet beschikbaar is.Het kenmerk <code>granteeId</code> is altijd aanwezig.</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>granteeValue</td><td>tekenreeks</td><td>De ingestelde machtigingswaarde, zoals 'gebruiker toestaan' of 'groep toestaan'</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>permissionType</td><td>tekenreeks</td><td>Het machtigingstype.De waarde <code>explicit</code> betekent dat er een regel voor toestaan of weigeren is ingesteld.De waarde <code>unspecified</code> betekent dat een regel is verwijderd of ingesteld om te worden overgenomen.</td></tr></tbody></table>

## update\_permissions

De gebeurtenis `update_permissions` wordt geregistreerd wanneer er een expliciete machtigingsregel voor een inhoudsitem wordt bijgewerkt.

**Opmerking:** verouderd in oktober 2024.Gebruik in plaats daarvan de gebeurtenis [set\_permissions](#set-permissions).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td>Het type inhoud, zoals een project of werkmap, waarvan de machtigingen zijn gewijzigd</td></tr><tr><td>capabilityId</td><td>geheel getal</td><td>De ID van de mogelijkheid.Een mogelijkheid verwijst naar de mogelijkheid om een bepaalde actie, zoals weergeven, filteren, downloaden of verwijderen, uit te voeren op inhoud</td></tr><tr><td>capabilityValue</td><td>tekenreeks</td><td>Beschrijving van de mogelijkheid</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van de inhoud</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>granteeValue</td><td>tekenreeks</td><td>De bijgewerkte machtigingswaarde, zoals 'gebruiker toestaan' of 'groep toestaan'</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>permissionType</td><td>tekenreeks</td><td>Het type toestemming, expliciet of niet gespecificeerd</td></tr></tbody></table>

## update\_permissions\_template

De gebeurtenis `update_permissions_template` wordt geregistreerd wanneer er een machtigingssjabloon voor een project wordt bijgewerkt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>authorizableType</td><td>tekenreeks</td><td>Het type inhoud, zoals een project of werkmap, waarvan de machtigingen zijn gewijzigd</td></tr><tr><td>capabilityId</td><td>geheel getal</td><td>De ID van de mogelijkheid.Een mogelijkheid verwijst naar de mogelijkheid om een bepaalde actie, zoals weergeven, filteren, downloaden of verwijderen, uit te voeren op inhoud</td></tr><tr><td>capabilityValue</td><td>tekenreeks</td><td>Beschrijving van de mogelijkheid</td></tr><tr><td>contentId</td><td>geheel getal</td><td>De ID van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>contentLuid</td><td>tekenreeks</td><td>De LUID van de inhoud</td></tr><tr><td>contentName</td><td>tekenreeks</td><td>De naam van de inhoud waarvan de machtigingen zijn bijgewerkt</td></tr><tr><td>granteeId</td><td>geheel getal</td><td>De ID van de ontvanger</td></tr><tr><td>granteeLuid</td><td>tekenreeks</td><td>De LUID van de ontvanger.Deze waarde kan null zijn als de ontvanger onlangs is verwijderd of als de LUID-opzoekservice niet beschikbaar is.Het kenmerk <code>granteeId</code> is altijd aanwezig.</td></tr><tr><td>granteeType</td><td>tekenreeks</td><td>Het type ontvanger, gebruiker of groep</td></tr><tr><td>granteeValue</td><td>tekenreeks</td><td>De bijgewerkte machtigingswaarde, zoals 'gebruiker toestaan' of 'groep toestaan'</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>permissionType</td><td>tekenreeks</td><td>Het machtigingstype.De waarde <code>explicit</code> betekent dat er een regel voor toestaan of weigeren is ingesteld.De waarde <code>unspecified</code> betekent dat een regel is verwijderd of ingesteld om te worden overgenomen.</td></tr><tr><td>templateType</td><td>tekenreeks</td><td>Het type machtigingssjabloon dat wordt gebruikt om machtigingen te wijzigen, zoals werkmap of databron</td></tr></tbody></table>

## user\_create\_delete

De gebeurtenis `user_create_delete` wordt geregistreerd wanneer er een gebruiker wordt gemaakt of verwijderd.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Kenmerknaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td>forUserName</td><td>tekenreeks</td><td>De naam van de gebruiker wiens account is gemaakt, bijgewerkt of verwijderd</td></tr><tr><td>isError</td><td>booleaanse waarde</td><td>Geeft aan of het auditscenario succesvol is voltooid of is mislukt omdat er een fout is opgetreden</td></tr><tr><td>siteRole</td><td>tekenreeks</td><td>Siterol van de gebruiker.Bepaalt het maximale toegangsniveau van een gebruiker op de site</td></tr><tr><td>targetUserId</td><td>geheel getal</td><td>De ID van de gebruiker wiens account is gemaakt, bijgewerkt of verwijderd</td></tr><tr><td>targetUserLuid</td><td>tekenreeks</td><td>De LUID van de gebruiker wiens account is gemaakt, bijgewerkt of verwijderd</td></tr><tr><td>userOperation</td><td>tekenreeks</td><td>De actie die op een gebruiker wordt uitgevoerd, hetzij maken, verwijderen of siterol wijzigen</td></tr></tbody></table>