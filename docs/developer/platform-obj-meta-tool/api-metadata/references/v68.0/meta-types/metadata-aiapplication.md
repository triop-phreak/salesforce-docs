---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 073171e06b45bb393abd3cdd7da0218ee62efd26cd7a97a2d8bdd92873b2372f
title: AIApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-aiapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aiapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27594a53a3cdae62f8e1c890bfb433f6a10e044619619e400719b32a852eb0d2
products:
  - Salesforce Platform
---
# AIApplication

Represents an instance of an AI application. For example, Einstein Prediction Builder.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AIApplication components have the suffix `.ai` and are stored in the `aiApplications` folder.

## Version

Introduced in API version 50.0.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Represents the name of the application. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** Label that identifies the AI application throughout the Salesforce user interface.

### status

- **Type:** AIApplicationStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The status of the application.
- **Possible values:**
  - **Disabled**
  - **Draft**
  - **Enabled**
  - **Migrated**

### type

- **Type:** AIApplicationType (enumeration of type string)
- **Required:** Yes
- **Description:** The type of AI application.
- **Possible values:**
  - **PredictionBuilder**

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

