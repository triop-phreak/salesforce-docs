---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 144d799d92122bce516474cd87cea4112ce7283af8b71c5bf3177f6e0016baed
title: Zorgen voor toegang tot abonnementen en datagestuurde meldingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62572a5011788424d35e184a6ef138ad5982ab2369862c808e219194f584bc8f
description: Ensure users can access subscriptions and data-driven alerts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Zorgen voor toegang tot abonnementen en datagestuurde meldingen

Om te zorgen dat gebruikers de knoppen Abonneren en Melding in de Tableau Server\-werkbalk en gerelateerde e-mails kunt zien, doet u het volgende:

- **SMTP- en gebeurtenismeldingen configureren in Tableau Server**: zie [Een site voor abonnementen instellen](https://help.tableau.com/current/server-linux/nl-nl/subscribe.htm).
- **Zorg dat gebruikers een e-mailadres hebben in Tableau Server**: gebruikers kunnen hun e-mailadres bijwerken op [hun pagina met accountinstellingen](http://onlinehelp.tableau.com/current/pro/desktop/nl-nl/useracct.htm).
- **Databasereferenties insluiten of niet vereisen**: om data in een weergave via e-mail te kunnen verzenden, moet Tableau Server toegang hebben tot de data zonder tussenkomst van de gebruiker. Dit kan worden bereikt door gebruik te maken van een werkmap met ingesloten databasereferenties, een Tableau Server\-databron of data waarvoor geen referenties nodig zijn (zoals een bestand dat bij de werkmap is meegeleverd op het moment van publicatie).
- **Zorg dat gebruikers toegang hebben tot de benodigde werkmappen en weergaven**: de toegang tot werkmappen en weergaven op de server wordt beheerd door de machtiging Weergeven. Om afbeeldingen van inhoud in e-mailberichten te ontvangen, hebben gebruikers ook de machtiging Afbeelding/PDF downloaden nodig. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
- **Vermijd vertrouwde verificatie voor ingesloten weergaven**: als u beperkte tickets (de standaardinstelling) gebruikt om een ingesloten weergave weer te geven, worden de knoppen Abonneren en Melding niet weergegeven.
    
    (Alleen meldingen) Zorg dat gebruikers toegang hebben tot gepubliceerde databronnen met de mogelijkheden Weergave en Verbinding maken.