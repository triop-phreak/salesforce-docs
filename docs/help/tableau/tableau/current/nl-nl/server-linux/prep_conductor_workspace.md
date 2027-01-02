---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1af3c1772ac2096ea8d73a3c1903ceb73cd0a2398666334df77029f6cb1dee5b
title: Over de flowwerkruimte
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8764ba2f51a7e2345a94e96c00681c481e693c287d736c5c9d864bd618b5fe16
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over de flowwerkruimte

Nadat u uw flow hebt gepubliceerd, kunt u taken of gekoppelde taken (versie 2021.3 en hoger) plannen in Tableau Server om de flows automatisch en regelmatig uit te voeren, zodat uw uitvoerdata actueel blijven. U kunt uw flows ook op elk gewenst moment handmatig uitvoeren (geen Databeheer vereist).

Tableau Prep Conductor maakt gebruik van veel van dezelfde functies voor het beheren van flows die u mogelijk ziet bij het beheren van werkmappen of databronnen vanuit Tableau Desktop in Tableau Server. Net als extractvernieuwingen worden geplande flowtaken en flowuitvoeringen op aanvraag bijvoorbeeld in de wachtrij geplaatst als achtergrondtaken. Maar als het aankomt op het werken met flows, zijn er een paar verschillen.

## De pagina Flowoverzicht

De pagina Overzicht van een flow is de belangrijkste landingspagina. Hier kunt u data over uw flow bekijken en de flow plannen, monitoren en onderhouden. Als Databeheer niet bij u is geïnstalleerd, hebt u andere mogelijkheden.

Open de pagina Overzicht van een flow door op een flow in de lijst te klikken. U kunt hiernaartoe navigeren via Inhoud > Verkennen > Alle flows of door het project te openen dat de flows bevat.

![Overzichtpagina van de Tableau Prep-flow.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_parameters_flow_overview.png)

1. In de koptekst worden de naam van de flow, de eigenaar van de flow en de datum waarop de flow voor het laatst is gewijzigd, weergegeven. Vanaf versie 2020.4 kunt u bestaande stromen bewerken door op Bewerken te klikken.
    
    U kunt een flow toevoegen aan uw favorieten of via het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_rmoremenu.png) de flow bewerken, uitvoeren en downloaden, machtigingen instellen, de eigenaar van de flow wijzigen, eerdere versies van de flow herstellen en meer.
