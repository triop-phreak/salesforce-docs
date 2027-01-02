---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f947b41b23aa4bfd00db7a4aecf71445c3a22941ebdb2d1e3728079f4e09029
title: Das Tableau Mobile-Bereitstellungshandbuch
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cf4b1b7080f94729e7fef14380fa6cabc5864d12bb61763d86253fa97807e71
description: Wenn Sie ein Tableau-Administrator sind, verwenden Sie dieses Handbuch, um die Tableau Mobile Anwendung in Ihrem Unternehmen bereitzustellen
---
[Zum Hauptinhalt springen](#main-content)

# Das Tableau Mobile-Bereitstellungshandbuch

Wenn Sie ein Tableau-Administrator sind, verwenden Sie dieses Handbuch, um die Tableau Mobile Anwendung in Ihrem Unternehmen bereitzustellen.

> [!TIP]
> 
> **Tipp**: Um Funktionen der App für Benutzer zu sehen, besuchen Sie die [Tableau Mobile-Übersicht](https://help.tableau.com/current/mobile/mobile-user/de-de/tableau_mobile_overview.htm).

## Vor der Bereitstellung

Überprüfen Sie die [technischen Spezifikationen für Tableau Mobile](https://www.tableau.com/de-de/products/techspecs#mobile), um die Anforderungen des Betriebssystems und der Tableau-Version anzuzeigen.

Lesen Sie [Bekannte Probleme](https://www.tableau.com/de-de/support/known-issues) für Tableau Mobile, um mehr über offene und kürzlich behobene Probleme zu erfahren.

## Bereitstellung der App ohne Verwaltung mobiler Geräte

Wenn Ihr Unternehmen keine mobilen Geräte oder Anwendungen verwaltet, bitten Sie Ihre Benutzer, Tableau Mobile direkt aus dem App Store oder von Google Play auf ihre mobilen Geräte herunterzuladen:

- [Tableau Mobile für iOS](https://itunes.apple.com/us/app/Tableau-mobile/id434633927) im App Store
- [Tableau Mobile für Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) bei Google Play

Wenn Updates für Tableau Mobile verfügbar sind, werden sie vom Aktualisierungsdienst jedes Geräts verwaltet.Wenn Sie möchten, dass Benutzer immer die neueste Version haben, weisen Sie sie an, in ihren Systemeinstellungen automatische App-Updates zu aktivieren.

**Hinweis:** Tableau Mobile ist auf dem chinesischen Festland nicht im Apple App Store verfügbar.

## Bereitstellen der App mit der Verwaltung mobiler Geräte

MDM (Mobile Device Management)-Systeme steuern ganze Mobilgeräte und ermöglichen es Administratoren, beliebige Anwendungen und Daten darauf aus der Ferne zu überwachen, zu aktualisieren und zu entfernen.

Um Tableau Mobile den Benutzern aus Ihrem internen App-Katalog zur Verfügung zu stellen, fügen Sie es mithilfe der folgenden Anleitung zu Ihrem Master Data Management-System hinzu:

- [VMware Workspace ONE-Hilfe](https://docs.vmware.com/de/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron-Hilfe](http://mi.extendedhelp.mobileiron.com/53/all/de/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management-Hilfe](https://docs.citrix.com/de-de/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (früher XenMobile)
- [Microsoft Intune-Hilfe](https://docs.microsoft.com/de-de/mem/intune/apps/apps-add)

**Anmerkung:** Obwohl andere MDM-Anbieter möglicherweise mit Tableau Mobile arbeiten, werden sie von Tableau nicht getestet oder unterstützt.

## Bereitstellen der App mit mobilem Anwendungsmanagement

Mit mobilen Anwendungsmanagement (MAM)-Systemen kontrollieren und aktualisieren Administratoren bestimmte Anwendungen so, dass persönliche Anwendungen und Daten unberührt bleiben.

Wenn Sie Tableau Mobile für die Benutzer aus Ihrem internen App-Katalog verfügbar machen möchten, befolgen Sie die Anleitung zu Ihrem MAM-System und fügen Sie die unten aufgeführten anbieterspezifischen Apps hinzu.

**Die Tableau Mobile für Workspace ONE-App wird eingestellt.**

Um Ihren Benutzern unterbrechungsfreien Zugriff auf Tableau Mobile zu ermöglichen, bitten Sie sie, die standardmäßige Tableau Mobile-App herunterzuladen, oder stellen Sie die Tableau Mobile für Microsoft Intune-App bereit.Wenn die Tableau Mobile für Workspace ONE-App eingestellt wird, wird sie aus dem App Store entfernt.Benutzer, die die Tableau Mobile für Workspace ONE-App bereits installiert haben, haben weiterhin Zugriff auf die App, aber die Funktionalität der eingestellten App wird nicht garantiert.

| System | Dokumentation | Apps |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM-Hilfe](https://docs.blackberry.com/de/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Android-App für BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[iOS-App für BlackBerry](https://apps.apple.com/de/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune-Hilfe](https://docs.microsoft.com/de-de/mem/intune/apps/apps-add) | [Android-App für Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[iOS-App für Intune](https://apps.apple.com/de/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE-Hilfe](https://docs.vmware.com/de/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [iOS-App für Workspace ONE](https://apps.apple.com/de/app/tableau-mobile-workspace-one/id1367669730) |

Wenn Sie Tableau Mobile for BlackBerry oder Tableau Mobile for Workspace ONE verwenden, sollten Sie Ihren Benutzern empfehlen, die neueste Version der App herunterzuladen.Ältere Versionen (Versionen 19.225.1731 und früher) werden nicht mehr unterstützt.

**Haftungsausschluss:** Eine detaillierte Master Data Management- und MAM-Anleitung ginge über den Rahmen der Tableau-Dokumentation und des -Supports hinaus.Wenden Sie sich für weitere Unterstützung an Ihren MDM- oder MAM-Anbieter.

## Einrichten von Tableau Mobile für Intune mit der Microsoft Entra ID

Wie von Microsoft Intune angekündigt, [ist für „wrapped“ iOS-Apps und iOS-Apps, die das Intune App SDK verwenden, eine Azure AD-App-Registrierung erforderlich.](https://learn.microsoft.com/en-us/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration).Tableau Mobile für Intune muss bis zum 31. März 2024 in Ihrer Microsoft Entra ID-Umgebung (früher Azure Active Directory) registriert werden.Zu diesem Zweck muss Ihr Microsoft Entra-Administrator im Namen Ihrer Organisation zustimmen, dass Tableau Mobile für Intune auf APIs zugreifen darf, die mit Intune-Endpunkten kommunizieren.Diese APIs ermöglichen es Tableau Mobile für Intune, MAM-Richtlinien abzurufen.Wenn Sie Ihre Zustimmung nicht erteilen, können Benutzer nach dem 31. März 2024 nicht mehr auf die Tableau Mobile für Intune-App zugreifen.

Für sowohl neue als auch vorhandene Bereitstellungen von Tableau Mobile für Intune muss das folgende Verfahren ausgeführt werden, um die Zustimmung zu erteilen.

1. Füllen Sie entweder Option A oder Option B aus, um Ihre Zustimmung zu erteilen.
    1. 1. Geben Sie als Microsoft Entra-Administrator die folgende URL ein und ersetzen Sie `{tenent_id}` durch die ID Ihrer Organisation.Diese ID finden Sie in den Mandanteneinstellungen in Ihrer Microsoft Entra-Umgebung.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            Die `{client_id}` in der URL ist die globale Anwendungs-ID für Tableau Mobile für Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Dialogfeld „Microsoft permissions requested“ (Microsoft-Berechtigungen angefordert)](/tableau/current/de-de/mobile/mobile-admin/de-de/Img/intune_ad_consent.png)
            
            Wählen Sie auf dem Bildschirm „Permissions Requested“ (Angeforderte Berechtigungen) Accept (Akzeptieren) aus.
    2. 1. Laden Sie als Microsoft Entra-Administrator die App [Tableau Mobile für Intune](https://apps.apple.com/de/app/tableau-mobile-for-intune/id1500089067) aus dem iOS App Store herunter.
        2. Melden Sie sich bei der Tableau Mobile für Intune-App an.
        3. ![Dialogfeld „Microsoft permissions requested“ (Microsoft-Berechtigungen angefordert)](/tableau/current/de-de/mobile/mobile-admin/de-de/Img/intune_app_consent.png)
            
            Wählen Sie auf dem Bildschirm „Permissions Requested“ (Angeforderte Berechtigungen) zuerst Consent on behalf of your organization(Zustimmung im Namen Ihrer Organisation) und dann Accept (Akzeptieren) aus.
2. Wählen Sie in Ihrem Microsoft Entra Admin Center Enterprise Applications > Tableau Mobile für Intune > Permissions (Geschäftliche Anwendungen > Tableau Mobile for Intune > Berechtigungen).Stellen Sie sicher, dass die Zustimmung sowohl für Microsoft Graph als auch für Microsoft Mobile Application Management erteilt wird.
    
    ![Tableau Mobile für Intune-Berechtigungen](/tableau/current/de-de/mobile/mobile-admin/de-de/Img/intune_permissions.png)
    
    Weitere Informationen zum Erteilen der Zustimmung finden Sie in den folgenden Microsoft Entra-Hilfeartikeln:
    
    - [Erteilen einer mandantenweiten Administratoreinwilligung für eine Anwendung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Benutzer- und Administratoreinwilligung in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Weisen Sie der Tableau Mobile für Intune-App Benutzer und Gruppen zu und stellen Sie sicher, dass die hinzugefügten Benutzer über eine gültige Intune-Lizenz verfügen.Befolgen Sie die Anweisungen im Microsoft Entra-Hilfeartikel: [Verwalten der Zuweisung von Benutzern und Gruppen zu einer Anwendung](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. Um die Microsoft Entra ID-Registrierung zu validieren, setzen Sie den App-Konfigurationsschlüssel `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` auf `true`.Informationen zur Verwendung von App-Konfigurationsschlüsseln finden Sie unter [Anpassen von Tableau Mobile mit AppConfig](https://help.tableau.com/current/mobile/mobile-admin/de-de/admin_mobile_ace.htm).
5. Weisen Sie der Tableau Mobile für Intune-App eine App-Schutzrichtlinie zu.Wählen Sie beim Zuweisen der Richtlinie unter „Öffentliche Apps“ „Tableau Mobile für Intune“ aus, um die jeweilige App als Ziel festzulegen.Anweisungen zum Zuweisen von App-Schutzrichtlinien finden Sie im Microsoft Entra-Hilfeartikel: [Erstellen und Zuweisen von App-Schutzrichtlinien](https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policies).