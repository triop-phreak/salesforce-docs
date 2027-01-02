---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa106ce31011076d67e5edb68fe4c90dd5d1ebf6225ee14cd7e6b7738b736db
title: LiveAgentSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-liveagentsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-liveagentsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fbedd04d5e8b227971de26cfca36e51a1529addfcc043b71001adaec7b121da
products:
  - Salesforce Platform
---
# LiveAgentSettings

Represents an organization’s Chat settings, such as whether Chat is enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LiveAgentSettings values are stored in the `LiveAgent.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Version

Introduced in API version 28.0.

## Fields

### enableChatFindOrCreateEnable

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the `findOrCreate` method of the Chat API is enabled for agents (`true`) or not (`false`).

### enableLiveAgent

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Chat is enabled (`true`) or not (`false`).

### enableQuickTextEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Quick Text is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

This is a sample Chat settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<LiveAgentSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableLiveAgent>true</enableLiveAgent>
</LiveAgentSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

