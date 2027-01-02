---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2731e37423aa6d42a83cafae0f5aa7b82d4c42e1a424c92439f136ceb8ce762
title: "Snel starten: Licentiebeheer op basis van inloggen gebruiken met Tableau Server"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fd0425f62b3f196d0fe8501d5f007fab09e2d3086338f24d507063cd2571578
description: Quick start for using login-based license management with Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snel starten: Licentiebeheer op basis van inloggen gebruiken met Tableau Server

U kunt de volgende stappen gebruiken snel aan de slag te gaan met licentiebeheer op basis van inloggen.

### Stap 1: Tableau Server installeren

Als u licentiebeheer op basis van inloggen wilt gebruiken om Tableau te activeren, moet u Tableau Server versie 2021.1 of later installeren en deze activeren met een productcode die is ingeschakeld voor licentiebeheer op basis van inloggen.Met Licentiebeheer op basis van inloggen kunnen Tableau Creator-gebruikers zich aanmelden en Tableau Desktop of Tableau Prep Builder activeren.

**Opmerking:** als uw Tableau Server\-productcode niet is ingeschakeld voor licentiebeheer op basis van inloggen, neemt u in de Tableau-klantenportaal contact op met uw Tableau-accountvertegenwoordiger.

De volgende onderwerpen bieden aanvullende informatie over het installeren van Tableau Server en met behulp van licentiebeheer op basis van inloggen om Tableau Desktop en Tableau Prep Builder te activeren:

- [Tableau Server installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm)
- [Aan de slag met Tableau Server op Linux](https://help.tableau.com/current/server-linux/nl-nl/get_started_server.htm)

Als u licentiebeheer op basis van inloggen configuratie-instellingen wilt wijzigen of licentiebeheer op basis van inloggen op Tableau Server wilt uitschakelen, raadpleegt u [De instellingen voor licentiebeheer op basis van inloggen wijzigen](https://help.tableau.com/current/server-linux/nl-nl/license_lblm.htm#Step_2).

### Stap 2: Geautoriseerde gebruikers toevoegen aan Tableau Server

Nadat u Tableau Server hebt geactiveerd, kunt u [geautoriseerde gebruikers toevoegen](https://help.tableau.com/current/server-linux/nl-nl/users_add.htm).Wanneer u gebruikers toevoegt, moet u de siterol voor die gebruiker selecteren, bijvoorbeeld Creator, Explorer of Sitebeheerder.Gebruikers die Tableau Desktop of Tableau Prep Builder activeren, moet een Creator-siterol (Creator of Sitebeheerder Creator) toegewezen krijgen.Voor meer informatie over siterollen raadpleegt u [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm).

### Stap 3: Tableau Desktop of Tableau Prep Builder activeren

Een Creator-gebruiker moet Tableau Desktop en/of Tableau Prep Builder downloaden en installeren op zijn/haar computer voordat ze geactiveerd kunnen worden met behulp van licentiebeheer op basis van inloggen.Zie [Tableau Desktop of Tableau Prep Builder installeren vanuit de gebruikersinterface](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) voor meer informatie.

1. Start Tableau Desktop of Tableau Prep Builder.
    
    Als dit de eerste keer is dat u Tableau Desktop of Tableau Prep Builder hebt gestart, kunt u ervoor kiezen om een gratis proefperiode van 14 dagen van Tableau Prep Builder te starten, om Tableau Desktop Free Edition te downloaden of om Tableau te activeren.
2. Klik op Tableau activeren.
3. Klik op het scherm Tableau activeren op Activeren door in te loggen op een server, om u aan te melden en Tableau te activeren met behulp van licentiebeheer op basis van inloggen.
4. Wanneer daarom wordt gevraagd, geeft u de URL op voor Tableau Server om u aan te melden met uw referenties.
5. Nadat u bent geverifieerd door Tableau Server, zijn Tableau Desktop en/of Tableau Prep Builder geactiveerd en klaar voor gebruik.