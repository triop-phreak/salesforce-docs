---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6dd203fb27f210bddbf845a21a2c0052cb9e3bde3e411f6b4c62db3155cf3c9
title: Server-upgrade - Accounts verifiëren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28ea373dfeab20aa92b9b660897e1384284a94e0e3a52b59bfe3bc44ad76417a
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Accounts verifiëren

Verifieer voordat u Tableau Server upgradet of u beschikt over wachtwoorden voor twee accounts:

- Een account dat lid is van de lokale beheerdersgroep: het account dat u gebruikt om Tableau Server te installeren, moet lid zijn van de lokale beheerdersgroep.
- 'Uitvoeren als service'-account: als uw organisatie Active Directory gebruikt als identiteitenarchief en/of als u Tableau Server hebt geconfigureerd om verbinding te maken met databronnen in Active Directory, is het een best practice om de referenties voor het 'Uitvoeren als service'-account bij de hand te houden terwijl u de upgrade uitvoert.

Tableau Server-installatie wijzigt de bestaande directorymachtigingen niet tijdens het upgradeproces. Het is echter een best practice om alle niet-standaard machtigingsconfiguraties te controleren voordat u de installatie uitvoert:

- Als u Tableau Server op een niet-standaardstation hebt geïnstalleerd (standaard is doorgaans `C:\Program Files`), controleert u of de machtigingen voor het 'Uitvoeren als service'-account voldoen aan de vereiste machtigingen die zijn gespecificeerd in [Installeren op een niet-standaardlocatie](https://help.tableau.com/v0.0/server/nl-nl/runas_confirm_read_ex.htm#Installi).
- Als u bovendien beperkte machtigingen hebt op de computer waarop Tableau Server wordt uitgevoerd, controleert u of die machtigingen voldoen aan de vereiste directorymachtigingen die zijn opgegeven in [Windows-accounts en -machtigingen](https://help.tableau.com/v0.0/server/nl-nl/security_windows_accounts_perms.htm).

Ga door naar [Server-upgrade - Back-up maken van Tableau Server](https://help.tableau.com/v0.0/server/nl-nl/server-upgrade-prepare-backup.htm).