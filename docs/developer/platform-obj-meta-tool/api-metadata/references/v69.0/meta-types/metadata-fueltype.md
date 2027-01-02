---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbbe6813e3d98e19c50f763f4097a0414b065403cfb47066200ee643ee005b84
title: FuelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fueltype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fueltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72c6251fa23e0ab28b0f57cfd112fed9458d9811019eee127a69fd87fe7663b7
products:
  - Salesforce Platform
---

# FuelType

Represents a custom fuel type in an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FuelType components have the suffix `.fuelType` and are stored in the `fuelTypes` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

The Net Zero Cloud permission set license is required to access this object along with the user access for carbon accounting and org access for custom fuels and unit of measures (UOMs).

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** **Field Type**: string

**Description**: Description about the fuel type.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: Indicates whether the fuel type is active (`true`) or not (`false`).

The default value is `false`.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.

The default value is `false`.

### isStationaryAssetFuel

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**:

Indicates whether the fuel type is used in stationary assets (`true`) or not (`false`).

The default value is `false`.

### isVehicleAssetFuel

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: Indicates whether the fuel type is used in a vehicle asset (`true`) or not (`false`).

The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

A user-friendly name for FuelType, which is defined when the FuelType is created.

## Declarative Metadata Sample Definition

The following is an example of a FuelType component.

```
<?xml version="1.0" encoding="UTF-8"?>
<FuelType xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>This is Petrol Fuel Type</description>
    <isProtected>true</isProtected>
    <isActive>true</isActive>
    <isStationaryAssetFuel>true</isStationaryAssetFuel>
    <isVehicleAssetFuel>true</isVehicleAssetFuel>
    <masterLabel>Petrol</masterLabel>
</FuelType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>Petrol</members>
      <members>Diesel</members>
      <members>Kerosine</members>
      <name>FuelType</name>
   </types>
   <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

