---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ea4b0dfd9284d62195bda96d75f16278bb60d409d8eb8de521756159d7048d6
title: Werken met inhoudsrevisies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c24d084a2e98551811950948f83d8794d2fd5e9a25bd66f7667e1cebbc9d927
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werken met inhoudsrevisies

Wanneer u een werkmap of databron publiceert, wordt er een versie opgeslagen in de revisiegeschiedenis voor Tableau Server en Tableau Cloud. U kunt op elk gewenst moment terugkeren naar een eerdere versie.

## Vereiste machtigingen voor revisiegeschiedenis

Om toegang te krijgen tot de revisiegeschiedenis, moet u de siterol Creator of Explorer (kan publiceren) hebben, plus de volgende machtigingen, afhankelijk van het inhoudstype: 

- Project: Weergave en Opslaan
- Werkmappen in het project: Weergave, Opslaan en Werkmap downloaden/opslaan als
- Databronnen in het project: Weergave, Opslaan en Databron downloaden

Voor virtuele verbindingen in het project moet u de siterol Creator hebben en de machtigingen Weergave en Overschrijven. Zie Een virtuele verbinding gebruiken in de Help bij [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_vconn_use.htm) of [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_vconn_use.htm) voor details. (Voor virtuele verbindingen is databeheer vereist. Zie [Over databeheer](https://help.tableau.com/current/online/nl-nl/dm_overview.htm) voor meer informatie.)

## Uw Inhoud publiceren

Klik in Tableau Desktop op Server > Werkmap publiceren of Server > Databron publiceren. Breng wijzigingen aan in de werkmap of databron en publiceer deze vervolgens opnieuw in hetzelfde project, met dezelfde naam. (U moet bevestigen dat u de bestaande inhoud wilt overschrijven.)

U kunt werkmaprevisies ook opslaan door een werkmap te bewerken en op te slaan in de webinterface van Tableau Server en Tableau Cloud.

![Pad naar Tableau Server om werkmap te publiceren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_publish.png)

## Revisiegeschiedenis weergeven

- Klik op het menu acties (**. . .**) voor een werkmap of databron en klik vervolgens op Revisiegeschiedenis.
    
    De volgende afbeelding toont de revisiegeschiedenis van een werkmap.
    
    ![Een tabel met de revisiegeschiedenis, inclusief het revisienummer, de uitgever en de publicatiedatum.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_action.png)

## Revisies beheren

### Een voorbeeld van een werkmaprevisie bekijken

- In het actiemenu van een revisie (**. . .**), selecteer Voorbeeld.
    
    ![Contextmenu voor een revisie met optie om een voorbeeld te bekijken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_preview.png)
    
    Als er een voorbeeld beschikbaar is, wordt dit in een nieuw tabblad in de browser geopend. Voor werkmappen die u niet op de server kunt bekijken, zoals werkmappen met OAuth-dataverbindingen, kunt u de revisie downloaden en openen in Tableau Desktop.

### Een werkmap- of een databronrevisie downloaden

1. In het actiemenu van een revisie (**. . .**), selecteer Downloaden.
    
    ![Contextmenu voor een revisie met optie om te downloaden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_download.png)
2. Open het gedownloade bestand in Tableau Desktop.

### Notities toevoegen aan een werkmap- of een databronrevisie

Help anderen de wijzigingen in een werkmap of databron te begrijpen door notities aan een revisie toe te voegen. Elke gebruiker die toegang heeft tot de revisiegeschiedenis kan notities toevoegen aan een revisie. U hoeft niet de eigenaar van de werkmap of databron te zijn om notities toe te voegen.

1. In het actiemenu van een revisie (**. . .**) selecteert u Opmerkingen bijwerken.
    
    ![Contextmenu voor een revisie met optie om notities bij te werken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_notes.png)
2. Voer uw notities over die revisie in.
3. Selecteer Bijwerken.

### Een werkmaprevisie herstellen

- Selecteer een revisie in de revisiegeschiedenis en klik vervolgens op Herstellen.
    
    ![Optie om een eerdere werkmaprevisie te herstellen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revihistory_restore.png)
    
    De herstelde versie wordt de huidige versie.
    
    **Opmerking**: Als een revisie niet rechtstreeks op de server kan worden hersteld, downloadt u de revisie, opent u deze in Tableau Desktop en publiceert u deze opnieuw.

### Werkmappen herstellen waarvoor databasereferenties nodig zijn

Als een werkmap gebruikmaakt van een live dataverbinding waarbij u om een gebruikersnaam en wachtwoord wordt gevraagd, kunt u de referenties voor de verbinding insluiten. Als de werkmap een databron met meerdere verbindingen gebruikt, moet u mogelijk voor elke verbinding referenties opgeven.

Als een werkmap data-extracten met geplande vernieuwingen en ingesloten referenties gebruikt, moet u de dataverbinding bewerken om de referenties op te geven.

### Een databronrevisie herstellen

Om verschillende redenen (bijvoorbeeld omdat extracten vaak een vernieuwingsschema hebben) bevat een eerdere revisie van een databron het extract niet zoals het op dat moment werd gepubliceerd. Om het extract te herstellen, kunt u de vorige revisie van de databron downloaden (in .tdsx-indeling), deze openen in Tableau Desktop en het extract opnieuw publiceren.

Zie [Datawijzigingen en -verwijderingen](#data-changes) onder [Mogelijke problemen met de revisiegeschiedenis](#more-notes) voor meer informatie.

1. Meld u aan bij de webbewerkingsomgeving van Tableau Server of Tableau Cloud, navigeer naar de databron en open de revisiegeschiedenis.
2. In het actiemenu van een revisie (**. . .**) klikt u op Downloaden.
    
    ![Schermafbeelding van het menu Downloaden](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_download.png)
3. Open het gedownloade bestand in Tableau Desktop en publiceer het opnieuw met dezelfde naam op dezelfde locatie op uw Tableau Server- of Tableau Cloud-site (bevestig hierbij dat u de bestaande versie wilt overschrijven).
    
    De geüploade versie wordt de meest recente versie.

### Een werkmap- of databronrevisie uit de geschiedenis verwijderen

1. In het actiemenu van een revisie (**. . .**) klikt u op Verwijderen.
    
    De revisiegeschiedenislijst wordt bijgewerkt om aan te geven dat een revisie is verwijderd.
    
    ![Een revisiegeschiedenistabel voor een werkmap met de naam 'Prognose'.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/revhistory_deleted.png)

## Mogelijke problemen met de revisiegeschiedenis

### Overschrijven van inhoud met dezelfde naam

Als een andere auteur een werkmap of databron met dezelfde naam publiceert, wordt de meest recente auteur de eigenaar van de inhoud en kan hij de volledige revisiegeschiedenis bekijken.

### Datawijzigingen en -verwijderingen

- Werkmappen en databronnen worden gedownload met de meest recente configuratie van hun extract of dataverbinding. Als het datamodel of de dataverbinding tussen revisies is gewijzigd, moet u mogelijk de gedownloade werkmap of databron bijwerken.
- Revisies van werkmappen en databronnen die gebruikmaken van .xls- of .csv-bestanden worden opgeslagen met een extract van die data.
- Revisies worden opgeslagen voor .hyper-bestanden met een directe verbinding. Revisies van extracten worden niet opgeslagen.
- Als een werkmap of databron van een site wordt verwijderd, worden alle revisies ook verwijderd.

### Revisiegeschiedenis in- en uitschakelen

Op Tableau Server kunnen serverbeheerders de revisiegeschiedenis voor specifieke sites uitschakelen.

Als de revisiegeschiedenis wordt in- en uitgeschakeld, worden opgeslagen revisies bewaard en worden de nieuwste versies overschreven door nieuwe versies. Als de revisiegeschiedenis vervolgens weer wordt ingeschakeld, begint de versienummering bij de laatst opgeslagen revisie.

Zie [Gebruikers in staat stellen om revisiegeschiedenis op te slaan](https://help.tableau.com/current/server/nl-nl/revision_history_maintain.htm "Opent gekoppeld artikel in een nieuw browsertabblad") voor meer informatie over de revisiegeschiedenisinstellingen als u een Tableau Server-beheerder bent.