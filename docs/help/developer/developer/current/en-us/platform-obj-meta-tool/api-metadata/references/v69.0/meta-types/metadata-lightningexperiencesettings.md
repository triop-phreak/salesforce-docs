---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5fb646624858246d5676d7f807b240b545b7024a8f25e9107b556b1b8094d92
title: LightningExperienceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningexperiencesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningexperiencesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57ae6ebabba5c4a3d1a791ae5efc9a728f7d571c260ddda0ccfef41f4e8fa459
products:
  - Salesforce Platform
---
# LightningExperienceSettings

Represents the settings that modify an org’s Lightning Experience configuration.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

A LightningExperienceSettings component has the suffix `.settings` and is stored in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### activeThemeName

- **Type:** string
- **Required:** No
- **Description:** If specified, indicates the API name of the custom [LightningExperienceTheme](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningexperiencetheme.md) that’s currently active in the org. If the field isn’t specified, then the org uses one of the built-in themes that Salesforce provides. Custom themes are available in API version 48.0 and later.

### enableAccessCheckCrucPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableApiUserLtngOutAccessPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 48.0 and later because the feature is no longer available.
- **Description:** This field corresponds to the API Only Users Can Access Only Salesforce APIs critical update, which was enforced in Spring ’20. If a user has the API Only User permission, they can access Salesforce only via APIs, regardless of their other permissions. This restriction already applied to other Salesforce features, but the critical update enforced the restriction in Lightning Out also.

