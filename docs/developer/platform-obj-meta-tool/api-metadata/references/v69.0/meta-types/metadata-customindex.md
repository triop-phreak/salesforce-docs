---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45717945103a5b5cd84d3c0e902529d1e7854f1ee32d11d1f0dfc378ea440146
title: CustomIndex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-customindex.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customindex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e2e874332e6a881585566d2773e6a5ad2a27d615e00418ff65c91166090fdb5
products:
  - Salesforce Platform
---

# CustomIndex

Represents an index used to increase the speed of queries.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomIndex components have the suffix .indx-meta and are stored in the `customindex`folder.

## Version

Introduced in API version 50.0.

## Special Access Rules

To use this metadata and create a custom index, review [Indexes](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_indexes.htm) in Best Practices for Deployments with Large Data Volumes, and then contact Salesforce Customer Support.

## Fields

### allowNullValues

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether null values are allowed in the index (`true`) or not (`false`). The default value is `false`.

### booleanIndexedValue

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether boolean fields are indexed (true) or not (false).

## Declarative Metadata Sample Definition

The following is an example of a CustomIndex component.

```
<?xml version="1.0" encoding="UTF-8" ?>
<CustomIndex xmlns="http://soap.sforce.com/2006/04/metadata">
    <allowNullValues>false</allowNullValues>
    <booleanIndexedValue>true</booleanIndexedValue>
</CustomIndex>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

