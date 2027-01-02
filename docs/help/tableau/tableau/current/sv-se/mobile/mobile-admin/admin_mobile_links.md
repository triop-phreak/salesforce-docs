---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dbf5f8204342f6ece189a11faa37fb91e06de57d2d5432b67d41efef1eb7765
title: Styra djuplänkar för Tableau Mobile
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81aa2c6cf7e2feaf4144f8f935330425d4dcb7b61a55ca374c7dd29f7314fd84
description: Länkar till vyer och mätvärden öppnas i Tableau Mobile, om djuplänkar är aktiverade
---
[Hoppa till huvudinnehåll](#main-content)

# Styra djuplänkar för Tableau Mobile

Länkar till vyer och mätvärden öppnas i Tableau Mobile, om djuplänkar är aktiverade. När användarna klickar på länkar till den här typen av innehåll öppnas länkarna antingen direkt i appen eller i en webbläsare som automatiskt omdirigerar dem till appen.

Tänk på att även om länkar till vyer (enskilda instrumentpaneler eller blad i en arbetsbok) öppnas i Tableau Mobile så öppnas inte länkar till hela arbetsböcker eller projekt i appen. Du hittar en översikt över innehållstyper i Tableau i avsnittet [Ta en rundtur på din Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm).

## Inaktivera djuplänkar till Tableau Mobile

Som standard är djuplänkar aktiverade. Om du inaktiverar djuplänkar öppnas länkar i en webbläsare i stället för i Tableau Mobile.

Om du vill inaktivera djuplänkar anger du följande i kommandoradsgränssnittet för Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

Mer information finns i [Alternativ för TSM configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm#mobile_link).

## Skillnader i beteende för djuplänkar

När en användare försöker öppna en länk till en vy eller ett mätvärde i Tableau Mobile beror beteendet på följande:

- Den Tableau-version som länken länkar till
- Den typ av mobil enhet som används
- Länkens källa:

- Kopierad från webbläsarens adressfält  
    eller
- Genererad av prenumerationer, aviseringar eller dialogrutan Dela. Mer information om de här funktionerna finns i [Skapa en prenumeration på en vy eller arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/subscribe_user.htm), [Skicka datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) och [Dela webbinnehåll](https://help.tableau.com/current/pro/desktop/sv-se/shareworkbooks.htm).

**Obs!** Länkar till andra typer av innehåll än vyer och mätvärden öppnas i webbläsaren, inte i Tableau Mobile.

<table class="table--plain"><thead><tr><th>Tableau-version</th><th>Enhet</th><th>Beteende</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>Länkar till vyer som skickas av prenumerationer eller aviseringar eller länkar som kopieras eller skickas från dialogrutan Dela öppnas direkt i appen.<p>Länkar till vyer som kopieras från adressfältet öppnas i webbläsaren och dirigerar vidare till appen.</p><p>Länkar till mätvärden från alla källor öppnas i appen.</p></td></tr><tr><td>iOS</td><td>Länkar från prenumerationer, aviseringar och delning öppnas direkt i appen.<p>Länkar som kopieras från adressfältet öppnas direkt i appen för iOS&nbsp;13 och senare. För iOS 12 och tidigare öppnas länkar i webbläsaren och dirigerar vidare till appen.</p></td></tr><tr><td>Tableau Server</td><td>Android och iOS</td><td>Länkar från prenumerationer, aviseringar och delning samt länkar som kopieras från adressfältet öppnas i webbläsaren och dirigerar vidare till appen.</td></tr></tbody></table>