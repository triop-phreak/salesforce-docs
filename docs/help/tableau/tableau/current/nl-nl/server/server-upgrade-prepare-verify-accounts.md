---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 216b6828bea7f47f1586f4e5992004570ce2e545e4943fe3e1622a0cf7ff4cee
title: Server-upgrade - Accounts verifiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a994d880383502a0423171a4207225b8c95bebae22cc85b59a4de2e31532d1c4
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Accounts verifiëren

Verifieer voordat u Tableau Server upgradet of u beschikt over wachtwoorden voor twee accounts:

- Een account dat lid is van de lokale beheerdersgroep: het account dat u gebruikt om Tableau Server te installeren, moet lid zijn van de lokale beheerdersgroep.
- 'Uitvoeren als service'-account: als uw organisatie Active Directory gebruikt als identiteitenarchief en/of als u Tableau Server hebt geconfigureerd om verbinding te maken met databronnen in Active Directory, is het een best practice om de referenties voor het 'Uitvoeren als service'-account bij de hand te houden terwijl u de upgrade uitvoert.

Tableau Server-installatie wijzigt de bestaande directorymachtigingen niet tijdens het upgradeproces. Het is echter een best practice om alle niet-standaard machtigingsconfiguraties te controleren voordat u de installatie uitvoert:

- Als u Tableau Server op een niet-standaardstation hebt geïnstalleerd (standaard is doorgaans `C:\Program Files`), controleert u of de machtigingen voor het 'Uitvoeren als service'-account voldoen aan de vereiste machtigingen die zijn gespecificeerd in [Installeren op een niet-standaardlocatie](https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm#Installi).
- Als u bovendien beperkte machtigingen hebt op de computer waarop Tableau Server wordt uitgevoerd, controleert u of die machtigingen voldoen aan de vereiste directorymachtigingen die zijn opgegeven in [Windows-accounts en -machtigingen](https://help.tableau.com/current/server/nl-nl/security_windows_accounts_perms.htm).

Ga door naar [Server-upgrade - Back-up maken van Tableau Server](https://help.tableau.com/current/server/nl-nl/server-upgrade-prepare-backup.htm).