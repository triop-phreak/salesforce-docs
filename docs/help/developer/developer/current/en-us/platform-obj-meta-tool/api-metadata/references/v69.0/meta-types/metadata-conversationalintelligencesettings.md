---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0d0b6a04620a1d9188e05450f05982428ae853141b1c56d8cbb63c3f09dc400
title: ConversationalIntelligenceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-conversationalintelligencesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-conversationalintelligencesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62c8362a3b9f7e56550268f240193eab8c2860c2562c2b0e374a2b0241ae080a
products:
  - Salesforce Platform
---

# ConversationalIntelligenceSettings

Represents the org's Einstein Conversation Insights settings, such as whether Einstein Conversation Insights is enabled. Einstein Conversation Insights lets you analyze your rep's call recordings, and gives you the insights you need to optimize every call.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

ConversationalIntelligenceSettings values are stored in the `ConversationalIntelligence.settings` file in the `settings` folder.

## Version

Introduced in API version 49.0.

## Fields

### enableCallCoaching

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether Einstein Conversation Insights is enabled (`true`) or not (`false`). The default value is `false`.

### enableCallCoachingZoom

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** Indicates whether Zoom video calls are enabled for Einstein Conversation Insights (`true`) or not (`false`). The default value is `false`.

### enableCallExplorer

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether Call Explorer is enabled (`true`) or not (`false`). The default value is `false`.

### enableCallSummarization

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 59.0
- **Description:** Indicates whether Call Summary is enabled (`true`) or not (`false`). The default value is `false`.

### enableConversationMining

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Einstein Conversation Mining is enabled (`true`) or not (`false`). The default value is `false`.

### enableDiarizationPref

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether optimal speaker separation is enabled (`true`) or not (`false`). The default value is `false`.

### enableECICallScoring

- **Type:** boolean
- **Required:** No

### enableECIOOTBFlows

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether the out-of-the-box (OOTB) flow templates for Einstein Conversation Insights are enabled (`true`) or not (`false`). The default value is `false`.

### enableGenECI

- **Type:** boolean
- **Required:** No

### enableGenerativeConvInsights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether Generative Conversation Insights is enabled (`true`) or not (`false`). The default value is `false`.

### enableManualUpload

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether Video Call Upload is enabled (`true`) or not (`false`). The default value is `false`.

### enableOpptyMatching

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether voice and video calls are related to opportunities automatically (`true`) or not (`false`). The default value is `false`.

### enableRealtimeInsights

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether Realtime Insights is enabled (`true`) or not (`false`). The default value is `false`.

### enableUnifiedActivities

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates whether Activity 360 Reporting is enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a ConversationalIntelligenceSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConversationalIntelligenceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableCallCoaching>true</enableCallCoaching>
</ConversationalIntelligenceSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>ConversationalIntelligence</members>
		<name>Settings</name>
	</types>
	<version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

