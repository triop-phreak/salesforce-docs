---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa39242e29dd6c79da52120c88e50711d8360be2d189cb4b2fdc42c102409b7f
title: Zorgen voor toegang tot abonnementen en datagestuurde meldingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26a9d04e20219ca6fc7c59762dc897adcf606a0f3f292079746373786f7012ab
description: Ensure users can access subscriptions and data-driven alerts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zorgen voor toegang tot abonnementen en datagestuurde meldingen

Om te zorgen dat gebruikers de knoppen Abonneren en Melding in de Tableau Server\-werkbalk en gerelateerde e-mails kunt zien, doet u het volgende:

- **SMTP- en gebeurtenismeldingen configureren in Tableau Server**: zie [Een site voor abonnementen instellen](https://help.tableau.com/v0.0/server/nl-nl/subscribe.htm).
- **Zorg dat gebruikers een e-mailadres hebben in Tableau Server**: gebruikers kunnen hun e-mailadres bijwerken op [hun pagina met accountinstellingen](http://onlinehelp.tableau.com/current/pro/desktop/nl-nl/useracct.htm).
- **Databasereferenties insluiten of niet vereisen**: om data in een weergave via e-mail te kunnen verzenden, moet Tableau Server toegang hebben tot de data zonder tussenkomst van de gebruiker. Dit kan worden bereikt door gebruik te maken van een werkmap met ingesloten databasereferenties, een Tableau Server\-databron of data waarvoor geen referenties nodig zijn (zoals een bestand dat bij de werkmap is meegeleverd op het moment van publicatie).
- **Zorg dat gebruikers toegang hebben tot de benodigde werkmappen en weergaven**: de toegang tot werkmappen en weergaven op de server wordt beheerd door de machtiging Weergeven. Om afbeeldingen van inhoud in e-mailberichten te ontvangen, hebben gebruikers ook de machtiging Afbeelding/PDF downloaden nodig. Zie [Machtigingen](https://help.tableau.com/v0.0/server/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
- **Vermijd vertrouwde verificatie voor ingesloten weergaven**: als u beperkte tickets (de standaardinstelling) gebruikt om een ingesloten weergave weer te geven, worden de knoppen Abonneren en Melding niet weergegeven.
    
    (Alleen meldingen) Zorg dat gebruikers toegang hebben tot gepubliceerde databronnen met de mogelijkheden Weergave en Verbinding maken.