### enableAuraBoxcarReductionPref

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, dynamic boxcar optimization for the Aura framework is disabled. With dynamic boxcar optimization, a limited number of server-side Aura actions are grouped in a single network request, which improves the performance of Lightning components and apps. For more information, see [Boxcar Grouping and Optimization](https://developer.salesforce.com/docs/atlas.en-us.258.0.lightning.meta/lightning/controllers_server_actions_boxcar_dynamic.htm) in the Lightning Aura Components Developer Guide.

The default value is `false`.

### enableAuraCDNPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Lightning Experience and other apps use a content delivery network (CDN) to serve the static content for Lightning Component framework. A CDN generally speeds up page load time, but it also changes the source domain that serves the files. If your company has IP range restrictions for content served from Salesforce, test thoroughly before enabling this setting. The default is `true`.

### enableAuraDepAccessChksCRUCPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 51.0 and later because the feature is no longer available.
- **Description:** 

### enableAuraSecStaticResCRUCPref

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 68.0 and later because the Enable Secure Static Resources for Lightning Components release update was cancelled.
- **Description:** In Summer ’26 and later, all static resources are served automatically from the `lightning` domain, regardless of the API version.

### enableDeferRenderingWorkspacePage

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether the “Defer loading inactive console workspace pages” setting is enabled (`true`) or not (`false`). The default value is `true`. See [Defer Loading Inactive Lightning Console Workspace Pages](https://help.salesforce.com/s/articleView?id=service.console_lex_defer_loading_inactive_pages.htm&type=5) in Salesforce Help.

### enableErrorExperienceEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

### enableFeedbackInMobile

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can send feedback to Salesforce from the mobile app. The default is `false`.

### enableGoogleSheetsForSfdcEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Reserved. Do not use.

### enableHideOpenInQuip

- **Type:** boolean
- **Required:** No

### enableIE11DeprecationMsgHidden

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableIE11LEXCrucPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableInAppLearning

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether Learning Paths is enabled (`true`) or not (`false`). The default is `true`. If `false`, you can’t assign learning items to users, and users can’t view assigned learning items in the Guidance Center or access Learning Home. See [Learning Paths](https://help.salesforce.com/s/articleView?id=platform.customhelp_lex_learning_intro.htm&type=5) in Salesforce Help.

### enableInAppTooltips

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users see onboarding tips in the mobile app. The default is `false`.

### enableLexEndUsersNoSwitching

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce Classic is turned off for your org (`true`) or not (`false`). Removes the Switcher for all users in the org. The default is `false`. See [Turn Off Salesforce Classic for Your Org](https://help.salesforce.com/articleView?id=lex_turn_off_classic.htm) in Salesforce Help. This field is similar to `enableUsersAreLightningOnly`. If either field is set to `true`, users are blocked from switching to Salesforce Classic.

### enableLEXExtensionComponentCustomization

- **Type:** boolean
- **Required:** No

### enableLEXExtensionDarkMode

- **Type:** boolean
- **Required:** No

### enableLEXExtensionInlineEditModifier

- **Type:** boolean
- **Required:** No

### enableLEXExtensionLinkGrabber

- **Type:** boolean
- **Required:** No

### enableLEXExtensionRelatedLists

- **Type:** boolean
- **Required:** No

### enableLEXExtensionRequiredFields

- **Type:** boolean
- **Required:** No

### enableLEXExtensionTrailhead

- **Type:** boolean
- **Required:** No

### enableLEXOnIpadEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Lightning Experience is turned on for iPad Browsers (`true`) or not (`false`). The default is `false`. See [Give Users Access to Lightning Experience on iPad Browsers (Beta)](https://help.salesforce.com/articleView?id=lex_ipad_browser_enable.htm) in Salesforce Help.

### enableLightningCdnAllAppsPref

- **Type:** boolean
- **Required:** No

### enableLightningDomainSidCHIPS

- **Type:** boolean
- **Required:** No

### enableLightningPreviewPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether Local Dev is turned on for your org (`true`) or not (`false`). The default value is `false`. See [Preview Components with Local Dev](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-test-components.html) in Salesforce Developers.

### enableNavPersonalizationOptOut

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users are blocked from personalizing the Lightning Experience navigation bar (`true`) or not (`false`). The default is `false` (that is, users can personalize the navigation bar by default). Salesforce recommends disabling personalization at the app level, not the org level. See [Configure User Interface Settings](https://help.salesforce.com/articleView?id=customize_ui_settings.htm) in Salesforce Help.

### enableNoBackgroundNavigations

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether consecutive API navigation calls in Visualforce pages are allowed (`false`) or blocked (`true`). The default is `false`.

### enableQuip

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether Quip is available for your org.

### enableRemoveThemeBrandBanner

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableS1BannerPref

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableS1BrowserEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all users can access the Salesforce mobile web view from a supported mobile browser (`true`) or not (`false`). If `false`, then users must access the Salesforce mobile full site view from a mobile browser. Full site view doesn’t have the full functionality of mobile web view. Salesforce Classic and Lightning Experience aren’t supported on mobile browsers.

### enableS1DesktopEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Lightning Experience is turned on in the org (`true`) or not (`false`). After it’s enabled, this setting can’t be disabled via the user interface or the API. See [Turn on Lightning Experience for Your Org](https://help.salesforce.com/articleView?id=lex_enable_turn_on.htm) in Salesforce Help.

### enableS1UiLoggingEnabled

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableSalesforceNext

- **Type:** boolean
- **Required:** No

### enableSidToken3rdPartyAuraApp

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### enableSkypeChatEnabled

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 50.0 and later because the feature is no longer available.
- **Description:** 

### enableSparkAllUsers

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 50.0 and later because the feature is no longer available.
- **Description:** 

### enableSparkConversationEnabled

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 50.0 and later because the feature is no longer available.
- **Description:** 

### enableSplitViewOnStandard

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 52.0 and later because the feature is no longer available.
- **Description:** 

### enableStackedModalManagerEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether the Enable LWC Stacked Modals release update is enabled (`true`) or not (`false`). For orgs created before Summer ’24, the default value is `false`. For orgs created in Summer ’24 and later, the default value is `true`.

### enableTryLightningOptOut

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Try Lightning Experience Now prompt is hidden from users (`true`) or not (`false`). The default is `false`. See [Try Lightning Experience Now Prompt](https://help.salesforce.com/articleView?id=lex_encourage_work_try_lex.htm) in Salesforce Help.

### enableUsersAreLightningOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce Classic is turned off for your org (`true`) or not (`false`). Removes the Switcher for all users in the org. The default is `false`. This field is similar to `enableLexEndUsersNoSwitching`. If either field is set to `true`, users are blocked from switching to Salesforce Classic.

### enableUseS1AlohaDesktop

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 47.0 and later because the feature is no longer available.
- **Description:** 

### enableWebexAllUsers

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 50.0 and later because the feature is no longer available.
- **Description:** 

### enableWebExEnabled

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 50.0 and later because the feature is no longer available.
- **Description:** 

### isLEXExtensionComponentCustomizationOff

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether all users can enable the Lightning Extension Component Customization feature. If `false`, the feature is disabled for all users, even users who had it enabled. See [Try New Features with the Lightning Extension for Chrome](https://help.salesforce.com/articleView?id=lex_lightning_extension.htm&type=5).

### isLEXExtensionDarkModeOff

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether all users can enable the Lightning Extension Dark Mode feature. If `false`, the feature is disabled for all users, even users who had it enabled.

### isLEXExtensionLinkGrabberOff

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether all users can enable the Lightning Extension Link Grabber feature. If `false`, the feature is disabled for all users, even users who had it enabled.

### isLEXExtensionOff

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether all users can enable the Lightning Extension for your org. If `false`, your users can’t enable the Lightning Extension, even if they already have it installed.

## Declarative Metadata Sample Definition

The following is an example of a LightningExperienceSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningExperienceSettings xmlns="http://soap.sforce.com/2006/04/metadata">

    <enableAuraCDNPref>true</enableAuraCDNPref>
    <enableFeedbackInMobile>true</enableFeedbackInMobile>
    <enableInAppTooltips>true</enableInAppTooltips>
    <enableLEXOnIpadEnabled>true</enableLEXOnIpadEnabled>
    <enableLexEndUsersNoSwitching>true</enableLexEndUsersNoSwitching>
    <enableNavPersonalizationOptOut>true</enableNavPersonalizationOptOut>
    <enableS1BrowserEnabled>false</enableS1BrowserEnabled>
    <enableS1DesktopEnabled>true</enableS1DesktopEnabled>
    <enableTryLightningOptOut>true</enableTryLightningOptOut>
    <enableUsersAreLightningOnly>true</enableUsersAreLightningOnly>
</LightningExperienceSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>LightningExperience</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

