---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a5330644c500ceeaf837125ef6e4ea3c64c3286af4a17f6a653513ff296b7a4
title: Referens för platshändelsetyper i aktivitetsloggen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c83468929caacb31c03ddf91b98a2548608e1c9afa53442f9282c8f659b77145
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Referens för platshändelsetyper i aktivitetsloggen

I det här ämnet beskriver vi aktivitetsloggens platshändelsetyper och attribut.

## Information om händelsetyp

I följande innehåll beskrivs platshändelsetyper och attribut i aktivitetsloggen.Använd den alfabetiskt sorterade listan över händelsetyper till höger eller **ctrl/cmd-f** för att gå direkt till nyckelord du har i åtanke.

**Obs!** Tidsstämplar för händelser registreras i ISO 8601 UTC.

## Gemensamma attribut

Följande tabell innehåller gemensamma attribut för alla aktivitetsloggens platshändelser.Mer information om händelsespecifika attribut finns i de enskilda händelsetabellerna i det här ämnet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>actorUserId</td><td>heltal</td><td>ID för den användare som utförde åtgärden som initierade händelsen</td></tr><tr><td>actorUserLuid</td><td>sträng</td><td>LUID för den användare som utförde åtgärden som initierade händelsen</td></tr><tr><td>eventOutcome</td><td>sträng</td><td>Representerar det slutliga resultatet av åtgärdenMöjliga värden:<ul><li><b>success:</b> Åtgärdsförsöket slutfördes.</li><li><b>unauthorized:</b> Den initierande användaren var inte behörig att utföra åtgärden.</li><li><b>client_error:</b> Åtgärden misslyckades på grund av en orsak som kan tillskrivas klienten/anroparen.Till exempel ogiltiga parametrar för API-begäran, tidsgräns för klientanslutningen eller begränsningar.</li><li><b>internal_error:</b> Åtgärden misslyckades på grund av ett oväntat internt fel.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>sträng</td><td>Ger ytterligare information om händelseresultatet</td></tr><tr><td>eventProcessedTime</td><td>sträng</td><td>Tidsstämpel då händelsen var tillgänglig i aktivitetsloggen.Det här attributet gäller för händelser som skrivits efter Hyperforce-migreringen i mars&nbsp;2026.Om du vill se tidsstämpeln för när händelsen inträffade använder du attributet <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>sträng</td><td>Tidsstämpel som anger när händelsen inträffade</td></tr><tr><td>initiatingUserId</td><td>heltal</td><td>ID för den initierande användaren.Detta värde är vanligtvis detsamma som <code>actorUserId</code> och är bara annorlunda vid delegerad autentisering, till exempel betrodda biljetter eller impersonering.Vid impersonering är det ID:t för den administrativa användare som initierade sessionen.Om sessionen inte har någon initierande användare, eller om det inte finns någon session, använder <code>initiatingUserId</code> värdet för <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>sträng</td><td>LUID för den initierande användaren.Vid impersonering är det LUID:t för den administrativa användare som initierade impersoneringen.För standardinloggning är värdet detsamma som <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>sträng</td><td>Namn på användarens licensroll när händelsen inträffade</td></tr><tr><td>serviceName</td><td>sträng</td><td>Namn på den tjänst som initierade händelsen, till exempel vizportal, vizqlserver eller sitesaml.</td></tr><tr><td>siteLuid</td><td>sträng</td><td>LUID för den Tableau-plats där händelsen ägde rum</td></tr><tr><td>siteRoleId</td><td>heltal</td><td>Användarens platsroll-ID.Värdet 0 = SiteAdministratorExplorer, 1 = SupportUser, 2 = ExplorerCanPublish, 3 = Explorer, 7 = Guest, 8 = Unlicensed, 9 = Viewer, 10 = Creator och 11 = SiteAdministratorCreator.</td></tr><tr><td>systemAdminLevel</td><td>heltal</td><td>Anger om användaren är systemadministratör.Värdet 10 = systemadministratör och 0 = inte systemadministratör.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

