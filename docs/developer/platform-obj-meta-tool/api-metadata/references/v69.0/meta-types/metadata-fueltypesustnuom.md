---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 594a8b5d719378169e04f85611e004745e85b0c2116ac7d04a92aeac4c447b05
title: FuelTypeSustnUom
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-fueltypesustnuom.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fueltypesustnuom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba3a450761e42ca8f500a63f77789a568efb8d14c1dcd8d7c4391cbcaf874fe
products:
  - Salesforce Platform
---

# FuelTypeSustnUom

Represents a mapping between the custom fuel types and their corresponding unit of measure (UOM) values defined by a customer in an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FuelTypeSustnUom components have the suffix `.fuelTypeSustnUom` and are stored in the `fuelTypeSustnUoms` folder.

## Version

Introduced in API version 57.0.

## Special Access Rules

The Net Zero Cloud permission set license is required to access this object along with the user access for carbon accounting and org access for custom fuels and UOMs.

## Fields

### fuelType

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

The name of the fuel type that’s mapped to the unit of measure.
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

**Description**: A user-friendly name for FuelTypeSustnUom, which is defined when the FuelTypeSustnUom is created.

### unitOfMeasure

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** **Field Type**: string

**Description**:

Required.

The unit of measure that’s mapped to the fuel type.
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

## Declarative Metadata Sample Definition

The following is an example of a FuelTypeSustnUom component.

```
<?xml version="1.0" encoding="UTF-8"?>
<FuelTypeSustnUom xmlns="http://soap.sforce.com/2006/04/metadata">
    <fuelType>FuelOil</fuelType>
    <isProtected>false</isProtected>
    <masterLabel>FuelOil_Liters</masterLabel>
    <unitOfMeasure>Liters</unitOfMeasure>
</FuelTypeSustnUom>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <fullName>Pkg</fullName>
    <types>
        <members>FuelOil_Liters</members>
        <members>Gas_1000m3</members>
        <members>Heat_kWh</members>
        <name>FuelTypeSustnUom</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

