---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b337b5a128dfc05287c929f269ddc97b3cca99c3d3062336c2c42b0b61571bc2
title: SvcCatalogCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-svccatalogcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-svccatalogcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33cddb26de59e9af58f1e36026cfac7f4848c959a9c1a13ff2db7e21cfc68bdc
products:
  - Salesforce Platform
---
# SvcCatalogCategory

Represents the grouping of individual catalog items in Service Catalog.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`SvcCatalogCategory` components have the suffix `category` and are stored in the `svcCatalogCategories` folder.

## Version

Introduced in API version 53.0.

## Fields

### image

- **Type:** string
- **Required:** No
- **Description:** The developer name of a content document to be displayed in the Service Catalog for this category.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if a catalog category is active.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value. This value currently has no impact.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The primary label for the catalog category record.

### parentCategory

- **Type:** string
- **Required:** No
- **Description:** If provided, the name of another SvcCatalogCategory that this category should appear under. The parent category in this field can’t have its own parent category. Categories can’t have more than one level of nesting.

### sortOrder

- **Type:** int
- **Required:** No
- **Description:** Displays a set order for catalog category entities.

## Declarative Metadata Sample Definition

The following is an example of a SvcCatalogCategory component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SvcCatalogCategory xmlns="http://soap.sforce.com/2006/04/metadata">
    <image>AdobeStock_287068722</image>
    <isActive>true</isActive>
    <isProtected>false</isProtected>
    <masterLabel>Workplace Services</masterLabel>
    <sortOrder>4</sortOrder>
</SvcCatalogCategory>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

