---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5779c224edc1d5f5a4cebd201151575860969a091f0b7fc7d13f43eacb71487a
title: De implementatiegids voor Tableau Mobile
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f83ad3f1efb14d12a2ef26626d9dea4d1509b29c842600c2f6e0f89915440238
description: Als u een Tableau-beheerder bent, gebruikt u deze handleiding om de app Tableau Mobile in uw hele organisatie te implementeren
---
[Doorgaan naar hoofdinhoud](#main-content)

# De implementatiegids voor Tableau Mobile

Als u een Tableau-beheerder bent, gebruikt u deze handleiding om de app Tableau Mobile in uw hele organisatie te implementeren.

> [!TIP]
> 
> bekijk appfuncties voor gebruikers in het [Overzicht Tableau Mobile](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_overview.htm).

## Voordat u implementeert

Controleer de [Technische specificaties voor Tableau Mobile](https://www.tableau.com/nl-nl/products/techspecs#mobile) om de vereisten voor het besturingssysteem en de Tableau-versie te bekijken.

Bekijk de [Bekende problemen voor Tableau Mobile](https://www.tableau.com/nl-nl/support/known-issues) voor meer informatie over openstaande problemen en onlangs opgeloste problemen.

## De app implementeren zonder mobiele apparaten te beheren

Als uw organisatie geen mobiele apparaten of toepassingen beheert, vraagt u uw gebruikers om Tableau Mobile vanuit de App Store of Google Play rechtstreeks naar hun mobiele apparaten te downloaden:

- [Tableau Mobile voor iOS](https://itunes.apple.com/nl/app/tableau-mobile/id434633927) in de App Store
- [Tableau Mobiel voor Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) in Google Play

Wanneer er updates voor Tableau Mobile beschikbaar komen, worden deze afgehandeld door de updateservice van elk apparaat.Als u wilt dat gebruikers altijd over de nieuwste versie beschikken, geeft u hun de opdracht om automatische app-updates in hun systeeminstellingen in te schakelen.

**Opmerking:** op het vasteland van China is Tableau Mobile niet beschikbaar in de Apple App Store.

## De app implementeren met beheer van mobiele apparaten

Systemen voor beheer van mobiele apparaten (MDM) besturen volledige mobiele apparaten, waardoor beheerders op afstand alle toepassingen en data kunnen controleren, bijwerken en verwijderen.

Om Tableau Mobile vanuit uw interne appcatalogus beschikbaar te maken voor gebruikers voegt u het toe aan uw MDM-systeem met behulp van de onderstaande richtlijnen:

- [VMware Workspace ONE Help](https://docs.vmware.com/nl/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron Help](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management Help](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (vroeger XenMobile)
- [Microsoft Intune Help](https://docs.microsoft.com/nl-nl/mem/intune/apps/apps-add)

**Opmerking:** andere MDM-providers werken mogelijk wel met Tableau Mobile, maar ze zijn niet door Tableau getest en worden door Tableau niet ondersteund.

## De app implementeren met beheer van mobiele toepassingen

Met MAM-systemen (Mobile Application Management) beheren en updaten beheerders specifieke toepassingen, waarbij persoonlijke toepassingen en data niet worden aangeraakt.

Om Tableau Mobile vanuit uw interne appcatalogus beschikbaar te maken voor gebruikers volgt u de richtlijnen van uw MAM-systeem en voegt u de hieronder vermelde providerspecifieke apps toe.

**De Tableau Mobile voor Workspace ONE-app wordt buiten gebruik gesteld.**

Vraag uw gebruikers de standaard Tableau Mobile-app te downloaden of de Tableau Mobile voor Microsoft Intune-app te implementeren voor ononderbroken toegang tot Tableau Mobile.Wanneer de Tableau Mobile voor Workspace ONE-app buiten gebruik gesteld is, wordt deze verwijderd uit de App Store.Gebruikers die de Tableau Mobile for Workspace ONE-app al hebben geïnstalleerd, blijven toegang houden tot de app, maar de functionaliteit van de buiten gebruik gestelde app wordt niet gegarandeerd.

| Systeem | Documentatie | Apps |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM Help](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Android-app voor BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[iOS-app voor BlackBerry](https://apps.apple.com/nl/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune Help](https://docs.microsoft.com/nl-nl/mem/intune/apps/apps-add) | [Android-app voor Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[iOS-app voor Intune](https://apps.apple.com/nl/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE Help](https://docs.vmware.com/nl/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [iOS-app voor Workspace ONE](https://apps.apple.com/nl/app/tableau-mobile-workspace-one/id1367669730) |

Als u Tableau Mobile voor BlackBerry of Tableau Mobile voor Workspace ONE gebruikt, moedig uw gebruikers dan aan om de nieuwste versie van de app te downloaden.Oudere versies (versie 19.225.1731 en eerder) worden niet meer ondersteund.

**Vrijwaring:** Gedetailleerde MDM- en MAM-richtlijnen vallen buiten het bereik van de documentatie en ondersteuning van Tableau.Neem voor verdere hulp contact op met uw MDM- of MAM-leverancier.

## Tableau Mobile voor Intune instellen met Microsoft Entra ID

Zoals aangekondigd door Microsoft Intune: [Voor wrapped iOS-apps en iOS-apps die gebruikmaken van de Intune-app-SDK, is registratie van een Azure AD-app vereist](https://learn.microsoft.com/nl-nl/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).Tableau Mobile voor Intune moet vóór 31 maart 2024 zijn geregistreerd in uw Microsoft Entra ID-omgeving (vroeger Azure Active Directory).Hiervoor moet uw Microsoft Entra-beheerder namens uw organisatie toestemming geven dat Tableau Mobile voor Intune toegang krijgt tot API's die met Intune-eindpunten communiceren.Met deze API's kan Tableau Mobile voor Intune MAM-beleid ophalen.Als u geen toestemming geeft, hebben gebruikers na 31 maart 2024 geen toegang meer tot de app Tableau Mobile voor Intune.

Zowel nieuwe als bestaande implementaties van Tableau Mobile voor Intune moeten de volgende procedure voltooien om toestemming te verlenen.

1. Vul optie A of optie B in om toestemming te verlenen.
    1. 1. Voer als Microsoft Entra-beheerder de volgende URL in als vervanging van `{tenent_id}` met de ID van uw organisatie.Deze ID vindt u in de tenant-instellingen in uw Microsoft Entra-omgeving.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`:
            
            De `{client_id}` in de URL is de algemene toepassings-ID voor Tableau Mobile voor Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Dialoogvenster Microsoft-machtigingen aangevraagd](/tableau/current/nl-nl/mobile/mobile-admin/nl-nl/Img/intune_ad_consent.png)
            
            Selecteer op het scherm Machtigingen gevraagd de optie Accepteren.
    2. 1. Download als Microsoft Entra-beheerder de toepassing [Tableau Mobile voor Intune](https://apps.apple.com/nl/app/tableau-mobile-for-intune/id1500089067) uit de App Store van iOS.
        2. Meld u aan bij de app Tableau Mobile voor Intune.
        3. ![Dialoogvenster Microsoft-machtigingen aangevraagd](/tableau/current/nl-nl/mobile/mobile-admin/nl-nl/Img/intune_app_consent.png)
            
            Selecteer op het scherm Machtigingen gevraagd Toestemming namens uw organisatie en selecteer vervolgens Accepteren.
2. Selecteer in uw Microsoft Entra-beheercentrum Enterprise-toepassingen > Tableau Mobile voor Intune > Machtigingen.Controleer of er toestemming is verleend voor zowel Microsoft Graph als Microsoft Mobile Application Management.
    
    ![Tableau Mobile voor Intune-machtigingen](/tableau/current/nl-nl/mobile/mobile-admin/nl-nl/Img/intune_permissions.png)
    
    Zie de volgende Help-artikelen van Microsoft Entra voor meer informatie over het verlenen van toestemming:
    
    - [Tenantbrede beheerdertoestemming voor een toepassing verlenen](https://learn.microsoft.com/nl-nl/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Toestemming van gebruiker en beheerder in Microsoft Entra ID](https://learn.microsoft.com/nl-nl/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Wijs gebruikers en groepen toe aan de app Tableau Mobile voor Intune en controleer of de gebruikers die u toevoegt, een geldige Intune-licentie hebben.Volg de instructies in het artikel van Microsoft Entra Help: [Gebruikers- en groepstoewijzingen aan een toepassing beheren](https://learn.microsoft.com/nl-nl/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Om de Microsoft Entra ID-registratie te valideren stelt u de appconfiguratiesleutel `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` in op `true`.Zie [Tableau Mobile aanpassen met AppConfig](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_ace.htm) voor informatie over het gebruik van appconfiguratiesleutels.
5. Wijs een appbeveiligingsbeleid toe aan de app Tableau Mobile voor Intune.Wanneer u het beleid toewijst, selecteert u Tableau Mobile voor Intune onder Openbare apps om de specifieke app te targeten.Zie het Help-artikel van Microsoft Entra voor instructies over het toewijzen van appbeveiligingsbeleid: [Appbeveiligingsbeleid maken en toewijzen](https://learn.microsoft.com/nl-nl/mem/intune/apps/app-protection-policies).