2. Bekijk en bewerk de flowbeschrijving en stel tags in om anderen te helpen de flows te vinden die ze zoeken.
3. Bekijk de uitvoerstappen voor een flow, samen met eventuele parameters die op de flow zijn toegepast (versie 2021.4 en later), de status van de laatste update, eventuele planningen waaraan de uitvoer is toegewezen en eventuele fouten uit de laatste flowuitvoering. U kunt ook op de knop Uitvoeren ![De knop Flow uitvoeren wordt weergegeven als een naar rechts wijzende pijl in een cirkel.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_run_button.png)klikken om alle uitvoerstappen of afzonderlijke uitvoerstappen op aanvraag uit te voeren.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Parameters</span></td><td><p>Als de flow gebruikersparameters bevat, wordt de parameterwaarde weergegeven die het laatst in de flow is uitgevoerd. In de kolom <span class="uicontrol">Uitvoer</span> ziet u alle gegenereerde uitvoerwaarden. Wanneer de flow wordt uitgevoerd, wordt u gevraagd de parameterwaarden in te voeren.</p><p>Systeemparameters (versie 2023.2 en later) worden automatisch gegenereerd tijdens het uitvoeren van de flow en het type systeemparameter wordt weergegeven in de kolom <span class="uicontrol">Parameters</span>. Als u de laatste systeemparameterwaarde wilt zien die op de flow is toegepast, bewerkt u de flow.</p><p>Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm" target="_blank">Parameters maken en gebruiken in flows</a> in de Help voor Tableau Prep voor meer informatie over het gebruik van parameters in flows.</p></td></tr><tr><td><span class="uicontrol">Status</span></td><td>Nadat een flow is uitgevoerd, worden uitvoerdatabronnen koppelingen waarop u kunt klikken om de pagina <span class="uicontrol">Databron</span> te openen. Daar kunt u meer informatie over de databron bekijken of de invoerverbinding van de flow bewerken.</td></tr><tr><td><span class="uicontrol">Planning</span></td><td><p>Bekijk in het veld <span class="uicontrol">Planning</span> de geplande taken waaraan de uitvoerstap is toegewezen. Een flowuitvoer kan aan één of meer taken worden toegewezen.</p><p>Als er nog geen planning is toegewezen, klikt u op <span class="uicontrol">Nieuwe taak maken</span> om de uitvoerstap aan een planning toe te voegen. Als u de flow direct wilt uitvoeren om een ​​specifieke uitvoerstap bij te werken, klikt u op de knop <span class="uicontrol">Uitvoeren</span><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/prep_server_run_button.png" alt="De knop Flow uitvoeren wordt weergegeven als een naar rechts wijzende pijl in een cirkel."> aan de linkerkant van de rij.</p></td></tr><tr><td><span class="uicontrol">Fouten</span></td><td><p>Als er fouten in de flow zitten, mislukt de uitvoer van de flow. Verbindingsfouten kunnen rechtstreeks worden opgelost door naar het tabblad <span class="uicontrol">Verbindingen</span> voor de flow te gaan en de invoerverbindingen te bewerken.</p><p>Als u andere flowfouten wilt oplossen, bewerkt u de flow, publiceert u deze opnieuw en probeert u de flow nogmaals uit te voeren. Als u een eerdere versie van Tableau Prep Builder gebruikt, kunt u via het menu <span class="uicontrol">Meer acties</span><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/prep_server_rmoremenu.png" alt="De menuoptie Meer opties wordt weergegeven door 3 stippen."> ook de flow downloaden en openen in Tableau Prep Builder. Vervolgens kunt u de flow opnieuw publiceren en proberen de flow opnieuw uit te voeren.</p></td></tr></tbody></table>
4. Bekijk een afbeelding van de flow.

### De pagina Overzicht zonder Databeheer

Als Databeheer niet is geïnstalleerd op uw server, kunt u nog steeds flows publiceren naar Tableau Server, maar u ziet minder opties om uw flow te beheren.

![Tableau Prep-verbindingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_webauth_no_dm_addon.png)

## De pagina Verbindingen van een flow

Bekijk zowel de invoer- als uitvoerlocaties voor een flow, verbindingstypen, verificatie-instellingen, invoer- en uitvoerstappen en eventuele verbindingsfouten. U kunt verificatie-instellingen instellen wanneer u een flow publiceert. Zie [Een flow publiceren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) voor meer informatie.

Voor database-invoertypen klikt u op het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_rmoremenu.png) voor een invoerverbinding om de verbinding te bewerken en de servernaam, poort, gebruikersnaam en het wachtwoord te wijzigen.

![Een tabel met verbindingstypen en hun bronnen in Tableau Prep.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_serverconnections.png)

## De pagina Geplande taken van een flow (Databeheer vereist)

Bekijk alle planningen waaraan de flow is toegewezen, de uitvoeren die zijn opgenomen in deze planningen en alle parameters die zijn toegepast op de flow (versie 2021.4 en later). Als beheerder kunt u op de koppeling van de planning klikken om de pagina Planningen te openen. Hier ziet u een lijst met flows die aan die planning zijn toegewezen. Zie Flowtaken plannen in de Help voor [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_schedule_flow_task.htm) of [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_conductor_schedule_flow_task.htm) voor meer informatie over het toewijzen van flows aan een planning.

Als u de uitvoer van een planning of de taken die aan een gekoppelde taak zijn toegewezen (versie 2021.3 en later) wilt bekijken, klikt u op de koppelingen in de kolom Planningstype.

Op deze pagina kunt u ook nieuwe taken toevoegen of bestaande taken beheren. Als u een actie wilt uitvoeren op een bestaande taak, schakelt u het selectievakje op een taakkaart in en klikt u op het vervolgkeuzemenu Acties om de taak uit te voeren, te bewerken of te verwijderen.

