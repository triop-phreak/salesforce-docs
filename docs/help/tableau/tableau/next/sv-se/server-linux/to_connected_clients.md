---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f6c5f2982a3f5d37506d84d8d5c02df796f28e19ec61bf9e36e546db8dd520e
title: Öppna platser direkt från anslutna klienter
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88593cc0d545eee324be17afd512265574f28ac59c4bbb09dc132aafe9871d4d
description: Manage direct access to sites from connected Tableau clients.
---
[Hoppa till huvudinnehåll](#main-content)

# Öppna platser från anslutna klienter

Som standard kan användare i Tableau Server öppna platser direkt från en Tableau-_klient_. Denna åtkomst beviljas efter att användaren har uppgett sina inloggningsuppgifter första gången han eller hon loggar in från klienten. En klient är i det här fallet ett Tableau-program eller en Tableau-tjänst som kan utbyta information med Tableau Server. Några exempel på Tableau-klienter är Tableau Desktop, Tableau Prep Builder och Tableau Mobile.

Tableau Server upprättar en _ansluten klient_ genom att skapa en säker uppdateringstoken som identifierar en användare när denne loggar in från klienten.