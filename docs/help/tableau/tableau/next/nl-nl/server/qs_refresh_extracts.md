---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c46d6044943e138dc2b2ff8600f585ace420d5e52d97234e3b08c07cccf8121b
title: "Snelle start: Extracten vernieuwen op basis van een schema"
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9be1015b585eb84a845b8815a56b482083fbf514e44cab0c5a6702e8a784378
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snelle start: Extracten vernieuwen op basis van een schema

Voor gepubliceerde werkmappen die verbinding maken met data-extracten, kunt u de server zo instellen dat de extracten volgens een terugkerende planning worden vernieuwd. Zo worden in alle werkmappen die ermee zijn verbonden, altijd de meest recente data weergegeven.

Om vernieuwingen te plannen, hebt u beheerders of data-eigenaarmachtigingen nodig.

**Opmerking:** Dit onderwerp is van toepassing op extracten die zijn gepubliceerd op Tableau Server. Voor Tableau Cloud hangt de manier waarop u extracten vernieuwt af van de onderliggende data waarmee ze verbinding maken. Zie [Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm) voor meer informatie.

## 1 Een planning instellen op de server

Meld u aan bij de server, ga naar de Dienstregelingen pagina en klik **Nieuw schema**.

![Lijst met geplande extractvernieuwingen.](/tableau/next/nl-nl/server/nl-nl/Img/refresh_extracts1.png)

Tableau biedt een aantal vernieuwingsschema's. U maakt aanvullende planningen aan indien nodig.

## 2 Geplande extractvernieuwingen en e-mails bij mislukken inschakelen

Als server- of sitebeheerder kunt u schema's inschakelen en e-mailmeldingen ontvangen wanneer extractvernieuwingen mislukken.

Selecteer Instellingen en ga vervolgens naar de pagina Algemeen.

- Selecteer onder E-mailmelding de optie Een e-mail naar eigenaren van databronnen en werkmappen verzenden wanneer geplande vernieuwingen mislukken.
- Selecteer onder Ingesloten referenties beide selectievakjes om uitgevers toe te staan referenties in te sluiten en vernieuwingen van extracten te plannen.
    
    ![Algemene instellingen met selectievakjes voor e-mailmeldingen en ingesloten referenties.](/tableau/next/nl-nl/server/nl-nl/Img/refresh_extracts2.png)

## 3 Publiceer een werkmap met een uittreksel

Selecteer **Server** > **Werkmap publiceren** in Tableau Desktop. Meld u aan bij de server als u dat nog niet hebt gedaan. In de **Werkmap publiceren naar Tableau Server** dialoogvenster, klik **Schema's en authenticatie**. Onder **Schema uitpakken**, selecteer het schema uit de lijst.

![Een formulier voor het publiceren van een werkmap naar Tableau Server met opties om een vernieuwingsschema in te stellen.](/tableau/next/nl-nl/server/nl-nl/Img/refresh_extracts3.png)

Als voor de originele data verificatie vereist is, moet u ook selecteren hoe mensen toegang tot de data krijgen.

## 4 Monitor vernieuwingsprestaties

U kunt geplande taken controleren door te bekijken **Achtergrondtaken voor extracten** op de **Staat** pagina.

![Een lijst met serverstatusitems, inclusief achtergrondtaken voor extracten.](/tableau/next/nl-nl/server/nl-nl/Img/refresh_extracts4.png)