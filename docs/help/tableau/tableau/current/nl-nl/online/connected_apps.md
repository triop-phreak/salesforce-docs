---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64cfc622e7d7127ec3a8647f630a8e272900a861bb757b57740646c9d0bdc240
title: Met Tableau verbonden apps gebruiken voor toepassingsintegratie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/connected_apps.md
canonical_url: https://help.tableau.com/current/online/nl-nl/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d7ebe9d12bbfce1a7b06718a7c40017278caf1d8f298e1e0646a3d5438f64fe
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Met Tableau verbonden apps gebruiken voor toepassingsintegratie

Vanaf begin januari 2022, zorgen met Tableau verbonden apps voor een naadloze en veilige verificatie-ervaring door een expliciete vertrouwensrelatie tussen uw Tableau Cloud\-site en externe toepassingen waarin Tableau-inhoud is ingesloten. In juni 2022 werden de mogelijkheden van met Tableau verbonden apps uitgebreid met ondersteuning van REST API-autorisatie. Vanaf oktober 2023 wordt door de Tableau Metadata API rekening gehouden met REST API-autorisatie met gebruik van verbonden apps. Vanaf februari 2025 wordt REST API-verificatie met gebruik van verbonden apps gerespecteerd door de Tableau VizQL Data Service.

**Opmerking:** Met Tableau verbonden apps en met Salesforce verbonden apps zijn verschillend en bieden verschillende functionaliteiten. Tegenwoordig worden met Tableau verbonden apps geoptimaliseerd voor het insluiten van Tableau-weergaven en -statistieken in externe toepassingen worden ze gebruikt om toegang tot de Tableau REST API te autoriseren. (In oktober 2023 stopte Tableau met de mogelijkheid om statistieken in te sluiten in Tableau Cloud en Tableau Server versie 2023.3.).

U kunt twee soorten verbonden apps configureren: directe vertrouwensrelatie of OAuth 2.0-vertrouwensrelatie.

### Directe vertrouwensrelatie

Met _Directe vertrouwensrelatie_ kunt u het volgende doen:

- Beperken welke inhoud kan worden ingesloten en waar die inhoud kan worden ingesloten
- Gebruikers toegang bieden tot ingesloten inhoud via Single Sign-On (SSO) zonder dat ze hoeven te integreren met een identiteitsprovider (IdP)
- Gebruikers de mogelijkheid geven om zich rechtstreeks vanuit uw externe toepassing te verifiëren
- Programmatisch toegang autoriseren tot de Tableau REST API en Tableau Metadata API (vanaf Tableau Cloud oktober 2023) voor gebruikers met behulp van JSON Web Token (JWT)
- Programmatisch namens gebruikers toegang autoriseren tot de Tableau REST API en de Tableau VizQL Data Service (Tableau Cloud vanaf februari 2025) met behulp van JSON Web Token (JWT)
- Scope van Tableau REST API-mogelijkheden die gebruikers of toepassingen kunnen uitvoeren
- Schakel extra functies in zoals:
    - Functies van gebruikerskenmerken (maart 2023)
    - On-demand toegang (oktober 2023)
    - Dynamisch groepslidmaatschap met gebruik van asserties (juni 2024)
    - Externe tokens voor SCIM (juni 2025)

Zie [Verbonden apps configureren met directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm) voor meer informatie over dit type verbonden app.

### OAuth 2.0-vertrouwensrelatie

Met _OAuth 2.0-vertrouwensrelatie_ kunt u het volgende doen:

- Beperken welke inhoud kan worden ingesloten en waar die inhoud kan worden ingesloten
- Gebruikers toegang bieden tot ingesloten inhoud via Single Sign-On (SSO) via uw identiteitsprovider (IdP)
- Toegang bieden met het OAuth 2.0-standaardprotocol
- Programmatisch toegang autoriseren tot de Tableau REST API en Metadata API (vanaf Tableau Cloud oktober 2023) voor gebruikers
- Programmatisch namens gebruikers toegang autoriseren tot de Tableau REST API en de VizQL Data Service (Tableau Cloud vanaf februari 2025)
- Scope van Tableau REST API-mogelijkheden die gebruikers of toepassingen kunnen uitvoeren
- Schakel extra functies in zoals:
    - Functies van gebruikerskenmerken (maart 2023)
    - On-demand toegang (oktober 2023)
    - Dynamisch groepslidmaatschap met gebruik van asserties (juni 2024)
    - Externe tokens voor SCIM (juni 2025)

Zie [Verbonden apps configureren met OAuth 2.0-vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm) voor meer informatie over dit type verbonden app.

## Andere artikelen in deze sectie