Händelsen `add_delete_user_to_group` loggas när en användare läggs till eller tas bort från en grupp.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>groupId</td><td>heltal</td><td>Gruppens ID</td></tr><tr><td>groupLuid</td><td>sträng</td><td>Gruppens LUID</td></tr><tr><td>groupOperation</td><td>sträng</td><td>Gruppdrift, lägg antingen till eller ta bort användare i en grupp</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>userId</td><td>heltal</td><td>Användarens ID</td></tr><tr><td>userLuid</td><td>sträng</td><td>Användarens LUID</td></tr></tbody></table>

## content\_owner\_change

Händelsen `content_owner_change` loggas när innehållsägaren ändras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars ägare ändrades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>LUID för innehållet vars ägare ändrades</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars ägare ändrades</td></tr><tr><td>contentType</td><td>sträng</td><td>Typen av innehåll, såsom datakälla, arbetsbok eller vy</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>newOwnerId</td><td>heltal</td><td>ID för den nya innehållsägaren</td></tr><tr><td>newOwnerLuid</td><td>sträng</td><td>LUID för den nya innehållsägaren</td></tr><tr><td>oldOwnerId</td><td>heltal</td><td>ID för den gamla innehållsägaren</td></tr><tr><td>oldOwnerLuid</td><td>sträng</td><td>LUID för den gamla innehållsägaren</td></tr></tbody></table>

## create\_delete\_group

Händelsen `create_delete_group` loggas när en grupp skapas eller tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>groupDomain</td><td>sträng</td><td>Gruppens domän, såsom lokal</td></tr><tr><td>groupId</td><td>heltal</td><td>Gruppens ID</td></tr><tr><td>groupLuid</td><td>sträng</td><td>Gruppens LUID</td></tr><tr><td>groupName</td><td>sträng</td><td>Namnet på gruppen vars behörigheter ändrades</td></tr><tr><td>groupOperation</td><td>sträng</td><td>Gruppdrift, antingen skapa eller ta bort</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr></tbody></table>

## create\_permissions

Händelsen `create_permissions` loggas när en ny explicit behörighetsregel skapas.

