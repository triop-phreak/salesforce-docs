---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b5c604e466f232d8a88969773cabae403f141778856069f8dc71561e3fa756f
title: Tableau Mobile 部署指南
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97c433c9d533b77a060bd9bf9788cf476b011c88f72bb9b961a7a99be8a844a8
description: 如果您是 Tableau 管理員，請使用本指南為組織整體部署 Tableau Mobile 應用程式。
---
[跳至主要內容](#main-content)

# Tableau Mobile 部署指南

如果您是 Tableau 管理員，請使用本指南為組織整體部署 Tableau Mobile 應用程式。

> [!TIP]
> 
> **提示**：若要查看適用於使用者的應用程式功能，請參閱 [Tableau Mobile 概觀](https://help.tableau.com/current/mobile/mobile-user/zh-tw/tableau_mobile_overview.htm)。

## 部署之前

檢查 [Tableau Mobile 的技術規格](https://www.tableau.com/zh-tw/products/techspecs#mobile)，以查看作業系統和 Tableau 版本需求。

檢閱 [Tableau Mobile 的已知問題](https://www.tableau.com/zh-tw/support/known-issues)，以深入瞭解任何待解決問題和最近已修正的問題。

## 在無須管理行動裝置的情況下部署應用程式

如果您的組織無須管理行動裝置或應用程式，請讓您的使用者直接從 App Store 或 Google Play 將 Tableau Mobile 下載至行動裝置：

- App Store 上的 [Tableau Mobile for iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927)
- Google Play 上的[Tableau Mobile for Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)

當 Tableau Mobile 有可用更新時，各個裝置的更新服務會負責處理更新工作。如果您希望使用者能一直都使用最新版本，請指示他們在系統設定中啟用自動應用程式更新。

**附註：**中國大陸的 Apple App Store 中不提供 Tableau Mobile。

## 使用行動裝置管理部署應用程式

行動裝置管理 (MDM) 系統可控制所有的行動裝置，讓管理員可以遠端監控、管理和移除任何應用程式與資料。

若要讓使用者可從內部應用程式目錄使用 Tableau Mobile，請使用以下指引將其新增至 MDM 系統：

- [VMware Workspace ONE 說明](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron 說明](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management 說明](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app)（前身為 XenMobile）
- [Microsoft Intune 說明](https://docs.microsoft.com/zh-tw/mem/intune/apps/apps-add)

**注意：**雖然其他 MDM 提供者可能可用於 Tableau Mobile，但 Tableau 並未進行測試或提供支援。

## 使用行動應用程式管理系統部署應用程式

行動應用程式管理 (MAM) 系統可讓管理員控制與更新特定應用程式，而不會影響個人應用程式和資料。

若要讓使用者可從內部應用程式目錄使用 Tableau Mobile，請按照 MAM 系統中的指引進行操作，並新增下方特定於提供者的應用程式。

**適用於 Workspace ONE 的 Tableau Mobile 應用程式正在被淘汰。**

若要讓使用者不間斷地存取 Tableau Mobile，請要求他們下載預設的 Tableau Mobile 應用程式，或部署適用於 Microsoft Intune 的 Tableau Mobile 應用程式。適用於 Workspace ONE 的 Tableau Mobile 應用程式淘汰後，將從 App Store 中移除。已安裝適用於 Workspace ONE 的 Tableau Mobile 應用程式的使用者將可繼續存取該應用程式，但系統不保證已淘汰應用程式的功能。

| 系統 | 文件 | 應用程式 |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM 說明](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [適用於 BlackBerry 的 Android 應用程式](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[適用於 BlackBerry 的 iOS 應用程式](https://apps.apple.com/tw/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune 說明](https://docs.microsoft.com/zh-tw/mem/intune/apps/apps-add) | [適用於 Intune 的 Android 應用程式](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[適用於 Intune 的 iOS 應用程式](https://apps.apple.com/tw/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE 說明](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [適用於 Workspace ONE 的 iOS 應用程式](https://apps.apple.com/tw/app/tableau-mobile-workspace-one/id1367669730) |

如果您使用 Tableau Mobile for BlackBerry 或 Tableau Mobile for Workspace ONE，請鼓勵您的使用者下載最新版本的應用程式。不再支援舊版（版本 19.225.1731 及更早版本）。

**免責聲明：**Tableau 文件與支援不包含詳細的 MDM 和 MAM 指引。如需進一步協助，請聯絡您的 MDM 或 MAM 供應商。

## 使用 Microsoft Entra 識別碼設定 Tableau Mobile for Intune

正如 Microsoft Intune 宣告所述，[包裝的 iOS 應用程式和使用 Intune App SDK 的 iOS 應用程式將需要 Azure AD 應用程式註冊](https://learn.microsoft.com/zh-tw/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration)。Tableau Mobile for Intune 必須在 2024 年 3 月 31 日之前註冊到您的 Microsoft Entra 識別碼（先前稱為 Azure Active Directory）環境中。為此，您的 Microsoft Entra 管理員必須代表您的組織同意 Tableau Mobile for Intune 存取與 Intune 端點通訊的 API。這些 API 允許 Tableau Mobile for Intune 擷取 MAM 原則。若您不授與同意，使用者將無法在 2024 年 3 月 31 日之後存取 Tableau Mobile for Intune 應用程式。

Tableau Mobile for Intune 的新部署和現有部署都必須完成下列程序以授與同意。

1. 完成選項 A 或選項 B 以授與同意。
    1. 1. 作為 Microsoft Entra 管理員，輸入以下 URL，將 `{tenent_id}` 取代為您組織的識別碼。此識別碼可以在 Microsoft Entra 環境的租用戶設定中找到。
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            URL 中的 `{client_id}` 是 Tableau Mobile for Intune 的全域應用程式識別碼：`898f300f-eef0-4d51-82df-f8e51b1c82a3`。
        2. ![Microsoft 權限已請求對話方塊](/tableau/current/zh-tw/mobile/mobile-admin/zh-tw/Img/intune_ad_consent.png)
            
            在「權限已請求」畫面上，選取接受。
    2. 1. 作為 Microsoft Entra 管理員，從 iOS 應用程式商店下載 [Tableau Mobile for Intune](https://apps.apple.com/tw/app/tableau-mobile-for-intune/id1500089067) 應用程式。
        2. 登入 Tableau Mobile for Intune 應用程式。
        3. ![Microsoft 權限已請求對話方塊](/tableau/current/zh-tw/mobile/mobile-admin/zh-tw/Img/intune_app_consent.png)
            
            在「權限已請求」畫面上，選取代表您的組織同意，然後選取接受。
2. 在 Microsoft Entra 管理員中心中，選取企業應用程式 > Tableau Mobile for Intune > 權限。確保已針對 Microsoft Graph 和 Microsoft 行動應用程式管理授與同意。
    
    ![Tableau Mobile for Intune 權限](/tableau/current/zh-tw/mobile/mobile-admin/zh-tw/Img/intune_permissions.png)
    
    有關授與同意的詳細資訊，請參閱以下 Microsoft Entra 說明文章：
    
    - [對應用程式授與全租用戶的管理員同意](https://learn.microsoft.com/zh-tw/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Microsoft Entra 識別碼中的使用者和管理員同意](https://learn.microsoft.com/zh-tw/entra/identity/enterprise-apps/user-admin-consent-overview)
3. 將使用者和群組指派給 Tableau Mobile for Intune 應用程式，並確保您新增的使用者具有有效的 Intune 授權。請遵循 Microsoft Entra 說明文章中的指示：[管理使用者和群組指派給應用程式](https://learn.microsoft.com/zh-tw/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal)。
4. 若要驗證 Microsoft Entra 識別碼註冊，請將應用程式設定金鑰 `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` 設定為 `true`。有關使用應用程式設定金鑰的資訊，請參閱[藉由 AppConfig 自訂 Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/zh-tw/admin_mobile_ace.htm)。
5. 將應用程式保護原則指派給 Tableau Mobile for Intune 應用程式。指派原則時，在「公用」應用程式下，選取 Tableau Mobile for Intune，以定位特定應用程式。有關如何指派應用程式保護原則的說明，請參閱 Microsoft Entra 說明文章：[如何建立和指派應用程式保護原則](https://learn.microsoft.com/zh-tw/mem/intune/apps/app-protection-policies)。