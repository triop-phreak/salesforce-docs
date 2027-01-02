---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecc52e0d80cbf300eb1dd350333f52d3d5ac0145191f805593e8aaa5763b4f09
title: Imiteren met ingesloten SQL-referenties
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/impers_SQL.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 873d31137da5f3a00d06d3faa0c422eb4f95ac411942003eefff11030bb16443
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Imiteren met ingesloten SQL-referenties

U kunt ook imitatie uitvoeren door degene die een weergave publiceert, zijn of haar SQL Server-accountreferenties in de weergave te laten insluiten. Tableau Server kan onder elk type account worden uitgevoerd, maar gebruikt de aanmeldingsdata, die door de uitgever worden verstrekt, om verbinding met de database te maken.

Dit kan de juiste keuze zijn voor uw site als het account dat de imitatie afhandelt geen Active Directory (AD)-account kan zijn en als u het geen probleem vindt om de werkmapuitgever een account te geven met een potentieel hoog machtigingsniveau op SQL Server.

**Opmerking:**

Om deze aanpak te volgen, moet [Ingesloten referenties](https://help.tableau.com/v0.0/server/nl-nl/maintenance_set.htm) worden ingeschakeld op de pagina Serverinstellingen in Tableau Server:

![Een selectievakje om ingesloten referenties in te schakelen.](/tableau/next/nl-nl/server/nl-nl/Img/embedded.png)

Zo imiteert u het SQL-account van de werkmapuitgever:

1. Maak een werkmap in Tableau Desktop. Wanneer u de dataverbinding maakt, selecteert u Een specifieke gebruikersnaam en wachtwoord gebruiken voor de liveverbinding van de werkmap met een SQL Server-database:
    
    ![Configuratievenster voor de SQL Server-verbinding met de optie om u aan te melden bij de server met een specifieke gebruikersnaam en wachtwoord geselecteerd.](/tableau/next/nl-nl/server/nl-nl/Img/impers_SQL_sql.png)
2. Publiceer de werkmap naar Tableau Server (Server > Werkmap publiceren).
3. Klik in het dialoogvenster Publiceren op Verificatie en selecteer vervolgens in het dialoogvenster Verificatie de optie Impersonate via ingesloten wachtwoord in de vervolgkeuzelijst:
    
    ![Dialoogvenster voor authenticatie met de optie 'Impersonate via ingesloten wachtwoord' omcirkeld.](/tableau/next/nl-nl/server/nl-nl/Img/impers_sql_publish.png)
4. Klik op OK.
5. Test de verbinding door u als gebruiker aan te melden bij Tableau Server. Wanneer u op een weergave klikt, wordt u niet gevraagd om databasereferenties in te voeren. U ziet alleen de data die de gebruiker mag zien.