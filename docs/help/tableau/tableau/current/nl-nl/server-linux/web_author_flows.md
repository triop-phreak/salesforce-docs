---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad531607ff7655fd0295062bad3b329131c4f2676f678c22fd1d24d620251862
title: Flows op het web maken en hiermee werken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/web_author_flows.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/web_author_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e42db8fc28bfd5e233f7f7bcc86a15310f8f9fc7a9c17a9bcc101005f07b560f
description: Create and interact with flows on the web in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Flows op het web maken en hiermee werken

Vanaf versie 2020.4 kunt u flows maken en hiermee werken op Tableau Server om uw data op te schonen en voor te bereiden. Maak verbinding met uw data, bouw een nieuwe flow of bewerk een bestaande flow. Uw werk wordt dan automatisch elke paar seconden opgeslagen. Maak concepten van flows die alleen voor u beschikbaar zijn of publiceer uw flow om deze beschikbaar te maken voor anderen. Voer uw individuele flows rechtstreeks vanaf het web uit of voer uw flows automatisch uit volgens een planning met behulp van Tableau Prep Conductor als Databeheer is gelicentieerd. Zie [Tableau Prep op het web](https://help.tableau.com/current/server-linux/nl-nl/prep_web_auth.htm) voor meer informatie.

Zie [Tableau Prep - Flow-authoring](https://help.tableau.com/current/server-linux/nl-nl/server_process_prep_flow_authoring.htm) voor meer informatie over het configureren van het proces van Tableau Prep - Flow-authoring op Tableau Server.

Voer de taken uit die in dit artikel worden beschreven om webauthoring van flows en andere flow-functies op het web in te schakelen.

## Webauthoring van flows in- of uitschakelen voor een site

Deze optie is standaard ingeschakeld en bepaalt of gebruikers flows kunnen maken en bewerken op Tableau Server of Tableau Cloud

1. Meld u in een webbrowser aan bij de server als beheerder, ga naar de site en klik op Instellingen.
2. In de sectie **Webauthoring** wist of selecteert u Flows. Gebruikers mogen flows in hun browser bewerken. om de functionaliteit uit of in te schakelen.
    
    ![De instellingen voor webauteurschap en het vak 'Flows. Laat gebruikers flows bewerken in hun browser.' is aangevinkt en gehighlight.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_pwa_admin.png)
3. Als u wilt dat de wijziging onmiddellijk van kracht wordt, start u de server opnieuw op. Anders wordt de wijziging pas van kracht nadat het cachen van de serversessie is verlopen of de volgende keer dat gebruikers zich aanmelden nadat ze zich hebben afgemeld.

## Gekoppelde taken inschakelen

_Ondersteund in Tableau Cloud en Tableau Server 2021.3 en hoger._

Gebruik de optie Gekoppelde taken om maximaal 20 flows achtereenvolgens uit te voeren, de één na de ander. Gekoppelde taken kunnen alleen worden uitgevoerd volgens planningen met de optie Gekoppelde taken geselecteerd. Zie Gekoppelde taken plannen voor meer informatie over het instellen van gekoppelde taken.

Vanaf versie 2022.1 is Gekoppelde taken standaard ingeschakeld bij de Serverinstellingen en voor alle nieuwe flowplanningen die u maakt. In eerdere versies moesten beheerders deze optie eerst inschakelen.

Als u meerdere sites hebt, kunt u Gekoppelde taken uitschakelen voor individuele sites door de hieronder beschreven selectievakjes te wissen.

Als de instelling wordt uitgeschakeld nadat gekoppelde taken zijn gepland, worden alle taken in uitvoering voltooid en worden de geplande gekoppelde taken verborgen. Ze worden vervolgens niet meer weergegeven op het tabblad Geplande taken.

**Gekoppelde taken inschakelen** (versie 2021.4 en eerder)

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u Gekoppelde taken voor flows wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Gekoppelde taken** de optie Gebruikers toestaan gekoppelde taken te plannen om beheerders in staat te stellen planningen te configureren voor het uitvoeren van gekoppelde taken.
3. Selecteer Gebruikers toestaan om gekoppelde taken handmatig uit te voeren met behulp van Nu uitvoeren om gebruikers in staat te stellen gekoppelde flowtaken uit te voeren met behulp van Nu uitvoeren.
    
    ![De site-instelling met twee selectievakjes waarmee u gekoppelde taken kunt plannen of handmatig kunt uitvoeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_linked_tasks_settings.png)

## Flowparameters inschakelen

Stel gebruikers in staat om flows met parameters te plannen en uit te voeren. Met parameters kunnen gebruikers hun flows schalen door ze eenmalig te bouwen en vervolgens de parameterwaarden te wijzigen om rekening te houden met verschillende datascenario's.  

Parameters kunnen worden ingevoerd in een invoerstap voor bestandsnaam en pad, tabelnaam of, wanneer u aangepaste SQL-query's gebruikt, in een uitvoerstap voor bestandsnaam, pad en tabelnaam, en in elke stap voor filters of berekende waarden.

Vanaf Tableau Prep Builder- en Tableau Cloud-versie 2023.2 kunt u systeemparameters toevoegen aan uitvoernamen van flows om automatisch de startdatum en -tijd van de flowuitvoering op te nemen.

Instellingen voor flowparameters kunnen op serverniveau worden toegepast om alle sites op Tableau Server op te nemen. De instellingen kunnen op siteniveau worden uitgeschakeld, zodat ze alleen voor specifieke sites gelden.

Zie [Parameters maken en gebruiken in flows](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm) in de Help voor Tableau Prep voor meer informatie over het gebruik van parameters in flows.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u Flowparameters wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Flowparameters** de optie Gebruikers kunnen flows met parameters uitvoeren en plannen om de functionaliteit in te schakelen.
3. (versie 2023.2 en hoger) Selecteer Sta toe dat door het systeem gegenereerde parameters, zoals tijdstempels, op de uitvoernamen worden toegepast om gebruikers in staat te stellen om tijdens de looptijd een datum- of tijdstempel toe te voegen aan de uitvoernaam van de flow voor uitvoertypen van bestanden en gepubliceerde databronnen.
4. Selecteer Sta parameters toe die elke invoer kunnen accepteren om iedereen die de flow uitvoert in staat te stellen om tijdens de looptijd een parameterwaarde in de flow in te voeren.
    
    > [!IMPORTANT]
    > 
    > **Belangrijk**: door deze optie in te stellen, kan elke gebruiker van de flow een willekeurige waarde in een parameter invoeren, waardoor data kunnen worden vrijgegeven waartoe de gebruiker geen toegang zou moeten hebben.
    
    Als deze optie niet is geselecteerd, kunnen gebruikers alleen een selectie maken uit een vooraf gedefinieerde lijst met parameterwaarden. Flows die parameters bevatten die elke waarde accepteren, kunnen niet worden uitgevoerd of worden gepland voor uitvoering.
    
    ![Het dialoogvenster Flowparameters. Alle vakjes zijn aangevinkt: Gebruikers kunnen flows met parameters uitvoeren en plannen; Sta toe dat door het systeem gegenereerde parameters, zoals tijdstempels, op de uitvoernamen worden toegepast; Sta parameters toe die elke invoer kunnen accepteren ](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_parameters_settings.png)

## Tableau Prep Conductor inschakelen

Als Databeheer is gelicentieerd, schakel deze optie in om gebruikers flows te laten plannen en volgen in Tableau Server en Tableau Cloud. Zie [Tableau Prep Conductor](https://help.tableau.com/current/server/nl-nl/server_process_prep_conductor.htm) voor meer informatie over de aanvullende configuratievereisten voor Tableau Prep Conductor.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u Tableau Prep Conductor wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Tableau Prep Conductor** de optie Gebruikers mogen flows plannen en monitoren om de functionaliteit in te schakelen.
    
    ![Onder de instellingen van Tableau Prep Conductor is een vakje aangevinkt voor 'Gebruikers mogen flows plannen en monitoren'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_pwa_admin3.png)

## Nu uitvoeren inschakelen

Bepaal of gebruikers of alleen beheerders handmatig flows kunnen uitvoeren met behulp van de optie Nu uitvoeren. Databeheer is niet vereist voor het handmatig uitvoeren van flows.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u Nu uitvoeren voor flows wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Nu uitvoeren** de optie Gebruikers toestaan om jobs handmatig uit te voeren met behulp van Nu uitvoeren om de functionaliteit in te schakelen.
    
    ![Onder de instellingen voor Nu uitvoeren is het vakje 'Gebruikers toestaan om jobs handmatig uit te voeren met behulp van Nu uitvoeren' aangevinkt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_pwa_admin2.png)
    
    Wis het selectievakje als alleen serverbeheerders handmatig flows kunnen uitvoeren.

## Flow-abonnementen

Bepaal of gebruikers flowmeldingen over geplande taken kunnen ontvangen voor gelukte flowuitvoeringen. Databeheer is vereist om meldingen in te schakelen.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u low-abonnementen wilt inschakelen. Klik op die site op Instellingen.
2. Selecteer in de sectie **Flow-abonnementen** de optie Gebruikers kunnen e-mails met flowuitvoerdata verzenden en ontvangen om de functionaliteit in te schakelen. ![De site-instelling Flow-abonnementen toont het selectievakje voor het verzenden en ontvangen van e-mailmeldingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_subscribe_site.png)
    
    **Opmerking**: de optie om een .csv of .xlsx bestandstype aan de e-mail toe te voegen, is alleen beschikbaar voor on-premises omgevingen.

## Tableau Prep-uitbreidingen inschakelen

_Ondersteund in Tableau Server en Tableau Cloud vanaf versie 2021.2.0_

Stel deze optie in om te bepalen of gebruikers verbinding kunnen maken met Einstein Discovery om prognosemodellen uit te voeren op basis van data in hun flow.

U kunt modellen op basis van Einstein Discovery gebruiken om voorspellingen in bulk te scoren voor de data in uw flow wanneer u flows bewerkt op het web. Met voorspellingen kunt u beter onderbouwde beslissingen nemen en maatregelen treffen om uw bedrijfsresultaten te verbeteren.

U moet aanvullende instellingen configureren om voorspellingen in onze flow op te nemen. Zie [Einstein Discovery-voorspellingen toevoegen aan uw flow](https://help.tableau.com/current/prep/nl-nl/prep_predictions.htm) en [Einstein Discovery-integratie configureren](https://help.tableau.com/current/server/nl-nl/config_einstein_extensions.htm#einstein-discovery-tableau-prep-extensions) voor meer informatie.

1. Meld u in een webbrowser aan bij de server als beheerder en ga naar de site waarvoor u Tableau Prep-uitbreidingen wilt inschakelen. Klik op die site op Instellingen > Uitbreidingen.
2. Selecteer in de sectie **Tableau Prep-uitbreidingen** de optie Laat gebruikers verbinding maken met Einstein Discovery om de functionaliteit in te schakelen.
    
    ![Een tekstvak met een beschrijving van Tableau Prep-uitbreidingen. Het vakje 'Laat gebruikers verbinding maken met Einstein Discovery' is aangevinkt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_pwa_admin_einstein_discovery.png)

## Automatisch opslaan uit- of inschakelen

Deze functie is standaard ingeschakeld en slaat elke paar seconden het werk aan een flow van een gebruiker automatisch op.

Hoewel het niet wordt aanbevolen, kunnen beheerders automatisch opslaan op een site uitschakelen met behulp van de Tableau Server REST API-methode Site bijwerken en de instelling `flowAutoSaveEnabled`. Zie [Tableau Server REST API-sitemethoden: site bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_sites.htm#update_site) voor meer informatie. Zie [Automatisch opslaan uit- of inschakelen](#autosave) voor meer informatie over automatisch opslaan op het web.

Zie [Referentie site-instellingen](https://help.tableau.com/current/server/nl-nl/sites_add.htm) in de Help bij Tableau Server voor meer informatie over het configureren van site-instellingen.

## Andere artikelen in deze sectie