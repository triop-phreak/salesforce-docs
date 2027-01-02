---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d661296ce069bff2b72f590fc2c368c2c77792998e0ba109fb3a7da9cb6eb03a
title: VoiceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-voicesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-voicesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fea1f00fb5e5e3bde39166b9f767f7f9a30fe38b3fc685be7a39e37b5ce60623
products:
  - Salesforce Platform
---
# VoiceSettings

Represents an org’s Sales Dialer settings, such as call recording, conferencing, and voicemail.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

VoiceSettings values are stored in the `Voice.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableCallDisposition

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether call disposition is enabled (`true`) or not (`false`). With call disposition, also called Call Result, sales reps can track whether a call was connected and how it went.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableConsentReminder

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the consent reminder is enabled (`true`) or not (`false`). With the consent reminder, prior to recording a call, users see a prompt reminding them not to record phone calls without consent.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableDefaultRecording

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether the default recording is enabled (`true`) or not (`false`). With default recording, sales reps can record calls automatically in the Sales Dialer.

Default value is `false`.

### enableVoiceCallList

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Call List is enabled (`true`) or not (`false`). Sales reps can use call list to keep a running list of the calls they want to make.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableVoiceCallRecording

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Call Recording is enabled (`true`) or not (`false`). Sales reps can record important calls directly from the call panel in Sales Dialer.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableVoiceCoaching

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Call Monitoring is enabled (`true`) or not (`false`). Using the Monitor tab in the call panel, managers can listen to the calls of their sales reps for personalized coaching.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableVoiceConferencing

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for future use.

### enableVoiceLocalPresence

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Local Presence is enabled (`true`) or not (`false`). Local Presence displays phone numbers with the same area code as the prospects your reps are calling, so more calls are answered.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableVoiceMail

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether voicemail is enabled (`true`) or not (`false`). Sales reps can receive and store up to 20 personal voicemail messages in Salesforce.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

### enableVoiceMailDrop

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Voicemail Drop is enabled (`true`) or not (`false`). Sales reps can “drop” (or send) prerecorded messages to recipients’ voicemail boxes.

Default value is `false`. To use this feature, enable Dialer in Lightning Experience.

## Declarative Metadata Sample Definition

The following is an example of the package file.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
    </types>
    <version>28.0</version>
</Package>
```

The package file references the following Voice.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<VoiceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCallDisposition>true</enableCallDisposition>
    <enableVoiceCallList>true</enableVoiceCallList>
    <enableVoiceCallRecording>true</enableVoiceCallRecording>
    <enableVoiceCoaching>true</enableVoiceCoaching>
    <enableVoiceConferencing>true</enableVoiceConferencing>
    <enableVoiceLocalPresence>true</enableVoiceLocalPresence>
    <enableVoiceMail>true</enableVoiceMail>
    <enableVoiceMailDrop>true</enableVoiceMailDrop>
</VoiceSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

