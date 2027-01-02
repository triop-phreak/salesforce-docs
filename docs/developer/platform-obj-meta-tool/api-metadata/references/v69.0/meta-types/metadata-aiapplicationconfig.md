---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab5d9dbf0f85a160c1259b0f5c1d125ea226877622795b4ab4a6032316cbe2ce
title: AIApplicationConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aiapplicationconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiapplicationconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b9d6366ebcc4eedde7d91f1b43200b17087838a66bc4bedb2ad4266ff0f1a5
products:
  - Salesforce Platform
---

# AIApplicationConfig

Additional prediction information related to an AI application.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AIApplicationConfig components have the suffix `.aiapplicationconfig` and are stored in the `aiApplicationConfigs` folder.

## Version

Introduced in API version 50.0.

## Fields

### aiApplicationDeveloperName

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 51.0
- **Description:** Required. Represents the AIApplication to which AIApplicationConfig belongs. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### applicationId

- **Type:** string
- **Required:** No
- **Description:** Required. The ID of the parent AI application.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Represents the name of the application config. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### insightReasonEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Required. When `true`, generates the predictors, or field values, that were used to generate the prediction value.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** Required. Label that identifies the AI application configuration throughout the Salesforce user interface.

### rank

- **Type:** int
- **Required:** No
- **Description:** Required. Reserved for future use.

### scoringMode

- **Type:** AIScoringMode (enumeration of type string)
- **Required:** No
- **Description:** Required. Frequency with which the prediction scores are written back.
- **Possible values:**
  - **Batch**
  - **OnDemand**
  - **Streaming**

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

