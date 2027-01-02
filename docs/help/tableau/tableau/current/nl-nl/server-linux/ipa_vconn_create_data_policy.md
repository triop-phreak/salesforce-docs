---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ec355cae6e6195b91feb981724562993b0789f1ea4d004f00b89fc0173adaa6
title: Databeleid maken en testen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcab006af973cb54fd39e799e7107eb4ad4c6f40ba60a649e8e747532f2d5823
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databeleid maken en testen

Gebruik een databeleid om data te filteren in elke weergave, databron of flow die van de virtuele verbinding gebruikmaakt. Gebruik een kolom in een beleidstabel of een rechtentabel om de data te filteren, zodat alleen de data worden weergegeven die een gebruiker mag zien.

- **Beleidstabel** - de tabellen die worden gefilterd.
- **Beleidskolom** - de kolom die wordt gebruikt om de data te filteren.
- **Rechtentabel** - een tabel met een kolom waarmee u de data kunt filteren. Gebruik dit wanneer beleidstabellen geen beleidskolom bevatten.

Tabellen aan het beleid toevoegen

Een databeleid maken:

1. Klik op ![Knop Nieuwe beleidsregel maken](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_Create_New_Policy_btn.png)
2. Klik op de standaardnaam op het tabblad om de naam van het beleid te wijzigen.
3. Dubbelklik op de tabelnaam in het linkerdeelvenster om tabellen aan het databeleid toe te voegen.

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Tabelkolommen toewijzen

Koppel voor elke beleidstabel een kolom in de beleidstabel aan een beleidskolom of een rechtentabel.

### Toewijzen aan een beleidskolom

1. Klik op ![De knop Kolom toevoegen aan kaart.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconn_add_col_map_btn.png) om een of meer kolommen toe te voegen die u wilt gebruiken om data te filteren.
2. Geef de beleidskolom een naam. U gebruikt deze naam in de beleidsvoorwaarde.
3. Gebruik voor elke beleidstabel het vervolgkeuzemenu om de tabelkolom te selecteren die aan de beleidskolom is toegewezen.
4. Herhaal dit proces voor zoveel beleidskolommen als u in de beleidsvoorwaarde wilt gebruiken.

**Snelle clip:** wijs een tabelkolom toe aan een beleidskolom en schrijf een beleidsvoorwaarde voor een databeleid waarmee facturen op verkoper worden gefilterd.

Your browser does not support the video tag.

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Toewijzen aan een rechtentabel

1. Selecteer de rechtentabel, sleep deze naar rechts en zet hem neer op Als rechtentabel toevoegen. U kunt een tabel uit elke verbinding of database gebruiken als een centrale rechtentabel die tabellen in meerdere andere databases beveiligt.
2. Klik voor elke beleidstabel op het vervolgkeuzemenu en selecteer de kolommen om de beleidstabel aan de rechtentabel toe te wijzen.

**Snelle clip:** wijs een rechtentabel (met de kolommen EmployeeId en Full Name) toe aan kolommen in de beleidstabel en schrijf een beleidsvoorwaarde voor het databeleid.

Your browser does not support the video tag.

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Een beleidsvoorwaarde schrijven

Een beleidsvoorwaarde is een berekening waarbij vaak een gebruikersfunctie wordt gebruikt om toegang op rijniveau te definiëren. Meer over [Gebruikersfuncties](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm) vindt u in de online Help.

Beleidsvoorwaarde:

- Is vereist in een databeleid.
- Moet evalueren op waar of onwaar.
- Toont de rijen waarvoor de beleidsvoorwaarde waar is.

Voorbeeld:

`FULLNAME() = [EmployeeName]`

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Databeleid testen Voorbeeld weergeven als gebruiker

Test uw beleid om de data te bekijken zoals de gebruiker ze ziet en controleer of uw beleid werkt zoals verwacht.

1. Selecteer een tabel.
2. Selecteer in de sectie Tabeldetails ![Een selectievakje met het label 'Met beleid toegepast'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/ipa_vconns_with_policy_applied.png)
3. Klik op Voorbeeld weergeven als gebruiker, selecteer een Groep (optioneel) en een Gebruiker.
4. Controleer of het beleid de juiste data weergeeft voor deze gebruiker in de tabeldetails.
5. Herhaal dit zo nodig voor andere gebruikers.

[Volledige onderwerp lezen](https://help.tableau.com/current/server-linux/nl-nl/dm_vconn_test_preview.htm)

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

## Gerelateerde taken

[Over de virtuele verbindingseditor](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_editor.htm)

[Tabellen toevoegen aan de verbinding](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_add_tables.htm)

[Over databeleid](https://help.tableau.com/current/server-linux/nl-nl/ipa_vconn_about_data_policy.htm)

Kunt u niet vinden wat u zoekt?

Ga online om [alle Tableau Help](https://www.tableau.com/nl-nl/support/help) te bekijken