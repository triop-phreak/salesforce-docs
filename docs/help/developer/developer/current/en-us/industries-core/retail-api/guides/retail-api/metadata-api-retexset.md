---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6a6fc12f5e7cf04571ee6266a368721c4024c74aea461e65ebd4686ff945372
title: RetailExecutionSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-api-retexset.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/metadata-api-retexset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5308b7d87e13a9574543ac4aa335cf3d7dbe7498a77c5ea562e82e370d1c417a
products:
  - Consumer Goods
---

# RetailExecutionSettings

Represents settings to manage your inventory, promotions, planograms, and in-store activities.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

RetailExecutionSettings are stored in a single file named `RetailExecution.settings` in the `settings` directory.

## Version

RetailExecutionSettings are available in API version 47.0 and later.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`enableProductHierarchy`|boolean|Indicates whether Product Hierarchy is enabled for your org (`true`) or not `false`). <br/>This field is available in API version 53.0 and later.|
|`enableRetailExecution`|boolean|Indicates whether Retail Execution is enabled for your org (`true`) or not (`false`). <br/>The default value is `false`.|
|`enableVisitSharing`|boolean|Indicates whether Visit Share is enabled for your org (`true`) or not (`false`). <br/>The default value is `false`.<br/>This field is available in API version 55.0 and later.|

## Declarative Metadata Sample Definition

The following is an example of a RetailExecutionSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<RetailExecutionSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableRetailExecution>true</enableRetailExecution>
    <enableProductHierarchy>true</enableProductHierarchy>
    <enableVisitSharing>false</enableVisitSharing>
</RetailExecutionSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>RetailExecution</members>
        <name>Settings</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

