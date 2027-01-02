---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da46639e7fc2b471eacfe714f5381bca51cf709a5d124cb41f11c09b53f254f9
title: NotificationsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-notificationssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-notificationssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9976372697d20052ca01b6851c1f4ae8a6cfa7dd5641ec918326ca22f194823
products:
  - Salesforce Platform
---
# NotificationsSettings

Represents an organization’s mobile settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

NotificationsSettings values are stored in a single file named `Notifications.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Mobile settings are available in API version 46.0 and later.

## Fields

### enableActvityReminderBrowserNotifs

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### enableMobileAppPushNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether mobile push notifications are enabled.

### enableNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether notifications are enabled.

## Declarative Metadata Sample Definition

This is a sample `notifications.settings` metadata file.

```
<NotificationsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableMobileAppPushNotifications>true</enableMobileAppPushNotifications>
    <enableNotifications>true</enableNotifications>
</NotificationsSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

