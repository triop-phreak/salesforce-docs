---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6070dca543c5a246798c67feff1fad11c0afe79cc152f108f78d0ab8608b1a0f
title: Een prestatieregistratie maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 520951642d3cf651cd9eb593cdea6d0c0eeff37c91313bb0dc10d44d145d8e51
description: Enable and create a performance recording for a view on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een prestatieregistratie maken

Met de functie Prestatieregistratie in Tableau worden prestatiegegevens over belangrijke gebeurtenissen vastgelegd terwijl u met een werkmap werkt. Vervolgens kunt u prestatiestatistieken bekijken in een werkmap die Tableau maakt om verschillende gebeurtenissen, waarvan bekend is dat ze de prestaties beïnvloeden, te analyseren en problemen op te lossen:

- Query-uitvoering
- Query samenstellen
- Geocodering
- Verbindingen met databronnen
- Lay-outberekeningen
- Extractgeneratie
- Data combineren
- Serverrendering (alleen Tableau Server)

Het kan zijn dat Tableau-ondersteuning u vraagt een prestatiewerkmap te maken, omdat zij samen met u prestatieproblemen willen diagnosticeren.

Zoekt u naar Tableau Server in Windows? Zie [Een prestatieregistratie maken](https://help.tableau.com/current/server/nl-nl/perf_record_create_server.htm "Opent een onderwerp in een nieuw browsertabblad").

## Prestatieregistratie voor een site inschakelen

Standaard is het registreren van prestaties niet ingeschakeld voor een site. Een serverbeheerder kan prestatieregistratie per site inschakelen.

1. Navigeer naar de site waarvoor u prestatieregistratie wilt inschakelen.
2. Selecteer Instellingen:
    
    ![De pagina Werkmapprestatiestatistieken.](/tableau/next/nl-nl/server-linux/nl-nl/Img/server-workbook-perf-metrics-settings.png)
3. Selecteer onder Werkmapprestatiestatistieken Werkmapprestatiestatistieken vastleggen.
4. Selecteer Opslaan.

## Een prestatieregistratie voor een weergave starten

1. Open de weergave waarvan u de prestaties wilt registreren.
    
    Wanneer u een weergave opent, voegt Tableau Server ":iid=<_n_\>" na de URL toe. Dit is een sessie-ID. Bijvoorbeeld:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. Typ `:record_performance=yes&` aan het einde van de weergave-URL, direct vóór de sessie-ID. Bijvoorbeeld:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. Selecteer de knop **Vernieuwen** op de werkbalk.
4. Laad de weergave.

## Een prestatieregistratie bekijken

Terwijl een prestatieregistratie plaatsvindt, wordt er een nieuw pictogram weergegeven op de menubalk:

![](/tableau/next/nl-nl/server-linux/nl-nl/Img/server_perf_recording.png)

Klik erop om een prestatieregistratie te bekijken:

1. Klik op het pictogram Prestatieregistratiedata bekijken om een prestatiewerkmap te openen. Dit is een actuele momentopname van prestatiedata. U kunt doorgaan met het maken van extra momentopnamen terwijl u met de weergave werkt; de prestatiedata zijn cumulatief.
2. Ga naar een andere pagina of verwijder `:record_performance=yes` uit de URL om de registratie te stoppen.

## Een prestatieregistratie gebruiken

Zie [Een prestatieregistratie interpreteren](https://help.tableau.com/v0.0/server-linux/nl-nl/perf_record_interpret_server.htm) voor informatie over het interpreteren van een prestatieregistratie.