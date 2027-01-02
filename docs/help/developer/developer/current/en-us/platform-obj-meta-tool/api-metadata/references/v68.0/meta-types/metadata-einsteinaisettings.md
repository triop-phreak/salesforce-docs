---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0109810ca28d8cee21ec5ea79876f0cf03a670cc4bfe64f1e4580925b3e383d6
title: EinsteinAISettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-einsteinaisettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-einsteinaisettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3b9a7d281168d6171922fc2db06c33202ee38b88887aa3a554a15815e1c880b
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

