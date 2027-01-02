---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7927f87b95e007b5d13339ac8f1e4e7a23c4e9d5268445c391fd9b16b6b3d5fd
title: MeetingsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-meetingssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-meetingssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0748c966db8f8817714f2b51cb4d05d073a3540b817f6ee80dd9d85d76917ce
products:
  - Salesforce Platform
---
# MeetingsSettings

Represents the settings to enable Salesforce Meetings and the integration with Zoom video conferencing.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 51.0.

## File Suffix and Directory Location

MeetingsSettings components are stored in the **settings** directory. Files use the **.settings** file extension.

## Special Access Rules

The MeetingsSettings type isn’t available in scratch orgs.

## Fields

### enableSalesforceMeetings

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Salesforce Meetings feature is enabled (`true`) or not (`false`). When set to `true`, Salesforce admins can assign the Salesforce Meetings user permission to grant users access to the Meeting Digest and other Salesforce Meetings features. The default value is `false`.

### enableSalesforceMeetingsSyncCheck

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your company uses an activity sync solution (`true`) or hasn’t made that indication (`false`). Indicating your company uses an activity solution such as Einstein Activity Capture is required to enable Salesforce Meetings. The default value is `false`.

### enableZoomVideoConference

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can connect their company Zoom accounts to Salesforce (`true`) or not (`false`). When set to `true`, Zoom can be added as a recording in Einstein Conversation Insights. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a MeetingsSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MeetingsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
        <enableSalesforceMeetings>true</enableSalesforceMeetings>
        <enableSalesforceMeetingsSyncCheck>true</enableSalesforceMeetingsSyncCheck>
        <enableZoomVideoConference>false</enableZoomVideoConference>
</MeetingsSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MeetingsSettings</members>
        <name>Settings</name>
    </types>
    <version>51.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

