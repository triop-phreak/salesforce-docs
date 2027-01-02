---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d28dfb13354395a24a94472b468798b317d373cdd09348a8dfddbae2b672a7
title: Met Tableau verbonden apps gebruiken voor toepassingsintegratie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/connected_apps.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/connected_apps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92c5860c02cde9a78b8b90ea3091ce6b5df18bbef4f9d693e4a1ec3cacfc31eb
description: Use Tableau connected apps to establish trust for embedding content and authorizing REST API access.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Met Tableau verbonden apps gebruiken voor toepassingsintegratie

Vanaf Tableau Server 2022.1, zorgen met Tableau verbonden apps voor een naadloze en veilige verificatie-ervaring door een expliciete vertrouwensrelatie tussen uw Tableau Server\-site en externe toepassingen waarin Tableau-inhoud is ingesloten. werden de mogelijkheden van met Tableau verbonden apps uitgebreid met ondersteuning van REST API-autorisatie. Vanaf oktober 2023 wordt door de Tableau Metadata API rekening gehouden met REST API-autorisatie met gebruik van verbonden apps. Vanaf februari 2025 wordt REST API-verificatie met gebruik van verbonden apps gerespecteerd door de Tableau VizQL Data Service.

**Opmerking:** Met Tableau verbonden apps en met Salesforce verbonden apps zijn verschillend en bieden verschillende functionaliteiten. Tegenwoordig worden met Tableau verbonden apps geoptimaliseerd voor het insluiten van Tableau-weergaven en -statistieken in externe toepassingen worden ze gebruikt om toegang tot de Tableau REST API te autoriseren. (In oktober 2023 stopte Tableau met de mogelijkheid om statistieken in te sluiten in Tableau Cloud en Tableau Server versie 2023.3.).

U kunt twee soorten verbonden apps configureren: directe vertrouwensrelatie of OAuth 2.0-vertrouwensrelatie.

### Directe vertrouwensrelatie

Met _Directe vertrouwensrelatie_ kunt u het volgende doen:

- Beperken welke inhoud kan worden ingesloten en waar die inhoud kan worden ingesloten
- Gebruikers toegang bieden tot ingesloten inhoud via Single Sign-On (SSO) zonder dat ze hoeven te integreren met een identiteitsprovider (IdP)
- Gebruikers de mogelijkheid geven om zich rechtstreeks vanuit uw externe toepassing te verifiëren
- Programmatisch toegang autoriseren tot de Tableau REST API en Tableau Metadata API (vanaf Tableau Server oktober 2023) voor gebruikers met behulp van JSON Web Token (JWT)
- Programmatisch namens gebruikers toegang autoriseren tot de Tableau REST API en de Tableau VizQL Data Service (Tableau Server vanaf februari 2025) met behulp van JSON Web Token (JWT)
- Scope van Tableau REST API-mogelijkheden die gebruikers of toepassingen kunnen uitvoeren
- Schakel extra functies in zoals:
    - Dynamisch groepslidmaatschap met gebruik van asserties (vanaf Tableau Server 2024.2)
    - Functies van gebruikerskenmerken (met ingang van Tableau Server 2025.1)
    - Externe tokens voor SCIM (vanaf Tableau Server 2025.3)

Zie [Verbonden apps configureren met directe vertrouwensrelatie](https://help.tableau.com/current/server-linux/nl-nl/connected_apps_direct.htm) voor meer informatie over dit type verbonden app.

### OAuth 2.0-vertrouwensrelatie

Met _OAuth 2.0-vertrouwensrelatie_ kunt u het volgende doen:

- Beperken welke inhoud kan worden ingesloten en waar die inhoud kan worden ingesloten
- Gebruikers toegang bieden tot ingesloten inhoud via Single Sign-On (SSO) via uw identiteitsprovider (IdP)
- Toegang bieden met het OAuth 2.0-standaardprotocol
- Programmatisch toegang autoriseren tot de Tableau REST API en Metadata API (vanaf Tableau Server oktober 2023) voor gebruikers
- Programmatisch namens gebruikers toegang autoriseren tot de Tableau REST API en de VizQL Data Service (Tableau Server vanaf februari 2025)
- Scope van Tableau REST API-mogelijkheden die gebruikers of toepassingen kunnen uitvoeren
- Schakel extra functies in zoals:
    - Dynamisch groepslidmaatschap met gebruik van asserties (vanaf Tableau Server 2024.2)
    - Functies van gebruikerskenmerken (met ingang van Tableau Server 2025.1)
    - Externe tokens voor SCIM (vanaf Tableau Server 2025.3)

Zie [Verbonden apps configureren met OAuth 2.0-vertrouwensrelatie](https://help.tableau.com/current/server-linux/nl-nl/connected_apps_eas.htm) voor meer informatie over dit type verbonden app.

## Andere artikelen in deze sectie