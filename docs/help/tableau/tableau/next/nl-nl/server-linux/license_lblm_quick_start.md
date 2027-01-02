---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6d2ef211c9c8e2315ad7b903e5f14237ad98c83d29b000042d9557be9cd21ac
title: "Snel starten: Licentiebeheer op basis van inloggen gebruiken met Tableau Server"
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87604892b83bd11be6ad8eee0f6ccf42e98a0f679e46ac795889b040970cb629
description: Quick start for using login-based license management with Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snel starten: Licentiebeheer op basis van inloggen gebruiken met Tableau Server

U kunt de volgende stappen gebruiken snel aan de slag te gaan met licentiebeheer op basis van inloggen.

### Stap 1: Tableau Server installeren

Als u licentiebeheer op basis van inloggen wilt gebruiken om Tableau te activeren, moet u Tableau Server versie 2021.1 of later installeren en deze activeren met een productcode die is ingeschakeld voor licentiebeheer op basis van inloggen.Met Licentiebeheer op basis van inloggen kunnen Tableau Creator-gebruikers zich aanmelden en Tableau Desktop of Tableau Prep Builder activeren.

**Opmerking:** als uw Tableau Server\-productcode niet is ingeschakeld voor licentiebeheer op basis van inloggen, neemt u in de Tableau-klantenportaal contact op met uw Tableau-accountvertegenwoordiger.

De volgende onderwerpen bieden aanvullende informatie over het installeren van Tableau Server en met behulp van licentiebeheer op basis van inloggen om Tableau Desktop en Tableau Prep Builder te activeren:

- [Tableau Server installeren en configureren](https://help.tableau.com/v0.0/server-linux/nl-nl/install_config_top.htm)
- [Aan de slag met Tableau Server op Linux](https://help.tableau.com/v0.0/server-linux/nl-nl/get_started_server.htm)

Als u licentiebeheer op basis van inloggen configuratie-instellingen wilt wijzigen of licentiebeheer op basis van inloggen op Tableau Server wilt uitschakelen, raadpleegt u [De instellingen voor licentiebeheer op basis van inloggen wijzigen](https://help.tableau.com/v0.0/server-linux/nl-nl/license_lblm.htm#Step_2).

### Stap 2: Geautoriseerde gebruikers toevoegen aan Tableau Server

Nadat u Tableau Server hebt geactiveerd, kunt u [geautoriseerde gebruikers toevoegen](https://help.tableau.com/v0.0/server-linux/nl-nl/users_add.htm).Wanneer u gebruikers toevoegt, moet u de siterol voor die gebruiker selecteren, bijvoorbeeld Creator, Explorer of Sitebeheerder.Gebruikers die Tableau Desktop of Tableau Prep Builder activeren, moet een Creator-siterol (Creator of Sitebeheerder Creator) toegewezen krijgen.Voor meer informatie over siterollen raadpleegt u [Siterollen voor gebruikers instellen](https://help.tableau.com/v0.0/server-linux/nl-nl/users_site_roles.htm).

### Stap 3: Tableau Desktop of Tableau Prep Builder activeren

Een Creator-gebruiker moet Tableau Desktop en/of Tableau Prep Builder downloaden en installeren op zijn/haar computer voordat ze geactiveerd kunnen worden met behulp van licentiebeheer op basis van inloggen.Zie [Tableau Desktop of Tableau Prep Builder installeren vanuit de gebruikersinterface](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) voor meer informatie.

1. Start Tableau Desktop of Tableau Prep Builder.
    
    Als dit de eerste keer is dat u Tableau Desktop of Tableau Prep Builder hebt gestart, kunt u ervoor kiezen om een gratis proefperiode van 14 dagen van Tableau Prep Builder te starten, om Tableau Desktop Free Edition te downloaden of om Tableau te activeren.
2. Klik op Tableau activeren.
3. Klik op het scherm Tableau activeren op Activeren door in te loggen op een server, om u aan te melden en Tableau te activeren met behulp van licentiebeheer op basis van inloggen.
4. Wanneer daarom wordt gevraagd, geeft u de URL op voor Tableau Server om u aan te melden met uw referenties.
5. Nadat u bent geverifieerd door Tableau Server, zijn Tableau Desktop en/of Tableau Prep Builder geactiveerd en klaar voor gebruik.