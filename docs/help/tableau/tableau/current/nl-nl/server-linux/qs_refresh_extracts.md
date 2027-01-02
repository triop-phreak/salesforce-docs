---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a7c1ac41fb9125fe962a515bf27b9b7d6d7c380e8ed005d5d3595215c29e97d
title: "Snelle start: Extracten vernieuwen op basis van een schema"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/qs_refresh_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/qs_refresh_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03839302ac06e6343b83aeea5a47cd34992f413a0b006f61ba8a8ae9f1859962
description: "Quick start: refresh extracts on a schedule on Tableau Server."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Snelle start: Extracten vernieuwen op basis van een schema

Voor gepubliceerde werkmappen die verbinding maken met data-extracten, kunt u de server zo instellen dat de extracten volgens een terugkerende planning worden vernieuwd. Zo worden in alle werkmappen die ermee zijn verbonden, altijd de meest recente data weergegeven.

Om vernieuwingen te plannen, hebt u beheerders of data-eigenaarmachtigingen nodig.

**Opmerking:** Dit onderwerp is van toepassing op extracten die zijn gepubliceerd op Tableau Server. Voor Tableau Cloud hangt de manier waarop u extracten vernieuwt af van de onderliggende data waarmee ze verbinding maken. Zie [Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm) voor meer informatie.

## 1 Een planning instellen op de server

Meld u aan bij de server, ga naar de Dienstregelingen pagina en klik **Nieuw schema**.

![Lijst met geplande extractvernieuwingen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/refresh_extracts1.png)

Tableau biedt een aantal vernieuwingsschema's. U maakt aanvullende planningen aan indien nodig.

## 2 Geplande extractvernieuwingen en e-mails bij mislukken inschakelen

Als server- of sitebeheerder kunt u schema's inschakelen en e-mailmeldingen ontvangen wanneer extractvernieuwingen mislukken.

Selecteer Instellingen en ga vervolgens naar de pagina Algemeen.

- Selecteer onder E-mailmelding de optie Een e-mail naar eigenaren van databronnen en werkmappen verzenden wanneer geplande vernieuwingen mislukken.
- Selecteer onder Ingesloten referenties beide selectievakjes om uitgevers toe te staan referenties in te sluiten en vernieuwingen van extracten te plannen.
    
    ![Algemene instellingen met selectievakjes voor e-mailmeldingen en ingesloten referenties.](/tableau/current/nl-nl/server-linux/nl-nl/Img/refresh_extracts2.png)

## 3 Publiceer een werkmap met een uittreksel

Selecteer **Server** > **Werkmap publiceren** in Tableau Desktop. Meld u aan bij de server als u dat nog niet hebt gedaan. In de **Werkmap publiceren naar Tableau Server** dialoogvenster, klik **Schema's en authenticatie**. Onder **Schema uitpakken**, selecteer het schema uit de lijst.

![Een formulier voor het publiceren van een werkmap naar Tableau Server met opties om een vernieuwingsschema in te stellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/refresh_extracts3.png)

Als voor de originele data verificatie vereist is, moet u ook selecteren hoe mensen toegang tot de data krijgen.

## 4 Monitor vernieuwingsprestaties

U kunt geplande taken controleren door te bekijken **Achtergrondtaken voor extracten** op de **Staat** pagina.

![Een lijst met serverstatusitems, inclusief achtergrondtaken voor extracten.](/tableau/current/nl-nl/server-linux/nl-nl/Img/refresh_extracts4.png)