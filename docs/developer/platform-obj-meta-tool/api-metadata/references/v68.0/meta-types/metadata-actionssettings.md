---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d1991bf779a821db98b2c525c09ee36695e9a9306ea216d58042b29d8081ffe
title: ActionsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-actionssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86cde7d554280062729ff6a168116d1a2fd6036300b928d1cc23274570aac995
products:
  - Salesforce Platform
---
# ActionsSettings

Represents an org’s actions settings for default quick actions, multi-dimensional publisher, and third-party actions.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ActionsSettings values are stored in the `Actions.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Components are available in API version 47.0 and later.

## Fields

### enableDefaultQuickActionsOn

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether default quick actions are created in the org (`true`, the default setting) or not (`false`).

### enableDynamicActionsMobileStdObj

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Dynamic Actions on Mobile is enabled (`true`) or not (`false`, the default setting).

### enableMdpEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multi-dimensional publisher is enabled (`true`, the default setting) or not (`false`).

### enableOfflineWebLinks

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a button or link is available offline (`true`), or if it's only available online (`false`, the default setting).

### enableThirdPartyActions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether third-party actions are displayed in the multi-dimensional publisher (`true`) or not (`false`, the default setting).

## Declarative Metadata Sample Definition

The following is an example of an ActionsSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ActionsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<DefaultQuickActionsOn>true</DefaultQuickActionsOn>
	<MdpEnabled>true</MdpEnabled>
	<ThirdPartyActions>true</ThirdPartyActions>
</ActionsSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

