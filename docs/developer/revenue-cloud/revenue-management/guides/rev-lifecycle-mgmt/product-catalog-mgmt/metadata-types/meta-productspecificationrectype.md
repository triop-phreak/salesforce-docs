---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3c9ec301a512fa62da3f83634312617f8298037d17d820e31b7d8490ac9d5ed
title: ProductSpecificationRecType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/metadata-types/meta-productspecificationrectype.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/meta-productspecificationrectype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56a81a89ae601242f53db5bc1c0e3a4e10564fac126164e82a1de4901db1ff73
products:
  - Revenue Cloud
---

# ProductSpecificationRecType

Represents the association of a product specification type with record types defined on the Product object. The product specification record type also determines if the product specification is sold commercially or not.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ProductSpecificationRecType components have the suffix `.productSpecificationRecType` and are stored in the `productSpecificationRecTypes` folder.

## Version

ProductSpecificationRecType components are available in API version 60.0 and later.

## Special Access Rules

Ensure Product Catalog Management is enabled to access this metadata type.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`isCommercial`|boolean|Required. Indicates whether the product is sold commercially (`true`) or not (`false`). The default value is `true`.|
|`masterLabel`|string|Required. A user-friendly name for the product specification record type, which is defined when the metadata component is created.|
|`productSpecificationType`|string|Required. Product specification type that's associated with the record type. This field is unique within your organization.|
|`recordType`|string|Required. Custom record type of Product2 object.|

## Declarative Metadata Sample Definition

The following is an example of a ProductSpecificationRecType component.


```xml

<ProductSpecificationRecType xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>sample</masterLabel>
   <recordType>Product2.Offer</recordType>
   <productSpecificationType>Placeholder</productSpecificationType>
   <isCommercial>true</isCommercial>
</ProductSpecificationRecType>
```

The following is an example `package.xml` that references the previous definition.


```xml

<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ProductSpecificationRecType</name>
    </types>
    <types>
        <members>*</members>
        <name>ProductSpecificationType</name>
    </types>
    <types>
        <members>Product2.Offer</members>
        <name>RecordType</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

