---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 254d34f6145e332a54992d70652d6d93e9ea8f076c591ed658971fdae59055ab
title: SCIM
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/sv-se/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1c7f4f72494d15eaaf1c122158927f6a61e709043f1572c998407aab04ce92b
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# SCIM

SCIM (System for Cross-domain Identity Management, system för identitetshantering över flera domäner) är ett protokoll som standardiserar automatiseringen av användar- och grupprovisionering för molnbaserade program som Tableau Cloud. Tableau Cloud har stöd för SCIM, vilket innebär att identitetsproviders kan hantera användaridentiteter centralt och samtidigt effektivisera hanteringen av användare och gruppmedlemskap i Tableau Cloud. Identitetsprovidern använder SCIM för att se till att åtkomst beviljas och återkallas korrekt och att Tableau Cloud hela tiden synkroniseras med identitetsproviderns provisioneringstilldelningar. Den här typen av integrering förbättrar säkerheten och minskar det manuella arbetet för platsadministratörer i Tableau Cloud.

![En enkel illustration av identitetsprovidern som länkar till SCIM och Tableau Cloud.](/tableau/current/sv-se/online/sv-se/Img/scim_provisioning.jpg)

I diagrammet ovan _överför_ IdP uppdateringar till Tableau Cloud och styr hur ofta Tableau Clouds SCIM-slutpunkter anropas för att säkerställa att användare och grupper speglas på lämpligt sätt.

## IdP-specifik konfigureration

Stegen i avsnitten längre fram i det här avsnittet innehåller allmän information som du kan använda tillsammans med identitetproviderns dokumentation för att konfigurera SCIM för din Tableau Cloud\-plats. Du kan hämta IdP-specifika konfigurationssteg för följande IdP:er som vi stöder:

