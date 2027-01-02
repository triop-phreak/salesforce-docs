---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddcb4722bdec5134fa45e3a19c8f50b2a6f916778ba5e228d7fede5727c9b6b9
title: Skapa en grupp och lägga till användare i den
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cb081e94acd26a7bf996b2cb28c7cdb1427e209b3b09a62f129009582b45d95
description: Create a group and add users to it on Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en grupp och lägga till användare i den

Som platsadministratör kan du ordna Tableau Cloud\-användare i grupper så att det är lättare att hantera flera användare. Grupper kan också användas av användare (som platsadministratörer, projektägare och innehållsägare) för att tillämpa behörighetsregler för Tableau-innehåll.

Användarna kan tillhöra flera grupper.

## Skapa en grupp

1. Klicka på **Grupper** på en plats och klicka sedan på Ny grupp.
2. Ge gruppen ett namn.
    
    ![Formuläret Ny grupp med alternativ för gruppnamn, åtkomst på begäran och licensierade användare.](/tableau/current/sv-se/online/sv-se/Img/online_new_group.png)
3. Gör något eller bådadera av följande:
    
    1. Om platsen är licensierad med den användningsbaserade modellen för [för inbäddad analys](https://help.tableau.com/current/online/sv-se/license_product_keys.htm#embedding) markerar du kryssrutan Tillåt åtkomst på begäran för att aktivera funktionen för åtkomst på begäran för inbäddning av arbetsflöden.
        
        Mer information finns i [Åtkomst på begäran med anslutna program med direkt förtroende](https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm#ondemand) och [Åtkomst på begäran med anslutna program med OAuth 2.0-förtroende](https://help.tableau.com/current/online/sv-se/connected_apps_eas.htm#ondemand).
    2. Välj Bevilja roll vid inloggning och välj en minsta platsroll för gruppen. Mer information finns i [Bevilja licens vid inloggning](https://help.tableau.com/current/online/sv-se/grant_role.htm).
4. Klicka på Skapa.

**Obs!** Alla användare (utom användare med åtkomst på begäran) som läggs till på en Tableau Cloud-plats blir automatiskt medlemmar i gruppen Alla användare. Gruppen Alla användare finns som standard på alla platser. Du kan inte ta bort den här gruppen, men du kan ange behörigheter för den.

## Lägg till användare till en grupp (sidan Användare)

- Klicka på Användare på en plats.
- Välj de användare du vill lägga till i gruppen och välj sedan Åtgärder > Gruppmedlemskap.
    
    ![En användarlista med visningsnamn, varav två är valda att ingå i en gruppåtgärd.](/tableau/current/sv-se/online/sv-se/Img/users7.png)
- Välj grupperna och klicka sedan på Spara.

## Lägg till användare i en grupp (sidan Grupper)

- Klicka på **Grupper** i den vänstra navigeringsrutan och sedan på gruppens namn.
- På gruppens sida klickar du på **Lägg till användare**.
    
    ![En gruppsida med knappen Lägg till användare.](/tableau/current/sv-se/online/sv-se/Img/groups_addusers.png)
- Välj de användare du vill lägga till och klicka på **Lägg till användare**.

![Skärmen Lägg till användare, med en kryssruta framför varje användarnamn.](/tableau/current/sv-se/online/sv-se/Img/groups_addusers2.png)

## Dynamiskt gruppmedlemskap med intyg

Från och med juni 2024 (Tableau 2024.2), om du har OIDC- eller SAML-autentisering konfigurerat eller använder Tableau-anslutna program eller enhetliga åtkomsttoken för inbäddningsarbetsflöden, kan du styra gruppmedlemskap dynamiskt med hjälp av kontroller. När detta har konfigurerats tar Tableau, vid körning under användarautentisering, emot intyget och utvärderar sedan medlemskap i grupper och därmed innehållet vars behörigheter är beroende av dessa grupper. Användare tilldelas grupper utifrån kontrollen och medlemskapet gäller endast när användarna är inloggade.

Processen för att dynamiskt kontrollera gruppmedlemskap genom intyg kräver 1) aktivering av inställningen och 2) säkerställande av att gruppmedlemskapsanspråken ingår i intygen.

**Obs!** Användare som läggs till dynamiskt med kontroller visas inte som användare i Tableau Cloud.

### Steg 1: Slå på inställningen

Av säkerhetsskäl valideras gruppmedlemskap endast i ett autentiseringsarbetsflöde om platsinställningen är aktiverad.

1. Logga in på Tableau Cloud och gå till Inställningar > Allmänt.
2. Under rubriken Intyg för gruppmedlemskap markerar du kryssrutan Tillåt gruppintyg för att möjliggöra gruppmedlemskap genom SAML-, OIDC- eller JWT-intyg.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/abac_assertions_setting_cloud.png)
3. Markera sedan kryssrutan för den kontrolltyp du vill aktivera.

Mer information om platsinställningar finns i [Intyg för gruppmedlemskap](https://help.tableau.com/current/online/sv-se/sites_add.htm#assertions).

### Steg 2: Se till att gruppmedlemskapsanspråk ingår i intyget

Två anpassade gruppmedlemskapsanspråk måste inkluderas i respektive OIDC-, SAML- eller JWT-kontroll (med Tableau-anslutna program eller enhetliga åtkomsttoken) för att specificera gruppmedlemskap. De två anpassade gruppmedlemskapsanspråken är:

- Grupp: `https://tableau.com/groups`
- Gruppnamn. Dessa namn bör matcha lokala gruppnamn i Tableau Cloud exakt.

**Obs!** Gruppuppsättningar kan inte intygas.

Exempelintyg finns i följande avsnitt:

- [Dynamiskt gruppmedlemskap i OIDC-anspråk](https://help.tableau.com/current/online/sv-se/openid_auth.htm#assertions)
- [Dynamiskt gruppmedlemskap med SAML-kontroller](https://help.tableau.com/current/online/sv-se/saml_online_requ.htm#assertions)
- Anslutna program – direkt förtroende: [Exempel på JWT](https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm#example)
- Anslutna program – OAuth 2.0-förtroende: [Steg 1: Innan du börjar](https://help.tableau.com/current/online/sv-se/connected_apps_eas.htm#jwt)