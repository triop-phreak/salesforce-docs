---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 977ec063c0f36c02da586c2170ba5fa3c80e6a10f6f52b3003dd11bd0f023207
title: SustnUomConversion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sustnuomconversion.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sustnuomconversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 087f024b18b0cad3fd03424a7f914a5f14a5878ed09d8af51cd351b9ca665af0
products:
  - Salesforce Platform
---
# SustnUomConversion

Represents information about the unit of measure (UOM) conversion for the custom fuel types defined by a customer in an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SustnUomConversion components have the suffix `sustnUomConversion` and are stored in the `sustnUomConversions` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

The Net Zero Cloud permission set license is required to access this object along with the user access for carbon accounting and org access for custom fuels and UOMs.

## Fields

### conversionFactor

- **Type:** double
- **Required:** Yes
- **Description:** **Field Type**: double

**Description**:

Required.

The conversion factor that's used to convert values from one unit of measure to another for the fuel type.

### fuelType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** **Field Type**: string

**Description**:

The name of the fuel type.
- **Possible values:**
  - **AutogasLPG**
  - **Biodiesel**
  - **Biomass**
  - **CityGas**
  - **CompressedNaturalGasCNG**
  - **Cooling**
  - **Diesel**
  - **Electricity**
  - **Ethanol**
  - **FuelOil**
  - **Gasoline**
  - **Heat**
  - **HeavyOil**
  - **ITElectricity**
  - **JetFuel**
  - **Kerosene**
  - **LightOil**
  - **LiquidNaturalGasLNG**
  - **MobileDiesel**
  - **NaturalGas**
  - **Propane**
  - **Refrigerant**
  - **Steam**

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** **Field Type**: boolean

**Description**: An auto-generated value that doesn’t impact the behavior of the metadata type.

The default value is `false`.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** **Field Type**: string

**Description**: A user-friendly name for SustnUomConversion, which is defined when the SustnUomConversion is created.

### sourceUom

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

The source unit of measure for the fuel type.
- **Possible values:**
  - **1000m3**
  - **GJ**
  - **GWh**
  - **Kiloliters**
  - **Liters**
  - **MJ**
  - **MMBtu**
  - **MWh**
  - **Therms**
  - **Tonnes**
  - **UkGallons**
  - **UsGallons**
  - **ccf**
  - **kG**
  - **kWh**
  - **kcal**
  - **lbs**
  - **longTons**
  - **m3**
  - **shortTons**

### targetUom

- **Type:** string
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

The target unit of measure for the fuel type.

### uomsKey

- **Type:** string
- **Required:** No
- **Description:** **Field Type**: string

**Description**: The key associated with a unit of measure for the fuel type.

## Declarative Metadata Sample Definition

The following is an example of a SustnUomConversion component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SustnUomConversion xmlns="http://soap.sforce.com/2006/04/metadata">
    <conversionFactor>0.9</conversionFactor>
    <fuelType>Diesel</fuelType>
    <isProtected>false</isProtected>
    <masterLabel>KG_Liters</masterLabel>
    <sourceUom>KG</sourceUom>
    <targetUom>Liters</targetUom>
    <uomsKey>uomsKey</uomsKey>
</SustnUomConversion>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Pkg</fullName>
    <types>
        <members>US_UK_Gallons</members>
        <members>Therms_kWh</members>
        <members>KG_Liters</members>
        <name>SustnUomConversion</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

