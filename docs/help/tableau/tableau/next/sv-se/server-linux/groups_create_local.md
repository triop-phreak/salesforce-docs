---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f352bd4d8ad1a52b45bffed2dfcaa8a8cda1e933f2a8206ceca08917f28ea7b6
title: Skapa en lokal grupp
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2901dbb9049cd5f0954b8aef5507acb6be5bc7fe0fe7c8d9c0ec4aadcd8a3ef4
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en lokal grupp

Lokala grupper skapas med det interna användarhanteringssystemet i Tableau Server. När du har skapat en grupp kan du lägga till och ta bort användare samt ange en minsta platsroll som gruppens användare ska tilldelas när de loggar in.

1. Klicka på **Grupper** på en plats och klicka sedan på Lokal grupp.
    
    ![En dialogruta för att skapa en ny lokal grupp eller Active Directory-grupp.](/tableau/next/sv-se/server-linux/sv-se/Img/grantrole_atgroup.png)
2. Ge gruppen ett namn.
3. Ange en minsta platsroll för gruppen genom att välja Bevilja platsroll vid inloggning och sedan välja en minsta platsroll i listrutan.
    
    ![Ett formulär för att skapa en ny lokal grupp.](/tableau/next/sv-se/server-linux/sv-se/Img/grant_localgroup.png)
4. Klicka på Skapa.

## Dynamiskt gruppmedlemskap med intyg

Från och med Tableau Server 2024.2, om du har SAML-autentisering konfigurerad eller använder Tableau-anslutna program för att bädda in arbetsflöden, kan du dynamiskt kontrollera gruppmedlemskap genom intyg. När detta har konfigurerats tar Tableau, vid körning under användarautentisering, emot intyget och utvärderar sedan medlemskap i grupper och därmed innehållet vars behörigheter är beroende av dessa grupper. Användare tilldelas grupper utifrån kontrollen och medlemskapet gäller endast när användarna är inloggade.

Processen för att dynamiskt kontrollera gruppmedlemskap genom intyg kräver 1) aktivering av inställningen och 2) säkerställande av att gruppmedlemskapsanspråken ingår i intygen.

**Obs!** Användare som läggs till dynamiskt med kontroller visas inte som användare i Tableau Server.

### Steg 1: Slå på inställningen

Denna funktion har två inställningar, en serveromfattande inställning och en inställning på platsnivå. Inställningen på platsnivå kan bara aktiveras om den serveromfattande inställningen har aktiverats först. Överväg att aktivera inställningen på platsnivå om du har konfigurerat plats-SAML eller anslutna program.

Av säkerhetsskäl valideras gruppmedlemskap endast i ett autentiseringsarbetsflöde om inställningen är aktiverad.

1. Logga in på Tableau Server och navigera till sidan inställningar.
    
    **Obs!** För en server med flera platser navigerar du till sidan Inställningar för alla platser.
2. Under rubriken Intyg för gruppmedlemskap markerar du kryssrutan Tillåt gruppintyg för att möjliggöra gruppmedlemskap genom SAML- eller JWT-intyg.
    
    ![](/tableau/next/sv-se/server-linux/sv-se/Img/abac_assertions_setting_server.png)
3. (Valfritt) Om du har konfigurerat plats-SAML eller anslutna program på platsnivå gör du följande:
    
    1. Gå till platsen, gå till sidan Inställningar och markera kryssrutan Låt gruppkontroller aktivera gruppmedlemskap genom SAML- eller JWT-kontroller under rubriken Kontroller för gruppmedlemskap.
    2. Markera kryssrutan för den kontrolltyp du vill aktivera.

Mer information om inställningarna finns i något av följande ämnen:

- Serveromfattande – [Serverinställningar (allmänna och anpassade)](https://help.tableau.com/v0.0/server-linux/sv-se/maintenance_set.htm)
- Platsnivå – [Referens för platsinställningar](https://help.tableau.com/v0.0/server-linux/sv-se/sites_add.htm)

### Steg 2: Se till att gruppmedlemskapsanspråk ingår i intyget

Två anpassade gruppmedlemskapsanspråk måste inkluderas i respektive SAML-, OIDC- eller JWT-intyg för att specificera gruppmedlemskap. De två anpassade gruppmedlemskapsanspråken är:

- Grupp: `https://tableau.com/groups`
- Gruppnamn: Dessa namn bör matcha lokala gruppnamn i Tableau Server exakt.

Exempelintyg finns i följande avsnitt:

- [Dynamiskt gruppmedlemskap med SAML-kontroller](https://help.tableau.com/v0.0/server-linux/sv-se/saml_requ.htm#assertions)
- Anslutna program – direkt förtroende: [Exempel på JWT](https://help.tableau.com/v0.0/server-linux/sv-se/connected_apps_direct.htm#example)