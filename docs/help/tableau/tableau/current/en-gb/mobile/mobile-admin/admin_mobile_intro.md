---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4ebc360615d147002cd766eb8c28d0bfbd5dceb310984674bc61520ab2ec052
title: The Tableau Mobile Deployment Guide
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/mobile/mobile-admin/admin_mobile_intro.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/en-gb/admin_mobile_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e6d5a3624dd04e5dd49f1c9711f4072e80d7628806e158f19aa75f2259f1ba9
description: If you're a Tableau administrator, use this guide to deploy the Tableau Mobile app throughout your organisation
---
[Skip to main content](#main-content)

# The Tableau Mobile Deployment Guide

If you're a Tableau administrator, use this guide to deploy the Tableau Mobile app throughout your organisation.

> [!TIP]
> 
> To see app features for users, check out the [Tableau Mobile Overview](https://help.tableau.com/current/mobile/mobile-user/en-gb/tableau_mobile_overview.htm).

## Before you deploy

Check the [Tech Specs for Tableau Mobile](https://www.tableau.com/en-gb/products/techspecs#mobile) to see operating system and Tableau version requirements.

Review the [Known Issues for Tableau Mobile](https://www.tableau.com/en-gb/support/known-issues) to learn about any open issues and recently fixed issues.

## Deploy the app without managing mobile devices

If your organisation doesn't manage mobile devices or applications, ask your users to download Tableau Mobile directly to their mobile devices from the App Store or Google Play:

- [Tableau Mobile for iOS](https://itunes.apple.com/us/app/tableau-mobile/id434633927) on the App Store
- [Tableau Mobile for Android](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) on Google Play

When updates to Tableau Mobile become available, they're handled by each device’s update service. If you'd like users to always have the latest version, instruct them to enable automatic app updates in their system settings.

**Note:** Tableau Mobile isn't available in the Apple App Store in mainland China.

## Deploy the app with mobile device management

Mobile device management (MDM) systems control entire mobile devices, letting administrators remotely monitor, update and remove any applications and data.

To make Tableau Mobile available to users from your internal app catalogue, add it to your MDM system using the guidance below:

- [VMware Workspace ONE help](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html)
- [MobileIron help](http://mi.extendedhelp.mobileiron.com/53/all/en/desktop/App_Catalog.htm#To_add_an_app_from_a_public_store)
- [Citrix Endpoint Management help](https://docs.citrix.com/en-gb/citrix-endpoint-management/apps.html#add-a-public-app-store-app) (formerly XenMobile)
- [Microsoft Intune help](https://docs.microsoft.com/en-gb/mem/intune/apps/apps-add)

**Note:** Though other MDM providers might work with Tableau Mobile, they are not tested or supported by Tableau.

## Deploy the app with mobile application management

With mobile application management (MAM) systems, administrators control and update specific applications, leaving personal applications and data untouched.

To make Tableau Mobile available to users from your internal app catalog, follow the guidance from your MAM system and add the provider-specific apps listed below.

**The Tableau Mobile for Workspace ONE app is being retired.**

To give your users uninterrupted access to Tableau Mobile, ask them to download the default Tableau Mobile app, or deploy the Tableau Mobile for Microsoft Intune app. When the Tableau Mobile for Workspace ONE app is retired, it will be removed from the App Store. Users who have already installed the Tableau Mobile for Workspace ONE app will continue to have access to the app, but the functionality of the retired app isn’t guaranteed.

| System | Documentation | Apps |
| --- | --- | --- |
| BlackBerry UEM | [BlackBerry UEM help](https://docs.blackberry.com/en/endpoint-management/blackberry-uem/12_16/administration/managing-apps/adr1370355657809/adr1403620751156) | [Android app for BlackBerry](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.blackberry)  
[iOS app for BlackBerry](https://apps.apple.com/gb/app/tableau-mobile-for-blackberry/id1280214135) |
| Microsoft Intune | [Microsoft Intune help](https://docs.microsoft.com/en-gb/mem/intune/apps/apps-add) | [Android app for Intune](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp.Intune)  
[iOS app for Intune](https://apps.apple.com/gb/app/tableau-mobile-for-intune/id1500089067) |
| VMware Workspace ONE | [VMware Workspace ONE help](https://docs.vmware.com/en/VMware-Workspace-ONE-UEM/services/Application_Management/GUID-DeployPublicApps.html) | [iOS app for Workspace ONE](https://apps.apple.com/gb/app/tableau-mobile-workspace-one/id1367669730) |

If you use Tableau Mobile for BlackBerry or Tableau Mobile for Workspace ONE, encourage your users to download the latest version of the app. The legacy version (versions 19.225.1731 and earlier) is no longer supported.

**Disclaimer:** Detailed MDM and MAM guidance is beyond the scope of Tableau documentation and support. For further assistance, contact your MDM or MAM vendor.

## Set up Tableau Mobile for Intune with Microsoft Entra ID

As announced by Microsoft Intune, [Wrapped iOS apps and iOS apps using the Intune App SDK will require Azure AD app registration](https://learn.microsoft.com/en-gb/mem/intune/fundamentals/whats-new#wrapped-ios-apps-and-ios-apps-using-the-intune-app-sdk-will-require-azure-ad-app-registration). Tableau Mobile for Intune must be registered into your Microsoft Entra ID (formerly Azure Active Directory) environment by 31 March 2024. To accomplish this, your Microsoft Entra admin must consent on behalf of your organisation for Tableau Mobile for Intune to access APIs that communicate with Intune endpoints. These APIs allow Tableau Mobile for Intune to retrieve MAM policies. If you don’t grant consent, users won’t be able to access the Tableau Mobile for Intune app after 31 March 2024.

Both new and existing deployments of Tableau Mobile for Intune must complete the following procedure to grant consent.

1. Complete either Option A or Option B to grant consent.
    1. 1. As a Microsoft Entra admin, enter the following URL, replacing `{tenent_id}` with the ID for your organisation. This ID can be found in the Tenant Settings in your Microsoft Entra environment.
            
            `https://login.microsoftonline.com/{tenant_id}/adminconsent?client_id=898f300f-eef0-4d51-82df-f8e51b1c82a3`
            
            The `{client_id}` in the URL is the global application ID for Tableau Mobile for Intune: `898f300f-eef0-4d51-82df-f8e51b1c82a3`.
        2. ![Microsoft permissions-requested dialog](/tableau/current/en-gb/mobile/mobile-admin/en-gb/Img/intune_ad_consent.png)
            
            On the Permissions Requested screen, select Accept.
    2. 1. As a Microsoft Entra admin, download the [Tableau Mobile for Intune](https://apps.apple.com/gb/app/tableau-mobile-for-intune/id1500089067) app from the iOS app store.
        2. Sign in to the Tableau Mobile for Intune app.
        3. ![Microsoft permissions-requested dialog](/tableau/current/en-gb/mobile/mobile-admin/en-gb/Img/intune_app_consent.png)
            
            On the Permissions Requested screen, select Consent on behalf of your organisation, then select Accept.
2. In your Microsoft Entra admin centre, select Enterprise Applications > Tableau Mobile for Intune > Permissions. Ensure that consent is granted for both Microsoft Graph and Microsoft Mobile Application Management.
    
    ![Tableau Mobile for Intune Permissions](/tableau/current/en-gb/mobile/mobile-admin/en-gb/Img/intune_permissions.png)
    
    For more information about granting consent, see the following Microsoft Entra help articles:
    
    - [Grant tenant-wide admin consent to an application](https://learn.microsoft.com/en-gb/entra/identity/enterprise-apps/grant-admin-consent?pivots=portal)
    - [User and admin consent in Microsoft Entra ID](https://learn.microsoft.com/en-gb/entra/identity/enterprise-apps/user-admin-consent-overview)
3. Assign users and groups to the Tableau Mobile for Intune app, and ensure that the users you add have a valid Intune licence. Follow the instructions in the Microsoft Entra help article: [Manage users and groups assignment to an application](https://learn.microsoft.com/en-gb/entra/identity/enterprise-apps/assign-user-or-group-access-portal?pivots=portal).
4. To validate the Microsoft Entra ID registration, set the app config key `com.microsoft.intune.mam.IntuneMAMOnly.RequireAADRegistration` to `true`. For information about using app config keys, see [Customise Tableau Mobile with AppConfig](https://help.tableau.com/current/mobile/mobile-admin/en-gb/admin_mobile_ace.htm).
5. Assign an app protection policy to the Tableau Mobile for Intune app. When you assign the policy, under Public apps, select Tableau Mobile for Intune to target the specific app. For instructions on how to assign app protection policies, see the Microsoft Entra help article: [How to create and assign app protection policies](https://learn.microsoft.com/en-gb/mem/intune/apps/app-protection-policies).