---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70ff975c48116b2e43cdf699047d6da281816d71bf723e36dbcd35afdde00799
title: Tableau Mobile 部署指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a5eb7b2284f17d25fb0872455a90b05ba302bcd66a01e9e2f164b47939cea4b
description: 如果您是 Tableau 管理员，请使用本指南在整个组织中部署 Tableau Mobile 应用软件。
---
[跳转到主要内容](#main-content)

# Tableau Mobile 部署指南

如果您是 Tableau 管理员，请使用本指南在整个组织中部署 Tableau Mobile 应用软件。

> [!TIP]
> 
> **提示：**若要查看适用于用户的应用软件功能，请查看 [Tableau Mobile 概述](https://help.tableau.com/current/mobile/mobile-user/zh-cn/tableau_mobile_overview.htm)。

## 部署之前

检查 [Tableau Mobile 的技术规格](https://www.tableau.com/zh-cn/products/techspecs#mobile)，查看操作系统和 Tableau 版本要求。

查看 [Tableau Mobile 的已知问题](https://www.tableau.com/zh-cn/support/known-issues)，了解任何未解决的问题和最近修复的问题。

## 部署应用软件而不管理移动设备

如果您的组织未管理移动设备或应用程序，请让用户从 App Store 应用商店或 Google Play 直接将 Tableau Mobile 下载到其移动设备：

- App Store 应用商店上的 [Tableau Mobile for iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927)
- Google Play 上的 [Tableau Mobile for Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)

当 Tableau Mobile 的更新可用时，每台设备的更新服务会对其进行处理。如果希望用户始终拥有最新版本，请指示他们在其系统设置中启用自动应用软件更新。

**注意：**Tableau Mobile 尚未在中国大陆的 Apple App Store 中提供。

## 部署应用并管理移动设备

移动设备管理 (MDM) 系统控制整个移动设备，让管理员能通过远程方式监视、管理和移除任何应用程序及数据。

若要使内部应用软件目录中的用户可以使用 Tableau Mobile，请使用下面的指引将其添加到您的 MDM 系统：

- [Vmware Workspace ONE 帮助](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron 帮助](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management 帮助](https://docs.citrix.com/en-us/citrix-endpoint-management/apps.html#add-a-public-app-store-app)（以前称为 XenMobile）
- [Microsoft Intune 帮助](https://docs.microsoft.com/zh-cn/mem/intune/apps/apps-add)

**注意：**尽管其他 MDM 提供商可能使用 Tableau Mobile，但它们未经过测试，或不受 Tableau 支持。

## 部署应用并管理移动应用程序

利用移动应用程序管理 (MAM) 系统，管理员可以控制和更新特定的应用程序，而不会更改个人应用程序和数据。

若要使内部应用目录中的用户可以使用 Tableau Mobile，请按照 MAM 系统中的指引进行操作，并添置下列特定于提供程序的应用。

**Tableau Mobile for Workspace ONE 应用程序即将停用。**

为了让您的用户能够不间断地访问 Tableau Mobile，请让他们下载默认的 Tableau Mobile 应用程序，或部署适用于 Microsoft Intune 的 Tableau Mobile 应用程序。Tableau Mobile for Workspace ONE 应用程序停用后，将从 App Store 中移除。已安装 Tableau Mobile for Workspace ONE 应用程序的用户仍可继续访问该应用程序，但无法保证已停用应用程序的功能。

| 系统 | 文档 | 应用 |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM 帮助](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [适用于 BlackBerry 的 Android 应用](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[适用于 BlackBerry 的 iOS 应用](https://apps.apple.com/us/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune 帮助](https://docs.microsoft.com/zh-cn/mem/intune/apps/apps-add) | [适用于 Intune 的 Android 应用](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[适用于 Intune 的 iOS 应用](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [Vmware Workspace ONE 帮助](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [适用于 Workspace ONE 的 iOS 应用](https://apps.apple.com/us/app/tableau-mobile-workspace-one/id1367669730) |

如果您使用 Tableau Mobile for BlackBerry 或 Tableau Mobile for Workspace ONE，请鼓励用户下载最新版本的应用。不再支持旧版本（版本 19.225.1731 及更低版本）。

**免责声明：**详细的 MDM 和 MAM 指引超出了 Tableau 文档和支持的范围。如需获得进一步帮助，请与 MDM 或 MAM 供应商联系。

## 使用 Microsoft Entra ID 设置适用于 Intune 的 Tableau Mobile

正如 Microsoft Intune 所宣布的那样，[使用 Intune App SDK 的包装 iOS 应用和 iOS 应用将需要 Azure AD 应用注册](https://learn.microsoft.com/en-us/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration)。必须在 2024 年 3 月 31 日之前将适用于 Intune 的 Tableau Mobile 注册到您的 Microsoft Entra ID（以前称为 Azure Active Directory）环境中。为此，您的 Microsoft Entra 管理员必须代表您的组织同意适用于 Intune 的 Tableau Mobile 访问与 Intune 端点通信的 API。这些 API 允许适用于 Intune 的 Tableau Mobile 检索 MAM 策略。如果您不给予同意，用户将无法在 2024 年 3 月 31 日之后访问适用于 Intune 的 Tableau Mobile 应用。

适用于 Intune 的 Tableau Mobile 的新部署和现有部署都必须完成以下过程才能给予同意。

1. 完成选项 A 或选项 B 即表示给予同意。
    1. 1. 以 Microsoft Entra 管理员身份输入以下 URL，使用您的组织的 ID 替换 `{tenent_id}`。您可以在 Microsoft Entra 环境中的租户设置中找到此 ID。
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            URL 中的 `{client_id}` 是适用于 Intune 的 Tableau Mobile 的全局应用程序 ID：`898f300f-eef0-4d51-82df-f8e51b1c82a3`。
        2. ![Microsoft 权限请求对话框](/tableau/current/zh-cn/mobile/mobile-admin/zh-cn/Img/intune_ad_consent.png)
            
            在“权限请求”屏幕上，选择“接受” 。
    2. 1. 作为 Microsoft Entra 管理员，从 iOS 应用商店下载[适用于 Intune 的 Tableau Mobile](https://apps.apple.com/us/app/tableau-mobile-for-intune/id1500089067)应用。
        2. 登录到适用于 Intune 的 Tableau Mobile 应用。
        3. ![Microsoft 权限请求对话框](/tableau/current/zh-cn/mobile/mobile-admin/zh-cn/Img/intune_app_consent.png)
            
            在“请求权限”屏幕上，选择“代表您的组织同意” ，然后选择“接受” 。
2. 在 Microsoft Entra 管理中心中，选择“企业应用程序”\>“适用于 Intune 的 Tableau Mobile”\>“权限”。确保已获得 Microsoft Graph 和 Microsoft 移动应用程序管理的同意。
    
    ![适用于 Intune 的 Tableau Mobile 权限](/tableau/current/zh-cn/mobile/mobile-admin/zh-cn/Img/intune_permissions.png)
    
    有关给予同意的详细信息，请参见以下 Microsoft Entra 帮助文章：
    
    - [向应用程序授予租户范围的管理员许可](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [Microsoft Entra ID 中的用户同意和管理员同意](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
3. 将用户和组分配给适用于 Intune 的 Tableau Mobile 应用，并确保您添加的用户拥有有效的 Intune 许可证。按照 Microsoft Entra 帮助文章中的说明进行操作：[管理应用程序的用户和组分配](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal)。
4. 若要验证 Microsoft Entra ID 注册，请将应用配键 `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` 设置为 `true`。有关使用应用配置键的信息，请参见[使用 AppConfig 自定义 Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/zh-cn/admin_mobile_ace.htm)。
5. 为适用于 Intune 的 Tableau Mobile 应用分配应用保护策略。分配策略时，在“公共应用”下，选择“适用于 Intune 的 Tableau Mobile”以定位特定应用。有关如何分配应用保护策略的说明，请参见 Microsoft Entra 帮助文章：[如何创建和分配应用保护策略](https://learn.microsoft.com/en-us/mem/intune/apps/app-protection-policies)。