**Obs!** Inaktuell i oktober 2024.Använd [set\_permissions](#set-permissions) istället.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td>Typen av innehåll vars behörigheter ändrades, såsom projekt eller arbetsbok</td></tr><tr><td>capabilityId</td><td>heltal</td><td>Kapacitetens ID.En kapacitet är möjligheten att utföra en viss åtgärd på en viss del av innehållet såsom visa, filtrera, ladda ner eller ta bort</td></tr><tr><td>capabilityValue</td><td>sträng</td><td>Beskrivning av kapaciteten</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter uppdaterades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållsobjektets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter uppdaterades</td></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för auktoriserad</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>granteeValue</td><td>sträng</td><td>Det uppdaterade behörighetsvärdet, såsom 'user allow' eller 'group allow'</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr></tbody></table>

## delete\_all\_permissions

Händelsen `delete_all_permissions` loggas när alla explicita behörighetsregler för innehåll raderas, vanligtvis när innehåll raderas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td>Typen av innehåll vars behörigheter ändrades, såsom projekt eller arbetsbok</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter uppdaterades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter uppdaterades</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr></tbody></table>

## delete\_permissions

Händelsen `delete_permissions` loggas när en explicit behörighetsregel tas bort från ett innehållsobjekt via REST API.Mer information finns i [Behörighetsmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_permissions.htm) i hjälpen för Tableau REST API.

Andra sätt att ta bort behörigheter loggas som andra händelser:

- Om du tar bort en behörighet i dialogrutan Behörigheter loggas det som en `set_permissions`\-händelse med `unspecified` som `permissionType`, eftersom behörighetstagarens hela behörighetsuppsättning ersätts.
- Om innehåll tas bort loggas det som `delete_all_permissions`.
- Om en användare eller grupp tas bort loggas det som `delete_permissions_grantee`.

Om du vill ha koll på alla borttagna behörigheter övervakar du `set_permissions`, `delete_all_permissions` och `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td>Typen av innehåll vars behörigheter ändrades, såsom projekt eller arbetsbok</td></tr><tr><td>capabilityId</td><td>heltal</td><td>Kapacitetens ID.En kapacitet är möjligheten att utföra en viss åtgärd på en viss del av innehållet såsom visa, filtrera, ladda ner eller ta bort</td></tr><tr><td>capabilityValue</td><td>sträng</td><td>Beskrivning av kapaciteten</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter uppdaterades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter uppdaterades</td></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för behörighetstagaren.Det här värdet kan vara null om behörighetstagaren nyligen togs bort eller om LUID-sökningstjänsten inte är tillgänglig.Attributet <code>granteeId</code> finns alltid.</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>granteeValue</td><td>sträng</td><td>Det uppdaterade behörighetsvärdet, såsom 'user allow' eller 'group allow'</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr></tbody></table>

## delete\_permissions\_grantee

Händelsen `delete_permissions_grantee` loggas när alla uttryckliga behörighetsregler för en användare eller grupp tas bort, vanligtvis när användaren eller gruppen tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för behörighetstagaren.Det här värdet kan vara null om behörighetstagaren nyligen togs bort eller om LUID-sökningstjänsten inte är tillgänglig.Attributet <code>granteeId</code> finns alltid.</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr></tbody></table>

## display\_sheet\_tabs

Händelsen `display_sheet_tabs` loggas när värdet ”Flikvyer” uppdateras i en arbetsbok.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>displayTabs</td><td>booleskt</td><td>Anger om blad i arbetsboken visas som flikar eller inte</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>workbookId</td><td>heltal</td><td>Arbetsbokens ID</td></tr></tbody></table>

## move\_content

Händelsen `move_content` loggas när innehåll flyttas såsom när en arbetsbok flyttas mellan projekt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars ägare ändrades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>LUID för innehållet vars ägare ändrades</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars ägare ändrades</td></tr><tr><td>contentType</td><td>sträng</td><td>Typen av innehåll, såsom datakälla, arbetsbok eller vy</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>newContainerLuid</td><td>sträng</td><td>LUID för den nya behållaren</td></tr><tr><td>newContainerType</td><td>sträng</td><td>Den nya behållartypen, till exempel ett projekt</td></tr><tr><td>oldContainerLuid</td><td>sträng</td><td>LUID för den tidigare behållaren</td></tr><tr><td>oldContainerType</td><td>sträng</td><td>Den tidigare behållartypen, till exempel ett projekt</td></tr></tbody></table>

## project\_lock\_unlock

Händelsen `project_lock_unlock` loggas när projektbehörigheter blir låsta eller upplåsta.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>controllingProjectLuid</td><td>sträng</td><td>LUID för projektet som kontrollerar behörigheter för det kapslade projektet</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>projectLuid</td><td>sträng</td><td>LUID för projektet</td></tr><tr><td>projectOperation</td><td>sträng</td><td>Projektdrift, antingen lås eller lås upp</td></tr></tbody></table>

## set\_permissions

Händelsen `set_permissions` loggas när en behörighetsregel skapas eller uppdateras för ett innehållsobjekt, vanligtvis när du sparar ändringar i dialogrutan Behörigheter.Om en behörighetsregel tas bort loggas det också som den här händelsen, med `unspecified` som `permissionType`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td><p>Typen av innehåll som fick sina behörigheter ändrade, till exempel projekt eller arbetsbok</p></td></tr><tr><td>capabilityId</td><td>heltal</td><td>Kapacitetens ID.En funktion är möjligheten att utföra en viss åtgärd på en viss del av innehållet, till exempel visa, filtrera, ladda ner eller ta bort.</td></tr><tr><td>capabilityValue</td><td>sträng</td><td>Beskrivning av kapaciteten</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter konfigurerades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållsobjektets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter konfigurerades</td></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för behörighetstagaren.Det här värdet kan vara null om behörighetstagaren nyligen togs bort eller om LUID-sökningstjänsten inte är tillgänglig.Attributet <code>granteeId</code> finns alltid.</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>granteeValue</td><td>sträng</td><td>Det konfigurerade behörighetsvärdet, såsom 'user allow' eller 'group allow'</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>permissionType</td><td>sträng</td><td>Behörighetstypen.Om värdet är <code>explicit</code> innebär det att en Tillåt- eller Neka-regel har angetts.Om värdet är <code>unspecified</code> innebär det att en regel har tagits bort eller angetts som ärvd.</td></tr></tbody></table>

## update\_permissions

Händelsen `update_permissions` loggas när en explicit behörighetsregel uppdateras för ett innehållsobjekt.

**Obs!** Inaktuell i oktober 2024.Använd [set\_permissions](#set-permissions) istället.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td>Typen av innehåll vars behörigheter ändrades, såsom projekt eller arbetsbok</td></tr><tr><td>capabilityId</td><td>heltal</td><td>Kapacitetens ID.En kapacitet är möjligheten att utföra en viss åtgärd på en viss del av innehållet såsom visa, filtrera, ladda ner eller ta bort</td></tr><tr><td>capabilityValue</td><td>sträng</td><td>Beskrivning av kapaciteten</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter uppdaterades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter uppdaterades</td></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för auktoriserad</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>granteeValue</td><td>sträng</td><td>Det uppdaterade behörighetsvärdet, såsom 'user allow' eller 'group allow'</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>permissionType</td><td>sträng</td><td>Behörighetstypen, antingen explicit eller ospecificerad</td></tr></tbody></table>

## update\_permissions\_template

Händelsen `update_permissions_template` loggas när en behörighetsmall för ett projekt uppdateras.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>authorizableType</td><td>sträng</td><td>Typen av innehåll vars behörigheter ändrades, såsom projekt eller arbetsbok</td></tr><tr><td>capabilityId</td><td>heltal</td><td>Kapacitetens ID.En kapacitet är möjligheten att utföra en viss åtgärd på en viss del av innehållet såsom visa, filtrera, ladda ner eller ta bort</td></tr><tr><td>capabilityValue</td><td>sträng</td><td>Beskrivning av kapaciteten</td></tr><tr><td>contentId</td><td>heltal</td><td>ID för innehållet vars behörigheter uppdaterades</td></tr><tr><td>contentLuid</td><td>sträng</td><td>Innehållets LUID</td></tr><tr><td>contentName</td><td>sträng</td><td>Namnet på innehållet vars behörigheter uppdaterades</td></tr><tr><td>granteeId</td><td>heltal</td><td>ID för auktoriserad</td></tr><tr><td>granteeLuid</td><td>sträng</td><td>LUID för behörighetstagaren.Det här värdet kan vara null om behörighetstagaren nyligen togs bort eller om LUID-sökningstjänsten inte är tillgänglig.Attributet <code>granteeId</code> finns alltid.</td></tr><tr><td>granteeType</td><td>sträng</td><td>Typ av auktoriserad, antingen användare eller grupp</td></tr><tr><td>granteeValue</td><td>sträng</td><td>Det uppdaterade behörighetsvärdet, såsom 'user allow' eller 'group allow'</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>permissionType</td><td>sträng</td><td>Behörighetstypen.Om värdet är <code>explicit</code> innebär det att en Tillåt- eller Neka-regel har angetts.Om värdet är <code>unspecified</code> innebär det att en regel har tagits bort eller angetts som ärvd.</td></tr><tr><td>templateType</td><td>sträng</td><td>Typen av behörighetsmall som används för att ändra behörigheter, såsom arbetsbok eller datakälla</td></tr></tbody></table>

## user\_create\_delete

Händelsen `user_create_delete` loggas när en användare skapas eller tas bort.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Attributnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td>forUserName</td><td>sträng</td><td>Namnet på användaren vars konto antingen skapades, uppdaterades eller raderades</td></tr><tr><td>isError</td><td>booleskt</td><td>Indikerar om granskningsscenariot slutfördes eller misslyckades med ett fel</td></tr><tr><td>siteRole</td><td>sträng</td><td>Användarens platsroll.Fastställer den maximala åtkomstnivån som en användare kan ha på platsen</td></tr><tr><td>targetUserId</td><td>heltal</td><td>ID för användaren vars konto antingen skapades, uppdaterades eller raderades</td></tr><tr><td>targetUserLuid</td><td>sträng</td><td>LUID för användaren vars konto antingen skapades, uppdaterades eller raderades</td></tr><tr><td>userOperation</td><td>sträng</td><td>Åtgärden som utförs på en användare antingen skapa, ta bort eller byta platsroll</td></tr></tbody></table>