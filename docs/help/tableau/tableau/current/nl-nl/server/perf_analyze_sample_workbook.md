---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f8fc0e42fb65b605632876a155e05f4c37a3a17bfdca9e73402cea25776de0e
title: Data analyseren met de voorbeeldprestatiewerkmap
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/perf_analyze_sample_workbook.md
canonical_url: https://help.tableau.com/current/server/nl-nl/perf_analyze_sample_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd2af4765bacaade89c13249f11196162b57dda3af46379a21db27ad385961a6
description: Analyze server data using the sample performance workbook for Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data analyseren met de voorbeeldprestatiewerkmap

**Belangrijk:** voordat u dit onderwerp leest, moet u de stappen in [Data verzamelen met de Windows-prestatiemeter](https://help.tableau.com/current/server/nl-nl/perf_collect_perfmon.htm) en [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm) voltooien.

Om aan de slag te gaan met het analyseren van de data die u verzamelt met de Windows Prestatiemeter (PerfMon) en met de Tableau Server-opslagplaats, kunt u de voorbeeldwerkmap voor prestaties downloaden en gebruiken die Tableau biedt. De voorbeeldwerkmap bevat werkbladen voor de belangrijkste prestatie-indicatoren, waaronder CPU- en geheugengebruik per proces, schijfactiviteit, laadtijden van weergaven en meer. Nadat u de werkmap hebt gedownload, kunt u deze gebruiken als uitgangspunt voor uw data-analyse en kunt u deze naar wens uitbreiden.

## Voorbeeldwerkmap over prestaties downloaden

1. Klik in de werkmap die hieronder is ingesloten op de knop Downloaden in de rechterbenedenhoek van de werkmap.
2. Navigeer naar de map waar u de werkmap hebt gedownload en dubbelklik op de werkmap om deze te openen in Tableau Desktop.

## De verbindingen met de Tableau Server-opslagplaats bewerken

Nadat u de werkmap hebt geopend, moet u de dataverbindingen bewerken zodat deze verwijzen naar de PostgreSQL-opslagplaats voor uw installatie van Tableau Server.

De voorbeeldwerkmap bevat de volgende databronverbindingen:

- **Achtergrondtaken** - een verbinding met de Tableau Server-repository die verbinding maakt met de tabellen `_background_tasks` en `_sites` table.
- **Historische gebeurtenissen** - een verbinding met de Tableau Server-opslagplaats die een join maakt met de tabellen `historical_events`, `hist_users` en `historical_event_types`.
- **Brongebruik** - een verbinding met de data die u verzamelt van PerfMon.
- **Sessies en laadtijden** - een verbinding met de Tableau Server-opslagplaats die een join maakt met de tabellen `_users`, `_http_requests`, `_sessions` en `_sites`.

1. Klik vanuit een van de bladen in de werkmap met de rechtermuisknop op de databron **Achtergrondtaken** in het deelvenster **Data** en klik vervolgens op **Databron bewerken**. (Houd er rekening mee dat u mogelijk met de rechtermuisknop op een dashboard moet klikken en vervolgens klikken op Alle bladen zichtbaar maken.)
    
    ![In het dialoogvenster PostgreSQL-verbinding worden velden weergegeven waarin u het serveradres, de gebruikersnaam en het wachtwoord kunt invoeren.](/tableau/current/nl-nl/server/nl-nl/Img/perf_repo_connection_workbook.png)
2. Vervang het serveradres door de hostnaam of het IP-adres van uw server.
3. Voer het wachtwoord in dat u voor de `readonly`\-gebruiker hebt ingesteld.
4. Klik op **OK**.
5. Herhaal de bovenstaande stappen voor de databron **Sessies en laadtijden**.

## De verbinding met de PerfMon-data bewerken

1. Klik op het tabblad **Databron**.
2. Selecteer in de lijst met databronnen de optie **Brongebruik**.
    
    ![Selecteer Brongebruik in de vervolgkeuzelijst.](/tableau/current/nl-nl/server/nl-nl/Img/perf_ds_resource_usage.png)
3. Klik in het menu op **Data** > **Brongebruik** > **Verbinding bewerken**.
4. Ga naar de directory waar u de data van PerfMon hebt opgeslagen.
5. Selecteer het bestand en klik op **Openen**.

## Referenties naar PerfMon-velden vervangen

Omdat de data die u via PerfMon verzamelt, referenties naar bevatten naar specifieke hostnamen, moet u ook de referenties in de werkmap voor specifieke veldnamen vervangen. Wanneer u bijvoorbeeld op het werkblad **CPU** klikt, merkt u dat er naast de meeste velden een rood uitroepteken staat. Dit geeft aan dat het veld in de nieuwe databron ontbreekt.

![Verbroken referenties naar databronnen worden weergegeven met een rood uitroepteken ernaast.](/tableau/current/nl-nl/server/nl-nl/Img/perf_broken_ds_reference.png)

Volg deze stappen om de velden in uw data toe te wijzen aan de velden in de werkmap:

1. Ga naar het werkblad **CPU** of naar een van de werkbladen die gebruikmaken van de databron Brongebruik.
2. Klik met de rechtermuisknop op een veld in de lijst **Maatregelen** met een rood uitroepteken ernaast.
3. Klik op **Referenties vervangen**.
4. Selecteer het overeenkomstige veld in het dialoogvenster.
    
    U kunt bijvoorbeeld referenties vervangen naar **\\\\YOUR-SERVER\\LogicalDisk(C:)\\Current Disk Queue Length**.

## Berekeningen bijwerken

De voorbeeldwerkmap bevat berekeningen die het processorgebruik voor meerdere processen aggregeren. Als u data voor alle processen op uw server wilt bekijken, moet u de berekeningen bewerken om extra instanties van serverprocessen op te nemen.

Zo bevat bijvoorbeeld de berekening VizQL-server CPU % een verwijzing naar één proces:

\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\]

Als uw server echter meer dan één VizQL Server-proces uitvoert, moet u het extra proces in de berekening aggregeren. U kunt bijvoorbeeld het volgende invoeren:

_\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\] + \[\\\\YOUR-SERVER\\Process(vizqlserver#1)\\% Processor Time\]_

## Het datumfilter uit het extract verwijderen

Om de hoeveelheid gebundelde data in de voorbeeldwerkmap voor prestaties te beperken (en de downloadgrootte te verkleinen), bevat de werkmap een datumfilter op het meegeleverde extract. De visualisaties in de werkmap worden leeg weergegeven totdat het datumfilter wordt verwijderd.

1. Klik op het tabblad Databron.
2. Klik rechtsboven op Bewerken.
    
    ![Klik op Bewerken naast de keuzerondjes voor Verbinding.](/tableau/current/nl-nl/server/nl-nl/Img/perf_edit_extract.png)
3. Selecteer het databronfilter.
4. Klik op Verwijderen.
    
    ![Klik op de knop Verwijderen.](/tableau/current/nl-nl/server/nl-nl/Img/perf_remove_date_filter.png)

## Publiceren naar Tableau Server

Wanneer u klaar bent met het bijwerken van uw prestatiewerkmap, kunt u deze publiceren naar Tableau Server, zodat de weergaven in de werkmap toegankelijk zijn via de Tableau Server-interface.