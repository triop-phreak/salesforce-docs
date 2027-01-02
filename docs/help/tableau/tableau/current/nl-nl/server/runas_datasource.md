---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e999a620f1eede411d98ddb6fbed1f4a094b874b8fd3c4f7ed8b45abd3e51064
title: Instellingen voor databronverbinding configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/nl-nl/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 549978d094b58b708212c6b646d23491298eba00df2bb5e9d0e70ea8206b2c99
description: Configure data source connection settings for Windows-authenticated data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor databronverbinding configureren

Om uw gebruikers automatisch te verifiëren wanneer de werkmap die ze openen verbinding maakt met een actieve, Windows-geverifieerde databron, configureert u uw Tableau-dataverbinding. Hierbij moet de optie Windows-verificatie gebruiken zijn geselecteerd:

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows-verificatie</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">Gebruikersnaam en wachtwoord</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">Verifieert met het ‘Uitvoeren als service’-account van de server</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">Elke Tableau Server-gebruiker wordt gevraagd om databasereferenties</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/nl-nl/Img/auth1.png" style="text-align: left;" alt="Een dialoogvenster met lege velden voor het aanmelden bij een Microsoft SQL Server voor gebruik ter verificatie."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/nl-nl/Img/auth2.png" style="text-align: left;" alt="Een dialoogvenster waarin ter verificatie een gebruikersnaam en wachtwoord zijn ingevoerd voor aanmelding bij een Microsoft SQL Server."></td></tr></tbody></table>

Het is belangrijk om te begrijpen hoe het ‘Uitvoeren als service’-account toegang krijgt tot data namens de gebruikers in uw organisatie. In sommige gevallen kunnen gebruikers onbedoeld toegang krijgen tot data waarvoor hun gebruikersaccounts geen expliciete toestemming hebben. Raadpleeg [Datatoegang met het ’Uitvoeren als service’-account](https://help.tableau.com/current/server/nl-nl/runas_access.htm) voordat u gebruikers toegang geeft tot gegevens met het ‘Uitvoeren als service’-account.