---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bb13795fa70f58a2890c83754fd0f5b50ded08c380c5792cd595e8bdc2728d4
title: ProductCatalogManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/metadata-types/meta-productcatalogmanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-productcatalogmanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d1ee4724f655b5d083b6bf25d52d28765ce2881b3e6d0e7bfd7acf215c17a64
products:
  - Revenue Cloud
---

# ProductCatalogManagementSettings

Represents the settings for Product Catalog Management.

## Parent Type and Manifest Access

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`ProductCatalogManagementSettings` values are stored in the `ProductCatalogManagementSettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

ProductCatalogManagementSettings components are available in API version 64.0 and later.

## Special Access Rules

These settings are available when Product Catalog Management is enabled.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`productDeepCloneContextDefOrgValue`|string|Name of the context definition that you want to use to deep clone the product.|
|`productDeepCloneExpressionSetOrgValue`|string|Expression set that contains the rules that you want to apply to deep clone the product.|

## Declarative Metadata Sample Definition

The following is an example of a ProductCatalogManagementSettings component.


```xml
<ProductCatalogManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
<productDeepCloneContextDefOrgValue>ProductDeepCloneContextDefinition</productDeepCloneContextDefOrgValue>
<productDeepCloneExpressionSetOrgValue>ProductDeepCloneExpressionSet</productDeepCloneExpressionSetOrgValue>
</ProductCatalogManagementSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ProductCatalogManagement</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

