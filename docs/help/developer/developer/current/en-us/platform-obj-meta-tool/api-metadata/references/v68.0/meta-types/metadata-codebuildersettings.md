---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44ba85456f6fad332a70090229dbe8dbbe792f960f8ff82fb1c17786fc291e0d
title: CodeBuilderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-codebuildersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-codebuildersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de25e5472e8584759be85d779020cc6245b7b61b3ba77eda2cbf953fa90af1f0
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

