---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b46cc20643cad9ecf31ef4f187d4609b33a58d4faa4eeadbb267bff3216a2153
title: MobileSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mobilesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199bf48a17bce55707d8df7caa7e65ddf96a79b57b360335977c62ff47712236
products:
  - Salesforce Platform
---
# MobileSettings

Represents an organization’s mobile settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

**note:** [MobileSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesettings.md) is no longer available in API versions 25.0 and 26.0.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

[MobileSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesettings.md) values are stored in a single file named `Mobile.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Mobile settings are available in API version 27.0 and later.

## Fields

### chatterMobile

- **Type:** ChatterMobileSettings
- **Required:** No
- **Version:** Removed in API version 46.0.
- **Description:** The settings for devices running Chatter mobile.

### dashboardMobile

- **Type:** [DashboardMobileSettings](#dashboardmobilesettings-type)
- **Required:** No
- **Description:** Deprecated. The settings for devices running the mobile dashboards app.

### enableImportContactFromDevice

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users can import contacts from their mobile device (`true`) or not (`false`).

### enableLightningOnMobile

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 48.0.
- **Description:** Indicates whether the org is enabled for the Salesforce mobile app. Available in API version 47.0 only.

### enableNewSalesforceMobileAppForTablet

- **Type:** boolean
- **Required:** No
- **Version:** Removed in API version 56.0.
- **Description:** Indicates whether the org is enabled for the Salesforce mobile app tablet experience.

### enableNewSalesforceMobileAppForTabletWideScreen

- **Type:** boolean
- **Required:** No
- **Version:** Available in API version 52.0 through 55.0.

Removed in API version 56.0.
- **Description:** Indicates whether the org is enabled for the Salesforce mobile app widescreen tablet experience.

### enableOfflineDraftsEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users can create, edit, and delete records while offline in the Salesforce mobile app (`true`) or not (`false`). The default value is `true`. This option isn’t available if `enableS1OfflinePref` is set to `false`.

### enablePopulateNameManuallyInToday

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the user’s name is shown on the Today page in the Salesforce mobile app (`true`) or not (`false`). The default value is `false`.

### enableS1EncryptedStoragePref2

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether the Salesforce mobile web uses secure and persistent browser caching to improve performance (`true`) or not (`false`). The default value is `true`.

### enableS1OfflinePref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether users can access records offline in the Salesforce mobile app (`true`) or not (`false`). This option is set to `true` the first time someone in your org installs one of the Salesforce downloadable apps.

However, offline access isn’t supported in all versions of the downloadable mobile apps. Users must have version 10.0 or later of the Salesforce for Android app or the Salesforce for iOS app. Offline access isn’t available for the Salesforce mobile web.

### touchMobile

- **Type:** TouchMobileSettings
- **Required:** No
- **Version:** Removed in API version 46.0.
- **Description:** The settings for devices running Salesforce Touch.

## ChatterMobileSettings Type

These fields are removed in API version 46.0. Represents your organization's Chatter Mobile settings.

### Fields

#### androidAuthorized

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Android devices are enabled for Chatter Mobile (`true`) or not (`false`).

#### blackBerryAuthorized

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Blackberry devices are enabled for Chatter Mobile (`true`) or not (`false`).

#### enableChatterMobile

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Chatter Mobile has been enabled for your organization (`true`) or not (`false`).

Setting this field to `true` enables you to set all the other ChatterMobile settings. If you change this setting from `true` to `false`, and also try to change any of the other ChatterMobile settings, your deployment fails with an error.

#### enablePushNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Chatter push notifications have been enabled for your organization (`true`) or not (`false`)

#### IPadAuthorized

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether iPad devices are enabled for Chatter Mobile (`true`) or not (`false`).

#### IPhoneAuthorized

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether iPhone devices are enabled for Chatter Mobile (`true`) or not (`false`).

#### sessionTimeout

- **Type:** MobileSessionTimeout (enumeration of type string)
- **Required:** No
- **Description:** The length of time after which users without activity are prompted to log out or continue working.
- **Possible values:**
  - **Never**
  - **OneMinute**
  - **FiveMinutes**
  - **TenMinutes**
  - **ThirtyMinutes**

## DashboardMobileSettings Type

These fields are deprecated. Represents your organization's Mobile Dashboards iPad app settings.

### Fields

#### enableDashboardIPadApp

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Mobile Dashboards iPad app has been enabled for your organization (`true`) or not (`false`).

## TouchMobileSettings Type

These fields are removed in API version 46.0. Salesforce Touch has been upgraded to the Salesforce mobile app.

### Fields

#### enableTouchAppIPad

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your organization has the Salesforce Touch downloadable app enabled (`true`) or not (`false`)

#### enableTouchBrowserIPad

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your organization has the Salesforce Touch mobile browser app enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

Here’s a sample `mobile.settings` metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
<MobileSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableImportContactFromDevice>true</enableImportContactFromDevice>
    <enableOfflineDraftsEnabled>true</enableOfflineDraftsEnabled>
    <enableS1EncryptedStoragePref2>true</enableS1EncryptedStoragePref2>
    <enableS1OfflinePref>true</enableS1OfflinePref>
</MobileSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

