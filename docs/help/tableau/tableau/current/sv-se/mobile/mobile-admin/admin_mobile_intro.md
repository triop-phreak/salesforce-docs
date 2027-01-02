---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58eb31681516edc93d680b9ed8d1280f4877299124288be5cb97193d41eaa3c6
title: Driftsättningsguide för Tableau Mobile
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bf49f7166d77e3f8f6c9846a1d9eea343c10f6d5db1963c7949c2a2a02f88bc
description: Om du är Tableau-administratör använder du den här guiden för att driftsätta Tableau Mobile-appen i organisationen
---
[Hoppa till huvudinnehåll](#main-content)

# Driftsättningsguide för Tableau Mobile

Om du är Tableau-administratör använder du den här guiden för att driftsätta Tableau Mobile-appen i organisationen.

> [!TIP]
> 
> **Tips**: Om du vill veta mer om appfunktioner för användare läser du [Översikt över Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_overview.htm).

## Innan du driftsätter

Läs de [tekniska specifikationerna för Tableau Mobile](https://www.tableau.com/sv-se/products/techspecs#mobile) som innehåller mer om kraven för operativsystem och Tableau-versioner.

Läs igenom [Kända problem för Tableau Mobile](https://www.tableau.com/sv-se/support/known-issues) för att få information om aktuella problem och nyligen korrigerade problem.

## Driftsätta appen utan att hantera mobilenheter

Om organisationen inte hanterar mobilenheter eller appar ber du användarna att ladda ner Tableau Mobile direkt till deras mobilenheter från App Store eller Google Play:

- [Tableau Mobile för iOS](https://itunes.apple.com/se/app/tableau-mobile/id434633927) i App Store
- [Tableau Mobile för Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) hos Google Play

När uppdateringar av Tableau Mobile blir tillgängliga hanteras de av varje enskild enhets uppdateringstjänst.Om du vill att användarna alltid ska ha den senaste versionen ber du dem aktivera automatiska uppdateringar för appen i systeminställningarna.

**Obs!** Tableau Mobile är inte tillgängligt i Apple App Store i Fastlandskina.

## Driftsätta appen med hantering av mobilenheter (MDM)

MDM-system (Mobile Device Management) har fullständig kontroll över mobilenheterna, så att administratörerna kan övervaka, uppdatera och ta bort appar och data på distans.

Om du vill att Tableau Mobile ska vara tillgängligt för användarna från den interna appkatalogen lägger du till den i MDM-systemet enligt anvisningarna nedan:

- [Hjälp för VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [Hjälp för MobileIron](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Hjälp för Citrix Endpoint Management](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (hette tidigare XenMobile)
- [Hjälp för Microsoft Intune](https://docs.microsoft.com/sv-se/mem/intune/apps/apps-add)

**Obs!** Det kan finnas andra MDM-leverantörer som arbetar med Tableau Mobile, men de varken testas eller stöds av Tableau.

## Driftsätta appen med hantering av mobilappar (MAM)

Med ett MAM-system (Mobile Application Management) styr och uppdaterar administratörerna specifika appar, utan att personliga appar och data påverkas.

Om du vill att Tableau Mobile ska vara tillgängligt för användarna från den interna appkatalogen följer du anvisningarna för ert MAM-system och lägger till de leverantörsspecifika apparna nedan.

**Appen Tableau Mobile for Workspace ONE fasas ut.**

För att användarna ska ha kontinuerlig tillgång till Tableau Mobile ber du dem ladda ner standardversionen av Tableau Mobile-appen eller så driftsätter du Tableau Mobile-appen för Microsoft Intune.När Tableau Mobile for Workspace ONE-appen fasas ut tas den bort från App Store.Användare som redan har installerat Tableau Mobile for Workspace ONE har fortsatt tillgång till den, men det finns inga garantier att den utfasade appen fungerar som den ska.

| System | Dokumentation | Appar |
| --- | --- | --- |
| BlackBerry UEM | [Hjälp för BlackBerry UEM](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Android-app för BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[iOS-app för BlackBerry](https://apps.apple.com/se/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Hjälp för Microsoft Intune](https://docs.microsoft.com/sv-se/mem/intune/apps/apps-add) | [Android-app för Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[iOS app for Intune](https://apps.apple.com/se/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Hjälp för VMware Workspace ONE](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [iOS-app för Workspace ONE](https://apps.apple.com/se/app/tableau-mobile-workspace-one/id1367669730) |

Om ni använder Tableau Mobile för BlackBerry eller Tableau Mobile för Workspace ONE uppmanar du användarna att ladda ner den senaste versionen av appen.Äldre versioner (version 19.225.1731 och tidigare) stöds inte längre.

**Ansvarsfriskrivning:** Detaljerade anvisningar för MDM och MAM omfattas inte av Tableaus dokumentation eller support.Om du behöver mer hjälp kontaktar du er MDM- eller MAM-leverantör.

## Konfigurera Tableau Mobile for Intune med Microsoft Entra ID

Som Microsoft Intune redan har meddelat, [kommer omslutna iOS-appar och iOS-appar med Intune App SDK att kräva Azure AD-appregistrering](https://learn.microsoft.com/sv-se/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).Tableau Mobile for Intune måste vara registrerat i din Microsoft Entra ID-miljö (tidigare Azure Active Directory) senast den 31 mars 2024.För att åstadkomma detta måste din Microsoft Entra-administratör, på uppdrag av din organisation, samtycka till att Tableau Mobile for Intune får åtkomst till API:er som kommunicerar med Intunes slutpunkter.Dessa API:er tillåter att Tableau Mobile for Intune hämtar MAM-policyer.Om du inte ger ditt samtycke kommer användarna inte kunna komma åt appen Tableau Mobile for Intune efter den 31 mars 2024.

Både nya och befintliga implementeringar av Tableau Mobile for Intune måste slutföra följande procedur för att ge samtycke.

1. Fyll i antingen alternativ A eller alternativ B för att ge samtycke.
    1. 1. Som Microsoft Entra-administratör ska du ange följande URL och ersätta `{tenent_id}` med din organisations ID.ID:t hittar du under Klientorganisationsinställningar i din Microsoft Entra-miljö.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            `{client_id}` i URL:en är det globala app-ID:t för Tableau Mobile for Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Microsoft-dialogruta för begärda behörigheter](/tableau/current/sv-se/mobile/mobile-admin/sv-se/Img/intune_ad_consent.png)
            
            Välj Acceptera på skärmen Begärda behörigheter.
    2. 1. Som Microsoft Entra-administratör laddar du ner appen [Tableau Mobile for Intune](https://apps.apple.com/se/app/tableau-mobile-for-intune/id1500089067) från iOS App Store.
        2. Logga in i Tableau Mobile for Intune-appen.
        3. ![Microsoft-dialogruta för begärda behörigheter](/tableau/current/sv-se/mobile/mobile-admin/sv-se/Img/intune_app_consent.png)
            
            På skärmen Begärda behörigheter väljer du Medgivande åt din organisation och därefter Acceptera.
2. I administrationscentret för Microsoft Entra väljer du Enterprise-program > Tableau Mobile for Intune > Behörigheter.Se till att samtycke ges för både Microsoft Graph och Microsoft Mobile Application Management.
    
    ![Tableau Mobile for Intune-behörigheter](/tableau/current/sv-se/mobile/mobile-admin/sv-se/Img/intune_permissions.png)
    
    Mer information om att ge samtycke finns i följande hjälpartiklar för Microsoft Entra:
    
    - [Bevilja administratörsmedgivande för hela klientorganisationen till ett program](https://learn.microsoft.com/sv-se/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Användar- och administratörsmedgivande i Microsoft Entra-ID](https://learn.microsoft.com/sv-se/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Tilldela användare och grupper till Tableau Mobile for Intune-appen och kontrollera att användarna som du lägger till har en giltig Intune-licens.Följ instruktionerna i Microsoft Entra-hjälpartikeln [Hantera tilldelning av användare och grupper till ett program](https://learn.microsoft.com/sv-se/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Ställ in appens konfigurationsnyckel `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` till `true` för att validera Microsoft Entra ID-registreringen.Mer information om hur du använder appkonfigurationsnycklar finns i [Anpassa Tableau Mobile med AppConfig](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_ace.htm).
5. Tilldela en appskyddsprincip till Tableau Mobile for Intune-appen.Välj Tableau Mobile för Intune när du tilldelar principen under Offentliga appar.Instruktioner för hur du tilldelar appskyddsprinciper finns i Microsoft Entra-hjälpartikeln [Skapa och tilldela appskyddsprinciper](https://learn.microsoft.com/sv-se/mem/intune/apps/app-protection-policies).