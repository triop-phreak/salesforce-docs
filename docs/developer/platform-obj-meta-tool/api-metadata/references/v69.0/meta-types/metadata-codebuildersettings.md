---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91de3d9d5ca27698fcda9a7a0809dc1ba0ef4ef85a09e45e21c25b6547e69537
title: CodeBuilderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-codebuildersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-codebuildersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 260de02e361187b7aeff069be07d5eef4ce8a2dc2ac5e5fee69401f088779c3f
products:
  - Salesforce Platform
---

# CodeBuilderSettings

Represents Code Builder settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CodeBuilderSettings values are stored in the `CodeBuilder.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

`CodeBuilderSettings` is available in API versions 58.0 and later.

## Fields

### enableCodeBuilder

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Code Builder is enabled (true) or not (false). When enabled, you can install and use the generally available (GA) Code Builder package in the org.

### enableCodeBuilderTrustedIP

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of the `CodeBuilder.settings` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<CodeBuilderSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableCodeBuilder>true</enableCodeBuilder>
</CodeBuilderSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

