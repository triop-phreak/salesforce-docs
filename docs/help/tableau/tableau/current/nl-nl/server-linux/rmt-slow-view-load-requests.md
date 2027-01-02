---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d0f43b565495897b03a374b479b08d759cb4ac560fe13b5591fce4160df86e6
title: Langzame laadverzoeken voor weergaven onderzoeken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-slow-view-load-requests.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-slow-view-load-requests.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef52a240de26b5165efa1ccc6c4d00a0206d841107503682b203269e02b298d7
description: Investigate slow view load requests using the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Langzame laadverzoeken voor weergaven onderzoeken

De grafiek **Langzame laadverzoeken voor weergaven** op de pagina Prestaties biedt een handige statistiek voor inzicht in de prestaties van weergaven en de resulterende impact op gebruikersinteracties op Tableau Server.

De grafiek Langzame laadverzoeken voor weergaven geeft aan wanneer weergaven langzamer dan normaal worden weergegeven in Tableau Server. Deze grafiek gebruikt een **basiswaarde** die voor elke weergave wordt vastgesteld. Deze wordt vervolgens gebruikt om de tijd te vergelijken die nodig is om die weergave te tonen, om zo te bepalen of de weergave langer duurt dan verwacht.

**In versie 2021.4** wordt de basiswaarde vastgesteld door de mediaanwaarde te berekenen van de eerste 10 keer dat een specifieke werkmap succesvol wordt weergegeven.

**In versie 2021.4.1** en later wordt de basiswaarde vastgesteld door het 95e percentiel te berekenen van 50 keer dat een specifieke werkmap succesvol wordt weergegeven.

Zodra de basiswaarde is vastgesteld, wordt elke keer dat dezelfde werkmap in de toekomst wordt getoond, de laadtijd van de werkmap vergeleken met de betreffende basiswaarde. Deze worden als volgt ingedeeld en zijn ervan afhankelijk of de tijd die nodig is om de weergave te tonen, binnen het verwachte bereik valt of er in meer of mindere mate buiten valt:

- **Normaal:** <=2x basiswaarde
- **Lang:** >=2x basiswaarde
- **Zeer lang:** >=4x basiswaarde
- **Mislukt:** kan niet worden geladen of er is een fout opgetreden

**Opmerking**: deze basiswaarde en de vergelijkingen zijn alleen van toepassing op de eerste maal tonen van de weergave. De waarde geldt wel voor vervolgacties, zoals filterselecties. Wanneer u een nieuwe versie van de werkmap publiceert, wordt bovendien een herberekening van de basiswaarde geactiveerd.

In de grafiek wordt het percentage belastingen voor weergaven weergegeven dat buiten het normale bereik voor het geselecteerde tijdsbestek valt. Als u gele (Lang) of rode (Zeer Lang) pieken in deze grafiek ziet, is dat dus een eerste indicatie dat er waarschijnlijk een probleem is.

**Tip:** het selecteren van de periode ’Afgelopen 48 uur’ kan een goed startpunt zijn, omdat het u wat context geeft over de activiteiten in het verleden versus de huidige activiteiten.

![Een staafdiagram dat langzame laadverzoeken aangeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-slow-view-loads-chart.png)

De grafieken **Aantal gelijktijdige gebruikers** en het **Totaal aantal laadverzoeken voor weergave** op dezelfde pagina kunnen worden gebruikt om de omvang van de impact te zien die ontstaat door het langzaam laden van weergaven in dezelfde periode. U kunt de grafiek **Tableau-processen** ook gebruiken om eventuele correlaties te identificeren tussen trage laadprestaties bij het weergeven en het gebruik van bronnen. U ziet bijvoorbeeld mogelijk een hoog gebruik van VizQL Server-bronnen op specifieke knooppunten op hetzelfde moment dat u pieken ziet in de grafiek **Langzame laadverzoeken voor weergaven**.

Als u een piek ziet in de grafiek met langzame laadverzoeken, kunt u dieper ingaan op de oorzaak van het probleem. Dit kan liggen aan één enkele weergave of aan een veel breder probleem. Om dit te doen, selecteert u binnen de grafiek **Langzame laadverzoeken voor weergaven** een bereik om een groot deel van de langzame weergaven op te nemen. Hiermee gaat u naar de activiteitenpagina **Belastingen weergeven**, waarop u de laadaanvragen voor dezelfde periode kunt bekijken.

Filter op **Ernstcategorie van laadtijd** en selecteer de juiste categorie voor het laden van de weergaven die u wilt onderzoeken.

![Een vervolgkeuzemenu met filteropties: Duur, Laadtijd, Ernstcategorie, Site, Gebruiker en Weergave.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-slow-view-loads-activity.png)

De lijst moet aangeven welke weergaven de grafiekresultaten kunnen hebben veroorzaakt en kan op de volgende manieren worden geïnterpreteerd:

**Meerdere weergaven:** als de lijst meerdere weergaven toont, is er waarschijnlijk sprake van een breder probleem met Tableau Server. Ga terug naar de pagina Prestaties en bekijk de grafiek **Prestaties** en **Tableau Server-processen** om het brongebruik te onderzoeken. Op het tabblad **Status** op de pagina Prestaties wordt de status van de processen weergegeven, ongeacht of deze actief, bezet of uitgeschakeld zijn. Zoek in deze lijst naar de processen VizQL Server, Data Server en Data Engine.

**Dezelfde weergave:** als de lijst voornamelijk uit één enkele weergave bestaat, kan dit betekenen dat er een probleem is met die weergave of werkmap. Mogelijk is verder onderzoek nodig om te achterhalen wat het probleem veroorzaakt. Klik op **Naam weergeven** in de lijst voor meer informatie over laadtijden, gerelateerde dataquery's en VizQL-sessies.

![Een lijndiagram met de laadtijden van 17 november tot 1 december.](/tableau/current/nl-nl/server-linux/nl-nl/Img/rmt-slow-view-loads-view-load-time-chart.png)

> [!IMPORTANT]
> 
> **Belangrijk!** In de grafiek **Laadtijden**, als de gemiddelde laadtijd consistent is, zelfs wanneer het datumbereik wordt aangepast zodat dit net voor en na het begin van de piek valt, betekent dit dat de berekening van de basiswaarde waarschijnlijk is gemaakt toen de laadtijden van weergaven veelvoudig in de cache werden opgeslagen. Hierdoor werden daaropvolgende laadtijden als 'langzaam' beschouwd. Dit scenario duidt niet op een probleem met Tableau Server of de weergave. Als dit het geval is, kunt u een herberekening van de basiswaarde activeren door een nieuwe versie van de werkmap te publiceren.

Hier volgen enkele hulpmiddelen die u kunnen helpen bij het oplossen van prestatieproblemen voor een specifieke weergave:

- [Werkmapprestaties optimaliseren](https://help.tableau.com/current/pro/desktop/nl-nl/performance_tips.htm)
- [Werkmapprestaties vastleggen en analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/perf_record_create_desktop.htm)

## Wie kan dit doen?

Elke gebruiker van de Resource Monitoring Tool kan de grafieken bekijken.