---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbc6ba8dfb93bfa0e74e459f0ecfa036178a48bf31b636f363026eb86e309b7d
title: Hantera begränsningar av platsroller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3cd9c91386edcade246b69b114b56084b45e17872f471078f116e658468441e
description: Set maximum license limits per site role on a Tableau Server site.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera begränsningar av platsroller

Serveradministratörer kan skapa platsrollsgränser för att ange ett maximalt antal licenser för varje typ (Creator, Explorer eller Viewer) som kan användas på en given plats. När en serveradministratör har satt en platsrollsgräns kan platsadministratörer lägga till användare (och därmed automatiskt använda licenser) upp till den platsrollsgränsen. Om en användare är medlem av flera platser på servern räknas den användaren in mot rollgränsen för varje plats, men förbrukar endast en licens (som motsvarar den högsta platsrollen som finns på servern). Serveradministratörer räknas inte in i platsrollsgränser.

Mer information om kapaciteter för varje platsroll finns under Användarbaserad licensiering u Tableau Server-hjälpen [Licensieringsöversikt](https://help.tableau.com/current/server-linux/sv-se/license_server_overview.htm#userbased-licenses). Mer information för serveradministratörer om hur de sätter platsrollsgränser finns i [Referens för platsinställningar](https://help.tableau.com/current/server-linux/sv-se/sites_add.htm).

## Skapa rollgränser på en plats

Innan du kan göra det möjligt för platsadministratörer att hantera sina användare kan du visa serverlicenser för att avgöra hur du ska allokera licenser på server, eller lägga till kapacitet för nya användare till servern.

Serveradministratörer kan konfigurera platsrollsgränser via sidan Inställningar i webbgränssnittet eller via [REST API](https://help.tableau.com/v2020.1/api/rest_api/sv-se/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online)

Sätta en platsrollsgräns på en plats:

1. Gå till fliken Allmänt på sidan Inställningar på din webbplats.
    - Om du har en enda plats går du till navigeringsrutan vid sidan av fönstret och klickar på Inställningar och Allmänt.
    - Om du har flera platser väljer du den plats du vill konfigurera och klickar på Inställningar och Allmänt.
2. Under Hantera användare anger du server så kan platsadministratörer lägga till och ta bort användare.
3. Under Begränsa antalet användare till: välj Platsrollsgräns
4. Sätt en gräns för Creator, Explorer och Viewer.
5. Klicka på Spara

Serveradministratörer kan sätta platsrollsgränser inom följande begränsningar:

- En platsrollsgräns får inte överstiga antalet licenser av den typen som har aktiverats på servern
- En platsrollsgräns får inte vara lägre än det antal användare av platsrollen som redan finns för platsen
- Om en gräns sätts för någon licenstyp måste en gräns sättas för alla licenstyper.
- Om gränsen för en roll lämnas tom används serverlicensgränsen.

## När platsrollsgränser uppnås

Om en användare läggs till en plats som Explorer förbrukas en Explorer-licens, såvida inte platsen har nått rollgränsen för Explorer. När detta inträffar kan några olika saker ske:

- Om det finns tillgängliga licenser i en högre nivå läggs användaren till platsen som Explorer men förbrukar en Creator-licens.
- Om det inte finns några tillgängliga högre licenser läggs användaren till platsen som Olicensierad användare.

Platsrollsgränser kan påverkas av användare som förbrukar licenser som skiljer sig från den givna platsrollen (Viewers som förbrukar Explorer-licenser till exempel). I sådant fall kan administratörer ta bort licensen från sådana användare och sedan uppdatera platsrollskvoten. Mer information om hur du felsöker licensieringsproblem finns i [Felsök licensiering](https://help.tableau.com/current/server-linux/sv-se/unlicensed.htm).