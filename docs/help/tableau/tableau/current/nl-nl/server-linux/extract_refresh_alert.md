---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97ad4c8305181acb95043d729e8b148a8525d45574f6ac62c7b29b12ef4a8646
title: Extractvernieuwingsmeldingen afhandelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/extract_refresh_alert.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e397d5259c9df06ca6039e92d13f7ae3dbd5e4ad3349612fd9acf11c698700b6
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingsmeldingen afhandelen

Wanneer Tableau Server een geplande vernieuwing niet kan voltooien, verschijnt er een melding dat de vernieuwing is mislukt. Als een geplande vernieuwing vijf keer achter elkaar mislukt, schort Tableau Server de vernieuwing op. Wanneer een vernieuwing wordt opgeschort, probeert Tableau Server deze niet opnieuw uit te voeren totdat iemand een actie onderneemt om de oorzaak van de fout te verhelpen.

**Opmerking:** Het aantal opeenvolgende fouten voor een vernieuwing is standaard ingesteld op vijf, maar kan door een Tableau Server-beheerder worden gewijzigd met behulp van de optie `backgrounder.failure_threshold_for_run_prevention`. Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie.

![Het menu Meldingen met drie bijbehorende pictogrammen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/maintenance_alerts.png)

Het menu Meldingen wordt alleen weergegeven als een extractvernieuwing is mislukt en u een van de volgende rollen hebt:

- Een systeem- of sitebeheerder
- De auteur van de werkmap of databron die niet kon worden vernieuwd
- De auteur van een werkmap die verbinding maakt met een databron die niet kon worden vernieuwd

Wanneer u het menu Meldingen opent, ziet u meer informatie over de vernieuwingsfout(en):

![Details van een onderhoudsmelding over een verouderde databron.](/tableau/current/nl-nl/server-linux/nl-nl/Img/maintenance_alerts_details.png)

Wanneer een databron staat vermeld als Ingesloten, betekent dit dat de definitie van de databron (die zaken als de referenties van de databron of de naam van de database bevat) is ingesloten, of zich in de werkmap zelf bevindt en oorspronkelijk is gemaakt in Tableau Desktop.

Wanneer een databronnaam of werkmapnaam wordt vermeld als de databron (bijvoorbeeld, databron: verkoopdata), betekent dit dat de databron een Tableau Server-databron is. De databrondefinitie staat dan op Tableau Server.

In het deelvenster Data op Tableau Desktop kunt u bepalen of de databron op Tableau Server is opgeslagen, of lokaal. Als de databron zich op de server bevindt, wordt er een Tableau-pictogram weergegeven naast de naam van de databron in plaats van een databasepictogram:  

![Een menu met een gemarkeerde optie voor bevolkingsdata.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_source_ts_icon.png)

## Problemen met extractvernieuwingen oplossen

Om problemen met vernieuwingen op te lossen, kunt u een van de volgende acties ondernemen, afhankelijk van de oorzaak die in de melding wordt aangegeven:

- **Fouten met betrekking tot de validatie van toegangstokens of gebruikersreferenties**
    
    U kunt enkele problemen met extractvernieuwingen oplossen door op de knop Verbindingsdetails weergeven in de melding te klikken. Selecteer het selectievakje naast de problematische databron en klik op Acties > Verbinding bewerken, en voer vervolgens de ontbrekende informatie in. Klik op Opslaan als u klaar bent. Nadat u de verbindingsgegevens hebt bijgewerkt, start Tableau Server het vernieuwingsschema opnieuw.
    
    Als u de referenties of andere dataverbindingsgegevens oorspronkelijk hebt ingesloten toen u de werkmap of databron publiceerde vanuit Tableau Desktop, kunt u de werkmap of databron ook opnieuw publiceren. Als onderdeel van het publicatieproces kunt u ervoor kiezen om een nieuw vernieuwingsschema in te stellen. Als u geen nieuw schema kiest, start Tableau Server het bestaande schema opnieuw.
- **Fouten die aangeven dat de database onbereikbaar was**
    
    Controleer of de database online is en of u zich kunt aanmelden om toegang te krijgen tot de data. U kunt de link Probeer het opnieuw in de melding gebruiken om het vernieuwingsschema opnieuw te starten.
- **Fouten bij het gebruik van gebruikersfilters of imitatie**
    
    Zie de [Tableau Knowledgebase](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters?lang=nl-nl).

Als het probleem niet kan worden opgelost door de dataverbinding te bewerken, moet u het probleem oplossen in Tableau Desktop en de werkmap opnieuw publiceren.

**Tip:** Beheerders kunnen op elk gewenst moment dataverbindingen bewerken op de pagina Dataverbindingen, toegankelijk vanaf elke site door te klikken op het tabblad Inhoud en Dataverbindingen