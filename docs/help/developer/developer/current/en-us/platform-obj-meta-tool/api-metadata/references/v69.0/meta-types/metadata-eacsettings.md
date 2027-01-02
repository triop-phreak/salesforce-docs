---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6dc9987194ed077f2a8190030468d4228768bac76208d8debeae92b89093ffff
title: EACSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-eacsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-eacsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d9216b80344df0545ec3ed70c4fb82daba140b96d040479c1d46feb0dcdff26
products:
  - Salesforce Platform
---

# EACSettings

Represents the Einstein Activity Capture metadata type. Use Einstein Activity Capture to add emails and events from your Microsoft or Google account to the activity timeline of related Salesforce records. Automatically sync contact and event data between your Microsoft or Google account and Salesforce.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`EACSettings` components have the suffix `EAC` and are stored in the `Settings` folder.

## Version

`EACSettings` components are available in API version 48.0 and later.

## Fields

### addRcCompToFlexiPages

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the Recommended Connections component is automatically added (`true`) to standard contact, lead, and person account Lightning record pages or not (`false`).

Default value is `false`.

### autoContactCreationPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Automatic Contact Creation is enabled (`true`) or not (`false`).

Default value is `false`.

### autoContactEnrichmentPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Automatic Contact Enhancements is enabled (`true`) or not (`false`).

Default value is `false`.

### automatedEmailFilter

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether the setting to prevent automated emails from being shared is on (`true`) or not (`false`).

### autoPopulateGoogleMeetLinks

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the details to join with Google Meet are added (`true`) to the Google version of the event or not (`false`) when sales reps create events in Salesforce. The Google Meet details don’t sync back to Salesforce.

Default value is `false`.

### dSThresholdNotification

- **Type:** boolean
- **Required:** No

### enableActivityAnalyticsPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the Activities dashboard is enabled (`true`) or not (`false`).

For orgs that enable Einstein Activity Capture after the Summer ‘21 release, the default value is `false`.

### enableActivityCapture

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Activity Capture is enabled (`true`) or not (`false`). `provisionProductivityFeatures` must be `true` to use this feature. To ensure that your org's requirements for handling sensitive data are met, see [Einstein Activity Capture Considerations](https://help.salesforce.com/s/articleView?id=sales.aac_setup_things_to_know.htm&type=5).

Default value is `false`.

### enableActivityMetrics

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Activity Metrics are enabled (`true`) or not (`false`). `enableActivityCapture` must be `true` to use this feature. Before enabling this feature, see [Considerations for Using Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics_considerations.htm&type=5).

Default value is `false`.

### enableActivitySyncEngine

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether combined sync and capture is enabled for events, contacts, and emails (`true`) or not (`false`).

Default value is `false`.

### enableEACForEveryonePref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users who have the `enableActivityCapture` set to `false` can still see emails and events in their Salesforce timeline (`true`) or not (`false`).

Default value is `true`.

### enableEnforceEacSharingPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether new Einstein Activity Capture users are required to keep their activity sharing setting as Don’t Share (`true`) or not (`false`). Users can still share individual emails and events, and respond to sharing requests from other users.

### enableInboxActivitySharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default activity sharing for new users is set to `Everyone` (`true`) or not (`false`).

For example, if `enableInboxActivitySharing` is `true`, then new Einstein Activity Capture users have their activity sharing set to `Everyone` by default. This setting does not affect the activity sharing setting of existing users.

Default value is `true`.

### enableInsightsInTimeline

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Email Insights is enabled (`true`) or not (`false`).

Default value is `true`.

### enableInsightsInTimelineEacStd

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Email Insights is enabled for users with an Einstein Activity Capture Standard permission set (`true`) or not (`false`). For more information, see "Turn On Einstein Email Insights" in Salesforce Help.

Default value is `false`.

### enableUnifiedActivitiesPref

- **Type:** boolean
- **Required:** No

### provisionProductivityFeatures

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your org is ready for productivity features to be enabled (`true`) or not (`false`).

Default value is `false`.

### relationshipGraphPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Buyer Relationship Map is enabled (`true`) or not (`false`).

Default value is `true`.

### s2XSvcAccEmail

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether a warning email has be sent to the customer if they're using Service Account OAuth on Exchange Online (`true`) or not (`false`).

Default value is `false`.

### salesforceEventsOnlyPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the activity timeline shows only events that are Salesforce records (`true`) or not (`false`). For more information, see [Guidelines for Using Events with Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_event_considerations.htm&type=5)

Available in API version 53.0 and later.

### sensitiveEmailFilter

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 54.0
- **Description:** Indicates whether the setting to prevent sensitive emails from being shared is on (`true`) or not (`false`).

### showEACCalendarPref

- **Type:** boolean
- **Required:** No

### syncEmailToCoreActivity

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether Sync Email as Salesforce Activity is turned on (`true`) or not (`false`).

### syncInternalEvents

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether internal events sync between the connected account and Salesforce (`true`) or not (`false`). Events are internal when all attendees are part of the internal domain.

## Declarative Metadata Sample Definition

The following is an example of the EAC.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<EACSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableActivityCapture>true</enableActivityCapture>
	<enableActivityMetrics>true</enableActivityMetrics>
	<enableActivitySyncEngine>true</enableActivitySyncEngine>
	<enableEACForEveryonePref>true</enableEACForEveryonePref>
	<enableInboxActivitySharing>true</enableInboxActivitySharing>
	<enableInsightsInTimeline>true</enableInsightsInTimeline>
	<enableInsightsInTimelineEacStd>true</enableInsightsInTimelineEacStd>
	<provisionProductivityFeatures>true</provisionProductivityFeatures>
</EACSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the EAC settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>EAC</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

