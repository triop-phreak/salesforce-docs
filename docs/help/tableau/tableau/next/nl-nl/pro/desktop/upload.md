---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46378f2cdc3b7db1507d5e427aa0044e7f335376af50cbf9d89be5e64a82d3aa
title: Werkmappen uploaden naar een Tableau-site
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/upload.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 558b2389eee8942f28c660fe777064d03ef273de69afbfc0fb1bddae93fa8af9
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmappen uploaden naar een Tableau-site

De meeste werkmappen die u op een Tableau Cloud- of Tableau Server-site tegenkomt, worden met Tableau Desktop gemaakt en op internet gepubliceerd, of rechtstreeks op internet gemaakt. Wanneer Desktop niet beschikbaar is, kunt u Tableau-werkmappen en Tableau-werkmappakketten rechtstreeks uploaden naar uw Tableau Cloud- of Tableau Server-site als u de siterol Creator en Explorer (kan publiceren) hebt.

## Een nieuwe werkmap uploaden naar een Tableau-site

Een werkmap uploaden:  

1. Meld u aan bij een site op Tableau Cloud of Tableau Server.
2. Selecteer op de startpagina of op de pagina Verkennen Nieuw \> Werkmap uploaden.
    
    ![Een menu met opties om een nieuw project, nieuwe werkmap of nieuwe flow te maken, of om een bestaande werkmap te uploaden.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/uploadworkbook.png)
3. Doe het volgende in het dialoogvenster dat wordt geopend:
    
    - Selecteer Een bestand kiezen om een .twb- of .twbx-bestand van uw computer te selecteren
    - Sleep een bestand naar het uploadgebied van het dialoogvenster.
    
    Bestanden moeten 50 MB of kleiner zijn om te kunnen worden geüpload.
    
    ![Een dialoogvenster voor het uploaden van een werkmap.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/uploadworkbook_dialog.png)
4. Voer in het veld Naam een naam voor uw werkmap in. Standaard behoudt de werkmap de naam van het bestand.
5. Kies een project waarin uw werkmap wordt gepubliceerd, of laat het zoals het is om de werkmap te publiceren naar het standaardproject.
    
    **Opmerking**: u ziet een waarschuwing als het project al een werkmap met dezelfde naam bevat. U kunt een bestaande werkmap overschrijven of het veld Naam bijwerken naar iets anders.
6. Voeg eventueel een werkmapbeschrijving toe of selecteer Werkbladen als tabbladen tonen om navigatie op basis van tabbladen mogelijk te maken.
    
    De manier waarop tabbladen in een werkblad worden geconfigureerd, heeft ook invloed op de machtigingen. Wanneer een werkmap werkbladen als tabbladen toont, worden machtigingsregels op werkmapniveau op de bladen toegepast. Wanneer de werkbladen niet als tabbladen worden getoond, worden eventuele wijzigingen in de werkmapmachtigingen niet toegepast op de afzonderlijke werkbladen (oftewel weergaven). Machtigingen op weergaveniveau moeten onafhankelijk worden ingesteld. Zie het tabblad [Inhoudsmachtigingen instellen](https://help.tableau.com/current/server/nl-nl/permissions.htm#set-permissions) in het onderwerp [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm) voor meer informatie.
7. Selecteer Uploaden.

Als de werkmap een bestaande werkmap overschrijft, bevestigt u dat u wilt overschrijven of selecteert u Annuleren om te hernoemen.

9. Wanneer de werkmap succesvol is geüpload, wordt u doorgestuurd naar het eerste werkblad van de werkmap.

**Opmerking**: als u uploadt, wordt elk werkblad in de werkmap gepubliceerd. Als u de publicatie wilt beperken tot specifieke werkbladen, kunt u het uploaden uitvoeren met Tableau Desktop.

## Machtigingen en databronverbindingen

Om een werkmap te kunnen uploaden, moet u de machtiging hebben om deze op de site en het project te publiceren.

Als uw werkmap gebruikmaakt van een ingesloten databron waarvoor een wachtwoord vereist is, kunt u referenties insluiten nadat u de werkmap hebt gepubliceerd.

Ga als volgt te werk om de databronverbinding te bewerken nadat u een werkmap hebt geüpload en gepubliceerd:

- Open de werkmap om deze te bewerken, selecteer het tabblad Databron en selecteer Verbinding bewerken.
- Selecteer op het tabblad Databronnen het menu Acties (...) en selecteer Verbinding bewerken.