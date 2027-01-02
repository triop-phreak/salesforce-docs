---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b05bf938e5540e02b2e36ed454b9e5c738344a814adb9ad34e65c02438030bfc
title: Zorgen voor toegang tot abonnementen en datagestuurde meldingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f70ebbd949f410ff590eb28e896ea9fb784e278239227e86c1a3598d7c039c42
description: Ensure users can access subscriptions and data-driven alerts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zorgen voor toegang tot abonnementen en datagestuurde meldingen

Om te zorgen dat gebruikers de knoppen Abonneren en Melding in de Tableau Server\-werkbalk en gerelateerde e-mails kunt zien, doet u het volgende:

- **SMTP- en gebeurtenismeldingen configureren in Tableau Server**: zie [Een site voor abonnementen instellen](https://help.tableau.com/v0.0/server-linux/nl-nl/subscribe.htm).
- **Zorg dat gebruikers een e-mailadres hebben in Tableau Server**: gebruikers kunnen hun e-mailadres bijwerken op [hun pagina met accountinstellingen](http://onlinehelp.tableau.com/current/pro/desktop/nl-nl/useracct.htm).
- **Databasereferenties insluiten of niet vereisen**: om data in een weergave via e-mail te kunnen verzenden, moet Tableau Server toegang hebben tot de data zonder tussenkomst van de gebruiker. Dit kan worden bereikt door gebruik te maken van een werkmap met ingesloten databasereferenties, een Tableau Server\-databron of data waarvoor geen referenties nodig zijn (zoals een bestand dat bij de werkmap is meegeleverd op het moment van publicatie).
- **Zorg dat gebruikers toegang hebben tot de benodigde werkmappen en weergaven**: de toegang tot werkmappen en weergaven op de server wordt beheerd door de machtiging Weergeven. Om afbeeldingen van inhoud in e-mailberichten te ontvangen, hebben gebruikers ook de machtiging Afbeelding/PDF downloaden nodig. Zie [Machtigingen](https://help.tableau.com/v0.0/server-linux/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
- **Vermijd vertrouwde verificatie voor ingesloten weergaven**: als u beperkte tickets (de standaardinstelling) gebruikt om een ingesloten weergave weer te geven, worden de knoppen Abonneren en Melding niet weergegeven.
    
    (Alleen meldingen) Zorg dat gebruikers toegang hebben tot gepubliceerde databronnen met de mogelijkheden Weergave en Verbinding maken.