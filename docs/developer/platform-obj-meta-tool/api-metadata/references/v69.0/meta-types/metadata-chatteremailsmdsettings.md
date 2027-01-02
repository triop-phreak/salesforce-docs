---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64660fa50574c1070805d9ca831e0f1f64cd60a5771d8f25eb01c6adc7a86d3d
title: ChatterEmailsMDSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-chatteremailsmdsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-chatteremailsmdsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f04b908fb9d621806e85795de7a799afeff8c25ac4566c192fc5e358843b69e9
products:
  - Salesforce Platform
---

# ChatterEmailsMDSettings

Represents an org’s settings for Chatter email when Chatter is enabled.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The ChatterEmailsMDSettings component appears in the `ChatterEmailsMD.settings` file, and is stored in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableChatterDigestEmailsApiOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Chatter digests can be sent via the API, rather than according to the regular schedule, for your org (`true`) or not (`false`).

### enableChatterEmailAttachment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether attachments can be included on posts to chatter feeds via email replies (`true`) or not (`false`).

### enableCollaborationEmail

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether collaboration email notifications can be sent (`true`) or not (`false`).

### enableDisplayAppDownloadBadges

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether iOS and Android app download badges display in Chatter notifications (`true`) or not (`false`).

### enableEmailReplyToChatter

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can reply to chatter notifications through an email response (`true`) or not (`false`).

### enableEmailToChatter

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can post to chatter feeds via email (`true`) or not (`false`).

### noQnOwnNotifyOnCaseCmt

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user is notified when a question is posted on their case comment (`false`) or not (`true`).

### noQnOwnNotifyOnRep

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user is notified when a reply is posted on their question (`false`) or not `true`.

### noQnSubNotifyOnBestR

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user is notified when a best reply is selected on a question they follow (`false`) or not (`true`).

### noQnSubNotifyOnRep

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a user is notified when a reply is posted on a question they follow (`false`) or not (`true`).

## Declarative Metadata Sample Definition

The following is an example of a `chatteremailmd.settings` metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
<ChatterEmailsMDSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableChatterDigestEmailsApiOnly>false</enableChatterDigestEmailsApiOnly>
    <enableChatterEmailAttachment>false</enableChatterEmailAttachment>
    <enableCollaborationEmail>true</enableCollaborationEmail>
    <enableDisplayAppDownloadBadges>true</enableDisplayAppDownloadBadges>
    <enableEmailReplyToChatter>false</enableEmailReplyToChatter>
    <enableEmailToChatter>true</enableEmailToChatter>
    <noQnOwnNotifyOnCaseCmt>false</noQnOwnNotifyOnCaseCmt>
    <noQnOwnNotifyOnRep>false</noQnOwnNotifyOnRep>
    <noQnSubNotifyOnBestR>false</noQnSubNotifyOnBestR>
    <noQnSubNotifyOnRep>false</noQnSubNotifyOnRep>

</ChatterEmailsMDSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

