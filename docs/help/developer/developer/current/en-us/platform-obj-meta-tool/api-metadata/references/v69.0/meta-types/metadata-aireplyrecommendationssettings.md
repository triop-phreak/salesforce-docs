---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422d5ac38de8decd420e2212f98213d1611b220c705a74a4bdea68166a0516cb
title: AIReplyRecommendationsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aireplyrecommendationssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aireplyrecommendationssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07e4e7666d205f20384f84c4cb5e7691e039251b5fabfbf8fdf98c26c486ac54
products:
  - Salesforce Platform
---

# AIReplyRecommendationsSettings

Represents the metadata used to manage settings for Einstein Reply Recommendations.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Einstein Reply Recommendations settings are stored in a single file named `aireplyrecommendations.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 49.0.

## Fields

### enableAIReplyRecommendations

- **Type:** boolean
- **Required:** No
- **Description:** If `true` (default), Einstein Reply Recommendations is enabled. If `false`, it is disabled.

### enableGenReplyRecommendations

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** If `true` (default), Einstein Service Replies is enabled. If `false`, it is disabled.

### enableMultiIntentForSR

- **Type:** boolean
- **Required:** No

### enableProactiveServiceReplies

- **Type:** boolean
- **Required:** No

### enableServiceEinsteinGPTEmailGen

- **Type:** boolean
- **Required:** No

### enableServiceEinsteinGPTGrounding

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** If `true` (default), Service AI Grounding is enabled. If `false`, it is disabled.

### enableServiceRepliesAutoTranslate

- **Type:** boolean
- **Required:** No

### enableServiceRepliesCapabilityForSA

- **Type:** boolean
- **Required:** No

### enableServiceRepliesPause

- **Type:** boolean
- **Required:** No

### enableServiceRepliesVoiceForSA

- **Type:** boolean
- **Required:** No

### hideSRPostButton

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example aireplyrecommendations.settings metadata file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AIReplyRecommendationsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAIReplyRecommendations>true</enableAIReplyRecommendations>
</AIReplyRecommendationsSettings>
```

## Example Package Manifest

The following is an example package.xml manifest that references the AIReplyRecommendationsSettings definitions:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>AIReplyRecommendations</members>
 <name>Settings</name>
	</types>
	<version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Copyright

Rights of ALBERT EINSTEIN are used with permission of The Hebrew University of Jerusalem. Represented exclusively by Greenlight.

