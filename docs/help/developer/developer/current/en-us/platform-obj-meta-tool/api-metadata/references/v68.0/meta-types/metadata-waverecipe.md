---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e6c4809a620fd3f309a03476f34f96b7f0a91a26ff1c543702ad4bbaab9892a
title: WaveRecipe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-waverecipe.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-waverecipe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16d088a6bb43dc2040e6a8b3ab8470c935654669d660558522095dafd97cc25
products:
  - Salesforce Platform
---
# WaveRecipe

Represents the WaveRecipe type in an Analytics application. A recipe is a saved set of steps to perform on a specific source dataset or connected data.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

WaveRecipe components have the suffix `.wdpr` and are stored in the `wave` folder.

## Version

Introduced in API version 41.0.

## Fields

### application

- **Type:** string
- **Required:** No
- **Description:** The internal name of the application.

### dataflow

- **Type:** string
- **Required:** Yes
- **Description:** Required. The dataflow ID for the Analytics recipe.

### format

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The format of the current recipe definition.
- **Possible values:**
  - **R2** — recipes created with Data Prep
  - **R3** — recipes created with Data Prep (API version 49.0)

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The recipe name that appears in the user interface.

### securityPredicate

- **Type:** string
- **Required:** No
- **Description:** A filter condition that defines row-level access to records in a recipe.

### targetDatasetAlias

- **Type:** string
- **Required:** No
- **Description:** The name of the dataset the recipe saves data results into.

### templateAssetSourceName

- **Type:** string
- **Required:** No
- **Description:** Links the recipe to the template used to create it. Null for assets not created from a template.

## Declarative Metadata Sample Definition

The following is an example of a WaveRecipe component.

```
<?xml version="1.0" encoding="UTF-8"?>
<WaveRecipe xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">    <content xsi:nil="true"/>
    <dataflow>02KB0000000b5c7MAA</dataflow>
    <format>R3</format>
    <masterLabel>recipe1</masterLabel>
    <securityPredicate>'UserId' == "$User.Id"</securityPredicate>
    <targetDatasetAlias>Dataset One</targetDatasetAlias>
</WaveRecipe>
```

## Deleting a WaveRecipe Component

Use a simple destructiveChanges.xml file with only the WaveRecipe component declared. This deletes the WaveRecipe and any related WaveDataflow components. For more information, see Delete Components from an Organization.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

**note:** Use of the wildcard character doesn’t return the recipe’s associated dataflows.

