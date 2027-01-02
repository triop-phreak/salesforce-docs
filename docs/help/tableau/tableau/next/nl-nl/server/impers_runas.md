---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1f61f3b508b0dc7de2345126c00bee91751c31527ab9903fc7269d6361257a5
title: Imitatie met een 'Uitvoeren als service'-account
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 820fe00fde1ee16f494e5d047244234298f62269034c06ba5577dbc50677866f
description: Configure SQL Server impersonation using a Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Imitatie met een 'Uitvoeren als service'-account

De aanbevolen manier om imitatie uit te voeren, is via een 'Uitvoeren als service'-account. Het 'Uitvoeren als service'-account is een Active Directory-gebruikersaccount waaronder de Tableau Server-service kan worden uitgevoerd op de machine waarop Tableau Server wordt gehost. (zie [Uitvoeren als service-account](https://help.tableau.com/v0.0/server/nl-nl/runas.htm)). Ditzelfde account moet de machtiging IMPERSONATE hebben voor de databasegebruikersaccounts in SQL Server. Vanuit het oogpunt van databeveiliging biedt het gebruik van het 'Uitvoeren als service'-account van Tableau Server de beheerder de meeste controle bij imitatie.

Zo stelt u imitatie in met een 'Uitvoeren als gebruiker'-account:

1. Wanneer u Tableau Server tijdens de installatie configureert, selecteert u Active Directory als identiteitenarchief en geeft u het gebruikersaccount met de IMPERSONATE-machtiging op als het 'Uitvoeren als service'-account. Zie [Initiële knooppuntinstellingen configureren](https://help.tableau.com/v0.0/server/nl-nl/config_general.htm).
    
    Als u Tableau Server hebt geïnstalleerd met het identiteitenarchief geconfigureerd voor het gebruik van Active Directory, kunt u het 'Uitvoeren als service'-account instellen nadat u de installatie hebt uitgevoerd. Zie [Het Uitvoeren als service-account wijzigen](https://help.tableau.com/v0.0/server/nl-nl/runas_acct.htm).
2. Maak een werkmap in Tableau Desktop. Wanneer u de dataverbinding maakt, selecteert u Windows NT geïntegreerde beveiliging gebruiken voor de liveverbinding van de werkmap met een SQL Server-database:
    
    ![Configuratievenster voor de SQL Server-verbinding met de optie om u aan te melden bij de server met behulp van de geïntegreerde beveiliging van Windows NT.](/tableau/next/nl-nl/server/nl-nl/Img/impers_runas_nt.png)
3. Publiceer de werkmap in Tableau Desktop naar Tableau Server (Server > Werkmap publiceren).
4. Klik in het dialoogvenster Publiceren op Verificatie en selecteer vervolgens in het dialoogvenster Verificatie de optie Impersonate via 'Server uitvoeren als account' in de vervolgkeuzelijst:
    
    ![Dialoogvenster voor authenticatie met de optie 'Impersonate via 'Server uitvoeren als account' omcirkeld.](/tableau/next/nl-nl/server/nl-nl/Img/impers_runas_publish.png)
5. Klik op OK.
6. Test de verbinding door u als gebruiker aan te melden bij Tableau Server. Wanneer u op een weergave klikt, wordt u niet gevraagd om databasereferenties in te voeren. U ziet alleen de data die de gebruiker mag zien.