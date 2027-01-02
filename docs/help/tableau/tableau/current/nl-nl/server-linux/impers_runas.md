---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26a98cf76803178c64a7d73dfb349327da82aa0b1326b5517d9cad6c1e1a2caf
title: Imitatie met een 'Uitvoeren als service'-account
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b30bd4470d84512f0a5cd2c2e624499b8ca05f502837178765335a7a5d75d48
description: Configure SQL Server impersonation using a Run As service account.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Imitatie met een 'Uitvoeren als service'-account

De aanbevolen manier om imitatie uit te voeren, is via een 'Uitvoeren als service'-account. Het 'Uitvoeren als service'-account is een Active Directory-gebruikersaccount waaronder de Tableau Server-service kan worden uitgevoerd op de machine waarop Tableau Server wordt gehost.. Ditzelfde account moet de machtiging IMPERSONATE hebben voor de databasegebruikersaccounts in SQL Server. Vanuit het oogpunt van databeveiliging biedt het gebruik van het 'Uitvoeren als service'-account van Tableau Server de beheerder de meeste controle bij imitatie.

Zo stelt u imitatie in met een 'Uitvoeren als gebruiker'-account:

1. [Toegang tot het Kerberos-serviceaccount inschakelen](https://help.tableau.com/current/server-linux/nl-nl/kerberos_runas_linux.htm).
2. Maak een werkmap in Tableau Desktop. Wanneer u de dataverbinding maakt, selecteert u Windows NT geïntegreerde beveiliging gebruiken voor de liveverbinding van de werkmap met een SQL Server-database:
    
    ![Configuratievenster voor de SQL Server-verbinding met de optie om u aan te melden bij de server met behulp van de geïntegreerde beveiliging van Windows NT.](/tableau/current/nl-nl/server-linux/nl-nl/Img/impers_runas_nt.png)
3. Publiceer de werkmap in Tableau Desktop naar Tableau Server (Server > Werkmap publiceren).
4. Klik in het dialoogvenster Publiceren op Verificatie en selecteer vervolgens in het dialoogvenster Verificatie de optie Impersonate via 'Server uitvoeren als account' in de vervolgkeuzelijst:
    
    ![Dialoogvenster voor authenticatie met de optie 'Impersonate via 'Server uitvoeren als account' omcirkeld.](/tableau/current/nl-nl/server-linux/nl-nl/Img/impers_runas_publish.png)
5. Klik op OK.
6. Test de verbinding door u als gebruiker aan te melden bij Tableau Server. Wanneer u op een weergave klikt, wordt u niet gevraagd om databasereferenties in te voeren. U ziet alleen de data die de gebruiker mag zien.