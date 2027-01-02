---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4271388d98fdbacfac6d64444196addce1210143fec7ce40cbd00027a554359f
title: SustainabilityUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sustainabilityuom.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sustainabilityuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 565f9fa70cf4cdc0290827965d4df985ed56d879e184f5246ab4bc69296be34e
products:
  - Salesforce Platform
---
# SustainabilityUom

Represents the unit of measure (UOM) values for custom fuel types in an org. Track fuel consumption and emission results with the flexibility to add custom fuel types and UOM values.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SustainabilityUom components have the suffix `.sustainabilityUom` and are stored in the `sustainabilityUoms` folder.

## Version

Introduced in API version 56.0.

## Special Access Rules

The Net Zero Cloud permission set license is required to access this object along with the user access for carbon accounting and org access for custom fuels and UOMs.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** **Field Type**: string

**Description**: The description of the unit of measure.

### isProductUom

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**:

Indicates whether the unit of measure is for a product that the company has procured in its supply chain operations (`true`) or not (`false`).

The default value is `false`.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.

The default value is `false`.

### isStationaryAssetUom

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**:

Indicates whether the unit of measure is used in the stationary asset calculations (`true`) or (`false`).

The default value is `false`.

### isVehicleAssetUom

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: Indicates whether the unit of measure is used in the vehicle asset calculations (`true`) or (`false`).

The default value is `false`.

### isWasteUom

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** **Field Type**: boolean

**Description**: Indicates whether the unit of measure is used in the generated material waste calculations (`true`) or (`false`).

The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

The label assigned to this object.

### unitType

- **Type:** UnitType (enumeration of type string)
- **Required:** Yes
- **Description:** **Field Type**: UnitType (enumeration of type string)

**Description**:

Required.

The type of unit used for conversions or calculations.

Values are:
- **Possible values:**
  - **Energy**
  - **Other**
  - **Volume**
  - **Weight**

## Declarative Metadata Sample Definition

The following is an example of a SustainabilityUom component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SustainabilityUom xmlns="http://soap.sforce.com/2006/04/metadata">
   <description>Weight in Grams</description>
   <isProductUom>true</isProductUom>
   <isProtected>false</isProtected>
   <isStationaryAssetUom>false</isStationaryAssetUom>
   <isVehicleAssetUom>false</isVehicleAssetUom>
   <isWasteUom>true</isWasteUom>
   <masterLabel>Grams</masterLabel>
   <unitType>Weight</unitType>
</SustainabilityUom>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <fullName>Pkg</fullName>
   <types>
    <members>Grams</members>
    <name>SustainabilityUom</name>
   </types>
   <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

