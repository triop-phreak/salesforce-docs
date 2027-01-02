---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3b81508df622e703dbb96804091ecdac35efc789aa25bf2bb11424278083105
title: Tabellen toevoegen aan de verbinding
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a7134f5c4acee84a03d7cdb21c1196a11da6e123da7842225bf5723d9ba25ee
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tabellen toevoegen aan de verbinding

Op het tabblad Tabellen:

Tabellen toevoegen aan de verbinding

**Tabellen toevoegen**

Kies een optie:

- Dubbelklik links onder **Tabellen** op tabelnamen of selecteer en sleep ze naar het deelvenster **Tabellen** aan de rechterkant. Neem een rechtentabel op, als u deze gebruikt.
- Selecteer ![Knop Nieuwe aangepaste SQL](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_New_Custom_SQL_btn.png) om een aangepast tabelschema te maken, of selecteer Naar aangepaste SQL converteren op een bestaande tabel en gebruik deze als startpunt voor aangepaste SQL.

Selecteer ![Het pictogram Data vernieuwen in de werkbalk van de virtuele verbindingseditor](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconns_refresh_icon.png) om de meest recente data uit de database voor alle verbindingen op te halen.

**Tabeldetails bekijken en bewerken**

1. Selecteer een tabel op het tabblad Tabellen.
2. Selecteer in de sectie Details van tabel een kolomwaarde om bewerkingen uit te voeren zoals het verbergen of hernoemen van een kolom, of het wijzigen van het datatype.

De modus Live of Extract selecteren voor tabellen

Stel individuele tabellen in op de live- of extractmodus:

- Alleen live\- query's worden rechtstreeks vanuit de database uitgevoerd. (Live is de standaardinstelling.)
- Extraheert alleen - geëxtraheerd en opgeslagen naar Tableau.

Selecteer onder Tabellen de tabel of tabellen waarvan u de modus wilt wijzigen en selecteer Acties. Kies vervolgens Wijzigen naar Live of Wijzigen in Extract.

- Selecteer Extracten in behandeling maken om extracten te maken, of Alle extracten vernieuwen om ze na het maken te vernieuwen.
- Het menu Acties van een tabel selecteren (...) > Instellingen extraheren om het extract te configureren voor incrementele vernieuwing.
- Plan extractvernieuwingen in op de pagina van de virtuele verbinding nadat u de verbinding hebt gepubliceerd.  
    [Onderwerp Extract inplannen lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_extract.htm)

De zichtbaarheidsstatus van de tabel instellen

Gebruik de schakelaar voor Zichtbaarheid om tabellen voor gebruikers te tonen of te verbergen.

![Een vinkje betekent weergeven](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_check_mark_show.png) Gebruikers kunnen de tabeldata zien. Maak een beleid om te bepalen welke data gebruikers kunnen zien. (Zichtbaar is de standaardinstelling.)

![X betekent verbergen](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_x_hide.png) Gebruikers kunnen de tabeldata niet zien. U kunt verborgen tabellen gebruiken in een databeleid en als een rechtentabel.

Details van tabel weergeven

Selecteer een tabel boven aan het tabblad Tabellen om de details van de tabel onderaan te bekijken.

U kunt de weergegeven tabelinformatie wijzigen met behulp van de volgende pictogrammen:

![Het tagpictogram verwijst naar het datatype van een kolom.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Tag_16px_medium.png) Datatype voor elke kolom.

![Het tabelpictogram verwijst naar steekproefdata van de kolom.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Table_16px_medium.png) Voorbeelddata voor elke kolom.

![Het profielpictogram verwijst naar het waardenbereik van een kolom.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Panes_show_16px_medium.png) Waardenbereik in een histogram voor elke geselecteerde kolom.

**Snelle clip**: bekijk uw tabeldetails.

Your browser does not support the video tag.

Zie Gekoppelde sleutels door ![tabelpictogram](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Table_16px_medium.png) te selecteren om te zien welke kolommen naar andere tabellen verwijzen. Gekoppelde sleutels worden alleen weergegeven als databases primaire en refererende sleutelinformatie hebben.

De verbinding publiceren en machtigingen instellen

### Een concept opslaan of een verbinding publiceren

Terwijl u werkt, wordt uw verbinding automatisch als concept opgeslagen. Sla het concept handmatig op door op ![Pictogram Opslaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Save_16px_medium.png) te klikken.

Als u een nieuwe virtuele verbinding met andere gebruikers wilt delen, moet u deze publiceren.

1. Klik op ![Knop Publiceren](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_publish_btn.png) in de rechterbovenhoek van de editor.
2. Typ een naam voor de verbinding in veld Naam.
3. Selecteer een project waarin u de verbinding wilt opslaan.
4. Klik op ![Knop Publiceren](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_publish_btn.png)

Wanneer u een bestaande verbinding bewerkt, blijft deze beschikbaar voor gebruikers in de huidige gepubliceerde status.

- Als u updates in een concept wilt opslaan, klikt u op ![Pictogram Opslaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Save_16px_medium.png).
- Als u de bijgewerkte verbinding beschikbaar wilt maken voor gebruikers, klikt u op ![Knop Publiceren](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_publish_btn.png)

### Machtigingen instellen zodat anderen de verbinding kunnen gebruiken

U hebt de verbinding gepubliceerd en u kunt deze voor anderen beschikbaar maken. Daarvoor stelt u de functie Verbinding maken in op Toegestaan.

1. Ga naar de virtuele verbinding.
2. Open het menu Acties (...) en klik op Machtigingen.
3. Schakel het vakje onder het pictogram Verbinden in, zodat alle gebruikers verbinding kunnen maken.
    
    ![Selectievakje voor verbindingsmogelijkheid onder Machtigingsregels](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_connect_capability.png)
4. Klik op Opslaan.

[Lees het onderwerp Publiceren en machtigingen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_publish_save.htm)

[Het onderwerp Virtuele verbindingen lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_conn.htm)

## Gerelateerde taken

[Over de virtuele verbindingseditor](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_editor.htm)

[Over databeleid](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_data_policy.htm)

[Databeleid maken en testen](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_create_data_policy.htm)

Kunt u niet vinden wat u zoekt?

Ga online om [alle Tableau Help](https://www.tableau.com/nl-nl/support/help) te bekijken