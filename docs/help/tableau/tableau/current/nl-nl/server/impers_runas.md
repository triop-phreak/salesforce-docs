---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26d4e05ae91ced7fa5b44b2c7e6f8d9f25cbfc315aba743d50233ec8fd0c12de
title: Imitatie met een 'Uitvoeren als service'-account
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/nl-nl/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 197051e60dfdf432be6ac4282f2479d2a2e130decfc04dd1bf1249b8e7a8955f
description: Configure SQL Server impersonation using a Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Imitatie met een 'Uitvoeren als service'-account

De aanbevolen manier om imitatie uit te voeren, is via een 'Uitvoeren als service'-account. Het 'Uitvoeren als service'-account is een Active Directory-gebruikersaccount waaronder de Tableau Server-service kan worden uitgevoerd op de machine waarop Tableau Server wordt gehost. (zie [Uitvoeren als service-account](https://help.tableau.com/current/server/nl-nl/runas.htm)). Ditzelfde account moet de machtiging IMPERSONATE hebben voor de databasegebruikersaccounts in SQL Server. Vanuit het oogpunt van databeveiliging biedt het gebruik van het 'Uitvoeren als service'-account van Tableau Server de beheerder de meeste controle bij imitatie.

Zo stelt u imitatie in met een 'Uitvoeren als gebruiker'-account:

1. Wanneer u Tableau Server tijdens de installatie configureert, selecteert u Active Directory als identiteitenarchief en geeft u het gebruikersaccount met de IMPERSONATE-machtiging op als het 'Uitvoeren als service'-account. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/current/server/nl-nl/config_general.htm).
    
    Als u Tableau Server hebt geïnstalleerd met het identiteitenarchief geconfigureerd voor het gebruik van Active Directory, kunt u het 'Uitvoeren als service'-account instellen nadat u de installatie hebt uitgevoerd. Zie [Het Uitvoeren als service-account wijzigen](https://help.tableau.com/current/server/nl-nl/runas_acct.htm).
2. Maak een werkmap in Tableau Desktop. Wanneer u de dataverbinding maakt, selecteert u Windows NT geïntegreerde beveiliging gebruiken voor de liveverbinding van de werkmap met een SQL Server-database:
    
    ![Configuratievenster voor de SQL Server-verbinding met de optie om u aan te melden bij de server met behulp van de geïntegreerde beveiliging van Windows NT.](/tableau/current/nl-nl/server/nl-nl/Img/impers_runas_nt.png)
3. Publiceer de werkmap in Tableau Desktop naar Tableau Server (Server > Werkmap publiceren).
4. Klik in het dialoogvenster Publiceren op Verificatie en selecteer vervolgens in het dialoogvenster Verificatie de optie Impersonate via 'Server uitvoeren als account' in de vervolgkeuzelijst:
    
    ![Dialoogvenster voor authenticatie met de optie 'Impersonate via 'Server uitvoeren als account' omcirkeld.](/tableau/current/nl-nl/server/nl-nl/Img/impers_runas_publish.png)
5. Klik op OK.
6. Test de verbinding door u als gebruiker aan te melden bij Tableau Server. Wanneer u op een weergave klikt, wordt u niet gevraagd om databasereferenties in te voeren. U ziet alleen de data die de gebruiker mag zien.