- [Konfigurera SCIM med Microsoft Entra ID](https://help.tableau.com/current/online/sv-se/scim_config_azure_ad.htm)
- [Konfigurera SCIM med Okta](https://help.tableau.com/current/online/sv-se/scim_config_okta.htm)
- [Konfigurera SCIM med OneLogin](https://help.tableau.com/current/online/sv-se/scim_config_onelogin.htm)
- [Konfigurera SCIM med PingFederate](https://help.tableau.com/current/online/sv-se/scim_config_pingfederate.htm)

## Översikt – aktivera SCIM-stöd

Använd följande steg för att aktivera SCIM-integrering i Tableau Cloud och din identitetsprovider. För att slutföra denna process behöver du även den dokumentation som din IdP tillhandahåller. Leta efter ämnen som hänvisar till att konfigurera eller aktivera en tjänsteleverantör för en SAML-provisionering.

**Obs!**

- När SCIM har aktiverats ska användare och deras attribut hanteras via identitetsprovidern. Ändringar som görs direkt i Tableau Cloud kan leda till oväntat beteende och överskrivna värden.
- Från och med januari 2025 (Tableau 2024.3):
    
    - Du kan välja SAML-autentiseringskonfigurationen som ska associeras med SCIM. Men bara en SAML-autentiseringskonfiguration kan stödja SCIM på en plats.
    - SCIM-behörigheten är inte längre admin-beränsad. Med andra ord har alla platsadministratörer möjlighet att konfigurera och redigera SCIM.
- Från och med juni 2025 (Tableau 2025.2):
    
    - Du kan konfigurera en eller flera SCIM-konfigurationer på en plats.
    - Du kan kringgå den SCIM-token som Tableau genererar och istället använda en externt genererad JWT (med hjälp av ett Tableau-anslutet program) för att stödja SCIM-förfrågningar i Tableau Cloud.
- Från och med december 2025 kan du automatisera provisionering av användare och grupper med hjälp av [Tableau SCIM API.](https://help.tableau.com/current/api/scim-api/sv-se/index.html)
- Från och med februari 2026 (Tableau 2026.1) kan du välja att associera OIDC- och Google-autentisering med SCIM.
- Från och med juni 2026 (Tableau 2026.2) stöds [anpassade domäner](https://help.tableau.com/current/online/sv-se/custom_domain.htm) med SCIM-integrering.

### Steg 1: Se till att alla krav är uppfyllda

Innan du aktiverar SCIM-integrering med Tableau Cloud\-platsen måste följande krav vara uppfyllda:

- Åtkomst till Tableau Cloud\-platsen som platsadministratör.
- Möjlighet att ändra identitetsproviderns inställningar för Tableau Cloud.
- Platsen har redan konfigurerats med stöd för enkel inloggning (SSO) med SAML eller OIDC (eller Google). Om du inte har gjort detta går du till [Aktivera SAML-autentisering på en plats eller i TCM](https://help.tableau.com/current/online/sv-se/saml_config_site.htm) eller [Konfigurera Tableau Cloud och TCM för OpenID Connect](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm) och följer sedan identitetsproviderns dokumentation för att lägga till Tableau Cloud som program.
- Om du i stället använder extern tokengenerering och -hantering måste följande krav vara uppfyllda:
    
    1. Du har skapat och aktiverat ett Tableau-anslutet program. Om du inte har gjort det läser du [Använda Tableau-anslutna program för programintegrering](https://help.tableau.com/current/online/sv-se/connected_apps.htm).
    2. Du har en giltig JSON-webbtoken som innehåller följande omfattningar: `tableau:users:*` och `tableau:groups:*`

### Steg 2: Aktivera SCIM-stöd

#### I Tableau Cloud – med en Tableau-genererad token

1. Logga in på Tableau Cloud-platsen som platsadministratör och välj Inställningar > Autentisering.
2. Gör följande:
    
    1. Klicka på knappen **Ny konfiguration** under System for Cross-domain Identity Management (SCIM) på sidan Autentisering.
    2. Gör följande i dialogrutan Ny SCIM-konfiguration:
        
        1. Ge SCIM-konfigurationen ett namn.
        2. Kopiera den Bas-URL som ska användas i identitetsproviderns SCIM-inställningar.
        3. Välj den -autentiseringskonfiguration som ska associeras med SCIM i listrutan Autentisering.
        4. Klicka på **Spara**.
            
            **Obs!** Avsnittet SCIM-token fylls i automatiskt.
            
            ![En ny SCIM-konfiguration](/tableau/current/sv-se/online/sv-se/Img/scim_config_new.png)
    3. Gör följande under SCIM-token:
        
        1. Klicka på knappen Ny hemlighet.
        2. Klicka på knappen Ny hemlighet igen i dialogrutan Ny hemlighet. En nyligen genererad hemlighet visas.
            
            ![](/tableau/current/sv-se/online/sv-se/Img/scim_config_newsecret_newsecret.png)
        3. Kopiera hemligheten och spara den på en säker plats.
            
            **Viktigt:**
            
            - Om du stänger SCIM-konfigurationen innan du kan lägga till hemligheten i identitetsproviderns SCIM-inställningar kan du fortfarande redigera SCIM-konfigurationen, men måste klicka på Ny hemlighet igen för att generera en ny hemlighet.
            - Hemligheten är knuten till Tableau-platsadministratören som skapade SCIM-konfigurationen. Hemligheten blir ogiltig om användarens platsroll ändras eller om användaren inte längre är medlem på platsen. I ett sådant fall kan en annan platsadministratör generera en ny hemlighet för den befintliga SCIM-konfigurationen och lägga till den i identitetsproviderns SCIM-inställningar eller skapa en ny SCIM-konfiguration genom att säkerställa att bas-URL:en och hemligheten läggs till i identitetsproviderns SCIM-inställningar.
            
            ![](/tableau/current/sv-se/online/sv-se/Img/scim_config_secret.png)
        4. Klicka på **Stäng.**
3. Gå till SCIM-inställningarna för identitetsprovidern och klistra in bas-URL:en för Tableau Cloud och SCIM-token i lämpliga fält.

#### I Tableau Cloud – med en extern token

1. Logga in på Tableau Cloud-platsen som platsadministratör och välj Inställningar > Autentisering.
2. Gör följande:
    
    1. Klicka på knappen Ny konfiguration under System for Cross-domain Identity Management (SCIM).
    2. Gör följande i dialogrutan Ny SCIM-konfiguration:
        
        1. Ge SCIM-konfigurationen ett namn.
        2. Kopiera den Bas-URL som ska användas i identitetsproviderns SCIM-inställningar.
        3. Välj den -autentiseringskonfiguration som ska associeras med SCIM i listrutan Autentisering.
        4. Klicka på Spara.
            
            **Obs!** Avsnittet SCIM-token fylls i automatiskt, vilket du kan ignorera.
        5. Klicka på Stäng när du är klar.
3. Gå till SCIM-inställningarna för identitetsprovidern och klistra in bas-URL:en för Tableau Cloud i lämpligt fält.

#### I identitetsprovidern

När du har uppfyllt kraven och aktiverat SCIM i Tableau Cloud följer du stegen i identitetsproviderns dokumentation för att aktivera SCIM-stöd hos identitetsprovidern. Allmän vägledning för specifika identitetsprovider finns i [IdP-specifik konfigureration](#idp_specific).

### Steg 3: Provisionera användare och grupper

Följ din IdP:s dokumentation för att provisionera användare och grupper när du har aktiverat SCIM-support. Allmän vägledning för specifika identitetsprovider finns i [IdP-specifik konfigureration](#idp_specific).

Du kan också automatisera provisioneringen av användare och grupper med hjälp av [Tableau SCIM API.](https://help.tableau.com/current/api/scim-api/sv-se/index.html)

#### Användarattribut som stöds

När du provisionerar användare och grupper via SCIM respekterar Tableau Cloud en uppsättning attribut som skickas av identitetsprovidern.Andra attribut som skickas av identitetsprovidern ignoreras och de varken lagras eller uppdateras i Tableau.

| SCIM-åtgärd | Attribut som respekteras av Tableau |
| --- | --- |
| Skapa användare | `userName`, `siteRoles` |
| Uppdatera användare | `siteRoles`, `active` (sant eller falskt) |
| Skapa grupp | `displayName` |
| Uppdatera grupp | `displayName`, `members`, `minimumSiteRole` |

**Obs!** 

- I Tableau Cloud avser attributet `userName` e-postadressen.Attributet `emails` stöds däremot inte och ignoreras därför.
- Om `siteRoles` inte ingår skapas användaren med platsrollen _Viewer_ i Tableau.

## Ersätta en Tableau-genererad SCIM-token

Följ stegen nedan om du behöver ersätta en Tableau-genererad SCIM-token för att generera en ny hemlighet för den befintliga SCIM-konfigurationen.

**Obs!** Om du vill generera en ny token för en befintlig SCIM-konfiguration måste du vara platsadministratören som skapade SCIM-konfigurationen.

1. I Tableau Cloud går du till Inställningar > Autentisering.
2. Under System for Cross-domain Identity Management (SCIM) väljer du **Åtgärder** > **Redigera konfiguration** bredvid SCIM-konfigurationen.
3. Gör följande under SCIM-token:
    
    1. Klicka på knappen Ny hemlighet.
    2. Klicka på knappen Ny hemlighet igen i dialogrutan Ny hemlighet. En nyligen genererad hemlighet visas.
    3. Kopiera hemligheten och spara den på en säker plats.
        
        **Viktigt:**
        
        - Om du stänger SCIM-konfigurationen innan du kan lägga till hemligheten i identitetsproviderns SCIM-inställningar kan du fortfarande redigera SCIM-konfigurationen, men måste klicka på Ny hemlighet igen för att generera en ny hemlighet.
        - Hemligheten är knuten till Tableau-platsadministratören som skapade SCIM-konfigurationen. Hemligheten blir ogiltig om användarens platsroll ändras eller om användaren inte längre är medlem på platsen. I ett sådant fall kan en annan platsadministratör generera en ny hemlighet för den befintliga SCIM-konfigurationen och lägga till den i identitetsproviderns SCIM-inställningar eller skapa en ny SCIM-konfiguration genom att säkerställa att bas-URL:en och hemligheten läggs till i identitetsproviderns SCIM-inställningar.

## Andra artiklar i det här avsnittet