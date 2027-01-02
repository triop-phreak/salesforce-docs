---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2f4d4dca1727a3ff56372b82b66d08c6c774d7f2b31a82285c849f44254a06e
title: Imiteren met ingesloten SQL-referenties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7dd0e5860b7b489d1f5575dcc5a58baef645b468436b07dee79739561ad1031a
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Imiteren met ingesloten SQL-referenties

U kunt ook imitatie uitvoeren door degene die een weergave publiceert, zijn of haar SQL Server-accountreferenties in de weergave te laten insluiten. Tableau Server kan onder elk type account worden uitgevoerd, maar gebruikt de aanmeldingsdata, die door de uitgever worden verstrekt, om verbinding met de database te maken.

Dit kan de juiste keuze zijn voor uw site als het account dat de imitatie afhandelt geen Active Directory (AD)-account kan zijn en als u het geen probleem vindt om de werkmapuitgever een account te geven met een potentieel hoog machtigingsniveau op SQL Server.

**Opmerking:**

Om deze aanpak te volgen, moet [Ingesloten referenties](https://help.tableau.com/current/server-linux/nl-nl/maintenance_set.htm) worden ingeschakeld op de pagina Serverinstellingen in Tableau Server:

![Een selectievakje om ingesloten referenties in te schakelen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/embedded.png)

Zo imiteert u het SQL-account van de werkmapuitgever:

1. Maak een werkmap in Tableau Desktop. Wanneer u de dataverbinding maakt, selecteert u Een specifieke gebruikersnaam en wachtwoord gebruiken voor de liveverbinding van de werkmap met een SQL Server-database:
    
    ![Configuratievenster voor de SQL Server-verbinding met de optie om u aan te melden bij de server met een specifieke gebruikersnaam en wachtwoord geselecteerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/impers_SQL_sql.png)
2. Publiceer de werkmap naar Tableau Server (Server > Werkmap publiceren).
3. Klik in het dialoogvenster Publiceren op Verificatie en selecteer vervolgens in het dialoogvenster Verificatie de optie Impersonate via ingesloten wachtwoord in de vervolgkeuzelijst:
    
    ![Dialoogvenster voor authenticatie met de optie 'Impersonate via ingesloten wachtwoord' omcirkeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/impers_sql_publish.png)
4. Klik op OK.
5. Test de verbinding door u als gebruiker aan te melden bij Tableau Server. Wanneer u op een weergave klikt, wordt u niet gevraagd om databasereferenties in te voeren. U ziet alleen de data die de gebruiker mag zien.