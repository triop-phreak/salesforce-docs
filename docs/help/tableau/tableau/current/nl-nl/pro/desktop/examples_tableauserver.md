---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c86f1b07e9a49325678a09e43e1b5ba72b1c460fe00646b8ae03937432ee4947
title: Verbinding maken met data met behulp van Tableau Server of Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48ce7f493e9aebf1552b8b40cedf6eb99ba0f187f05fba038d1a004ee663b2e8
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbinding maken met data met behulp van Tableau Server of Tableau Cloud

Wanneer Tableau Catalog is ingeschakeld in uw omgeving, zijn er extra verbindingsopties.Zie Over Tableau Catalog in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm), Over virtuele verbindingen en databeleid in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_vconn_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) en [Verbinding maken met gepubliceerde databronnen](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#published_datasource) in de Help van Tableau Prep Builder voor meer informatie.

## Verbinding maken vanuit Tableau Desktop

1. Start Tableau Desktop en ga naar het deelvenster Verbinding, onder Zoeken naar data, selecteer Tableau Server.
2. Om verbinding te maken met Tableau Server, voert u de naam van de server in en selecteert u vervolgens Verbinding.
    
    Om verbinding te maken met Tableau Cloud, selecteert u Tableau Cloud onder Snel verbinden.
    
    ![Dialoogvenster Aanmelden bij Tableau Server](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_tableau_server_sign_in.png)
    
    **Tip:** als u zich niet afmeldt, slaat Tableau Desktop uw serververbinding op en kunt u stap 3 overslaan.U kunt deze stap ook overslaan als Kerberos is ingeschakeld op Tableau Server en uw computer over geldige referenties beschikt.Voor meer informatie raadpleegt u [Tableau Desktop automatisch verbonden houden met Tableau Cloud of Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm#Automati).
3. Aanmelden:
    - Voer voor Tableau Server uw gebruikersnaam en wachtwoord in.
    - Voer voor Tableau Cloud uw e-mailadres en wachtwoord in.
4. Selecteer data om verbinding mee te makenHet dialoogvenster Zoeken naar data toont een scrolbare lijst met gemengde, populaire inhoud.Als u over een Databeheer\-licentie beschikt, kunt u verbinding maken met data via een virtuele verbinding en als u Databeheer hebt, waarbij Tableau Catalog is ingeschakeld, kunt u ook verbinding maken met externe assets, zoals databases, bestanden en tabellen.
    
    Het responsieve zoekveld toont een lijst met suggesties die wordt bijgewerkt terwijl u tekst invoert.Filter zoekresultaten op datatype, certificeringsstatus of op basis van andere filters die afhankelijk zijn van het geselecteerde datatype.Voor sommige datatypen kunt u bijvoorbeeld filteren op basis van tags, verbindingstype, datakwaliteitswaarschuwingen of andere criteria.Oudere versies van het dialoogvenster zien er iets anders uit en functioneren net iets anders, maar de uiteindelijke functie is vergelijkbaar.
    
    ![Pagina Zoeken naar data](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/search_for_data_desktop.png)
    
    Opmerking:
    
    - Data waarvoor u geen Connect-machtigingen hebt, zijn niet beschikbaar (grijs).
    - Externe assets (databases, bestanden en tabellen) zijn niet beschikbaar (grijs), totdat Catalog ze heeft opgenomen.
    - Als u een kubusdatabron (multidimensionaal) selecteert, wordt het dialoogvenster Lokale kopie maken weergegeven. U moet dan een lokale kopie van de data maken voordat u met de analyse kunt beginnen.
    - In Web Authoring kunt u verbinding maken met een subset van de dataconnectors die Tableau Desktop ondersteunt.Als een databron, database, bestand of tabel grijs wordt weergegeven, kunt u er geen verbinding mee maken vanaf Tableau Server of Tableau Cloud.U kunt echter wel verbinding maken vanaf het deelvenster Verbinding maken in Tableau Desktop, mits u over de juiste machtigingen beschikt.
5. Nadat u de data hebt geselecteerd waarmee u verbinding wilt maken, klikt u op Verbinden.
6. Selecteer het tabblad om uw analyse te starten.

Databronnen die zijn gepubliceerd op Tableau Server of Tableau Cloud worden weergegeven in het deelvenster Data met een Tableau-pictogram.

![Voorbeeld van Tableau-pictogram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/examples_tableau_server_icon.png)

Mogelijk wilt u een lokale kopie van de databron downloaden, zodat u bijvoorbeeld offline kunt werken of wijzigingen in een databron kunt aanbrengen zonder het origineel te wijzigen.Om een lokale kopie te downloaden, klikt u op het menu Data, selecteert u de databron en selecteert u vervolgens Lokale kopie maken.Er wordt een duplicaat van de databron toegevoegd aan het deelvenster Data.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Verbinding maken met gepubliceerde databronnen tijdens webauthoring

Tableau Desktop\-gebruikers die dataverbindingen voor Tableau-gebruik maken en aanpassen, kunnen hun databronnen publiceren naar Tableau Server of Tableau Cloud.Door data te publiceren, kunt u deze delen met collega's, ook als deze collega's Tableau Desktop niet gebruiken, maar wel de machtiging hebben om werkmappen te bewerken in de webbewerkingsomgeving.

Als u de machtiging hebt om werkmappen in een browser te bewerken, volgt u deze stappen om verbinding te maken met gepubliceerde databronnen wanneer u bent aangemeld bij Tableau Server of Tableau Cloud.Zie [Tableau-weergaven bewerken op het web](https://help.tableau.com/current/pro/desktop/nl-nl/web_author_build_view.htm) en [Tableau gebruiken op het web](https://help.tableau.com/current/pro/desktop/nl-nl/web_author_home.htm) voor meer informatie.

**Opmerking:** om verbinding te maken met data, hebt u de machtiging nodig om weergaven te maken en te bewerken.

### Meer data toevoegen aan een bestaande weergave

1. Selecteer op een Tableau Server- of Tableau Cloud-site een weergave die u wilt bewerken.
2. Klik in de bewerkingsmodus op het pictogram Nieuwe databron![Het pictogram Databron.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/datasource_using1.png).
3. Op de pagina Verbinding maken met data zijn de opties die u kunt zien en selecteren afhankelijk van uw machtigingen:
    - Op deze site.Selecteer een gepubliceerde databron uit de lijst en selecteer vervolgens Databron toevoegen.
        
        Wanneer Tableau Catalog in uw omgeving is ingeschakeld, kunt u Databronnen, Databases en bestanden of Tabellen en objecten selecteren in de vervolgkeuzelijst Inhoudstype.Selecteer vervolgens de data waarmee u verbinding wilt maken en klik op Verbinden.
    - Bestanden.Versleep een bestand of upload er een vanaf uw computer.
    - Connectors.Maak verbinding met uw data via een van de vermelde connectors.

### Een werkmap maken met een gepubliceerde databron

U kunt ook verbinding maken met een gepubliceerde databron wanneer u een nieuwe werkmap maakt:

1. Navigeer op een Tableau Server- of Tableau Cloud-site naar de pagina Verkennen en selecteer Alle databronnen in de vervolgkeuzelijst.
2. Schakel in de lijst het selectievakje in naast de data die u wilt gebruiken.
3. Selecteer bovenaan de pagina, in het vervolgkeuzemenu Acties de optie Nieuwe werkmap.

Zie [Creators: verbinding maken met data op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_connect.htm) voor informatie over verbinding maken met data wanneer u authoring op het web uitvoert.