Als de flow na een geconfigureerd aantal opeenvolgende pogingen niet wordt uitgevoerd, wordt de flow automatisch onderbroken.

U kunt deze status zien op het tabblad Overzicht en op dit tabblad. Via dit menu kunt u opgeschorte taken hervatten.

Zie [Stap 5: Optionele serverconfiguraties](https://help.tableau.com/current/server/nl-nl/prep_conductor_config_server_optional.htm) voor informatie over het instellen van de drempelwaarde voor taken met een opgeschorte flow. Zie [Fouten bekijken en oplossen](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_monitor_flow.htm#View_Errors) voor meer informatie over taken met een opgeschorte flow.

**Opmerking**: De pagina Geplande taken voor flows is opnieuw ontworpen in versie 2021.3. Uw weergave kan er anders uitzien, afhankelijk van uw serverversie.

![De pagina Flow met het tabblad Geplande taken geselecteerd](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_parameters_scheduled_tasks.png)

## De pagina Planningen

Op de pagina Planningen kunt u de flows bekijken die aan een planning zijn toegewezen, evenals de details over de flowuitvoeringen. Als de planning gekoppelde taken bevat (versie 2021.3 en later), wordt het aantal flows weergegeven dat in de gekoppelde taken is opgenomen.

U kunt de planning op aanvraag uitvoeren en alle daaraan toegewezen flows uitvoeren. U kunt ook een of meerdere flows selecteren en vervolgens het menu Acties gebruiken om het flowschema of de prioriteit te wijzigen, geselecteerde flows uit de planning te verwijderen of opgeschorte flows te hervatten.

Zie [Stap 3: Planningen voor flowtaken maken](https://help.tableau.com/current/server/nl-nl/prep_conductor_create_schedule_definitions.htm) voor meer informatie over het opzetten van een planning.

![Een tabel met flowgegevens, waaronder prioriteit, status, laatste uitvoering, volgende geplande uitvoering en fouten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_schedules_page.png)

## Uitvoeringsgeschiedenis van een flow (Databeheer vereist)

Bekijk, doorzoek en sorteer een lijst met historische flowuitvoeringen. Deze pagina bevat ook details over de flowuitvoeringen, zoals het uitvoeringstype, parameterwaarden die zijn toegepast op flows die zijn opgenomen in elke flowuitvoering (versie 2021.4 en later), duur en het aantal gegenereerde rijen.

Als de uitvoer van de flow een fout bevat, beweegt u de muisaanwijzer over de fout om de berichten weer te geven. Indien van toepassing, klikt u op de koppeling Ga naar Verbindingen in het foutbericht om naar de pagina Verbindingen te gaan om de verbindingsproblemen op te lossen. U kunt de flow ook rechtstreeks bewerken om fouten te herstellen of op Flow downloaden klikken om de flowfouten in Tableau Prep Builder te downloaden en te herstellen. Vervolgens publiceert u de flow opnieuw om deze te blijven beheren met Tableau Prep Conductor.

**Opmerking**: De uitvoeringsgeschiedenis voor een flow blijft behouden, tenzij de flow wordt verwijderd.

![Het tabblad Uitvoeringsgeschiedenis is geselecteerd en in de kolom Fouten wordt een bericht over de fouten weergegeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_parameters_run_history.png)

## Revisiegeschiedenis van een flow

Als u een flow wilt terugzetten naar een eerdere versie, selecteert u in het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_rmoremenu.png) voor de flow de optie Revisiegeschiedenis. Selecteer in het dialoogvenster Revisiegeschiedenis de versie waarnaar u de flow wilt terugzetten.

![Een tabel met de revisiegeschiedenis en de optie om een revisie te herstellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_server_revisionhistory.png)

## Wie kan dit doen?

Serverbeheerders kunnen Databeheer\-licentiesleutels activeren.

Serverbeheerders kunnen Tableau Prep Conductor inschakelen.

Creators kunnen handmatig flows maken, bewerken en uitvoeren. Als Databeheer is geïnstalleerd, kunnen creators flows volgens een planning uitvoeren.