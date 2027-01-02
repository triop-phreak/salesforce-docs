---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6367acbd7a5745b36198e30f1b26118b9d49306fedb1151a5eb6b5776823892
title: PredictionBuilderSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-predictionbuildersettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-predictionbuildersettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 157ee5196295c9db3faa921f00c601901d89cf951d61aa7de8731e873500e3b5
products:
  - Salesforce Platform
---
# PredictionBuilderSettings

Represents the settings that determine how a user can interact with Einstein Prediction Builder.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PredictionBuilderSettings values are stored in the PredictionBuilder.settings file in the settings directory. The .settings files are different from other named components in that each settings component has only one settings file.

## Version

Introduced in API version 47.0.

## Special Access Rules

This type is available only if the CRM Analytics Plus or Einstein Predictions license is enabled in your org.

## Fields

### enablePredictionBuilder

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Prediction Builder is enabled (`true`) or not (`false`).

### isPredictionBuilderStarted

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to display the predictions list view to the user (`true`) or not (`false`).

## Declarative Metadata Sample Definition

This is a sample Prediction Builder settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<PredictionBuilderSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <isPredictionBuilderStarted>false</isPredictionBuilderStarted>
    <enablePredictionBuilder>false</enablePredictionBuilder>
</PredictionBuilderSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

