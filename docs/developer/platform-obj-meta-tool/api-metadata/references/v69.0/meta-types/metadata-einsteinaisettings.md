---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b648d54939293cc34343b18cbb63a541cc696d27913bd7ba2c2576364b7b587d
title: EinsteinAISettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-einsteinaisettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-einsteinaisettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56199c47f5fe2f40efef0c4b2b206500b7ba8a9dd5bde0c2b8c786ff630cfe65
products:
  - Salesforce Platform
---

# EinsteinAISettings

Represents Einstein AI settings, including AI feedback integration with and PII masking for AI trust features.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the "Settings" name. See Settings for more details.

## File Suffix and Directory Location

`EinsteinAISettings` values are stored in the `EinsteinAISettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 60.0.

Individual fields may have specific minimum API version requirements as noted in the field descriptions.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### enableAIFeedbackWithDC

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether AI feedback integration with is enabled (`true`) or not (`false`).

### enableTrustPIIMasking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether PII (Personally Identifiable Information) masking for AI trust features is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of an EinsteinAISettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EinsteinAISettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAIFeedbackWithDC>true</enableAIFeedbackWithDC>
    <enableTrustPIIMasking>true</enableTrustPIIMasking>
</EinsteinAISettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>EinsteinAI</members>
        <name>Settings</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn't apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

