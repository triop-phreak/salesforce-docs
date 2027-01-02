---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8919a8eabe85f9f8facb1ae037f2418fb441270f97abd1b1e4e24c68b6b16e5a
title: ProductSpecificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/metadata-types/meta-productspecificationtype.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-productspecificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed86a69066eb6327a84e64b3c2e160622e09af2635b1a4440ff0b9961c12d1fb
products:
  - Revenue Cloud
---

# ProductSpecificationType

Represents the specification types in your org that define products with unique terminology specific to the industry.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ProductSpecificationType components have the suffix `.productSpecificationType` and are stored in the `productSpecificationTypes` folder.

## Version

ProductSpecificationType components are available in API version 60.0 and later.

## Special Access Rules

Ensure Product Catalog Management is enabled to access this metadata type.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`description`|string|Required. Description of the product specification type.|
|`masterLabel`|string|Required. A user-friendly name for the product specification record type, which is defined when the metadata component is created.|

## Declarative Metadata Sample Definition

The following is an example of a ProductSpecificationType component.


```xml

<ProductSpecificationType xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>sample</masterLabel>
    <description>Sample Description</description>
</ProductSpecificationType>
```

The following is an example `package.xml` that references the previous definition.


```xml

<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ProductSpecificationType</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

