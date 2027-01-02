---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd4e25377c4882b12e46bfa1a6e94270ce77ebe9982f5ee67e8bdcbfa5e0fc6f
title: LightningBolt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-lightningbolt.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-lightningbolt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 050f2e0b9d32d918bea4ae85c82d2e9bbb550247578b2bbef0c95e55e8f156d3
products:
  - Salesforce Platform
---
# LightningBolt

Represents the definition of a Lightning Bolt Solution, which can include custom apps, flow categories, and Experience Builder templates.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LightningBolt components have the suffix `.lightningBolt` and are stored in the `lightningBolts` folder.

## Version

Introduced in API version 43.0.

## Special Access Rules

To add Experience Builder templates to a Lightning Bolt Solution, enable digital experiences in your org.

## Fields

### category

- **Type:** LightningBoltCategory (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The primary industry that the Lightning Bolt Solution is aimed at.
- **Possible values:**
  - **Communications**
  - **Education**
  - **FinancialServices**
  - **GeneralBusiness**
  - **Government**
  - **HealthcareLifeSciences**
  - **HighTech**
  - **Manufacturing**
  - **Media**
  - **Nonprofits**
  - **ProfessionalServices**
  - **RealEstate**
  - **Retail**
  - **TravelTransportationHospitality**

### lightningBoltFeatures

- **Type:** [LightningBoltFeatures[]](#lightningboltfeatures-type)
- **Required:** No
- **Description:** The list of feature descriptions of this Lightning Bolt Solution.

### lightningBoltImages

- **Type:** [LightningBoltImages[]](#lightningboltimages-type)
- **Required:** No
- **Description:** The list of images of this Lightning Bolt Solution.

### lightningBoltItems

- **Type:** [LightningBoltItems[]](#lightningboltitems-type)
- **Required:** No
- **Description:** The list of items (custom apps, flow categories, and Experience Builder templates) that comprise this Lightning Bolt Solution.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the Lightning Bolt Solution, which appears on the solution detail page.

### publisher

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the partner org associated with this Lightning Bolt Solution.

### summary

- **Type:** string
- **Required:** Yes
- **Description:** Required. The summary description of the Lightning Bolt Solution.

## LightningBoltFeatures Type

Represents the list of feature descriptions of a Lightning Bolt Solution.

### Fields

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the feature of the Lightning Bolt Solution.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. An integer specifying the position of this feature relative to others in the list. 1 is the first position, and 4 is the max position.

#### title

- **Type:** string
- **Required:** Yes
- **Description:** Required. The title of the feature, which appears on the solution detail page.

## LightningBoltImages Type

Represents the list of images of a Lightning Bolt Solution.

### Fields

#### image

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name of the `[ContentAsset](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-contentasset.md)` type, which is used as a preview image for this Lightning Bolt Solution.

#### order

- **Type:** int
- **Required:** Yes
- **Description:** Required. An integer specifying the position of this image relative to others in the list. 1 is the first position, and 3 is the max position.

## LightningBoltItems Type

Represents the list of items (custom apps, flow categories, and Experience Builder templates) that comprise a Lightning Bolt Solution.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the item, which appears on the solution detail page.

#### type

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the item included in the Lightning Bolt Solution.
- **Possible values:**
  - **CommunityTemplateDefinition**
  - **CustomApplication**
  - **FlowCategory**

## Declarative Metadata Sample Definition

The following is an example of a LightningBolt component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LightningBolt xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <category>Sales</category>
    <lightningBoltFeatures>
        <description>bb</description>
        <order>1</order>
        <title>aa</title>
    </lightningBoltFeatures>
    <lightningBoltImages>
        <image>prm1</image>
        <order>1</order>
    </lightningBoltImages>
    <lightningBoltItems>
        <name>PolaConsole</name>
        <type>CustomApplication</type>
    </lightningBoltItems>
    <lightningBoltItems>
        <name>Banking_Service_Console</name>
        <type>CustomApplication</type>
    </lightningBoltItems>
    <lightningBoltItems>
        <name>Banking_Service_Portal</name>
        <type>CommunityTemplateDefinition</type>
    </lightningBoltItems>
    <lightningBoltItems>
        <name>Banking_Sales_Portal</name>
        <type>CommunityTemplateDefinition</type>
    </lightningBoltItems>
    <lightningBoltItems>
        <name>myorgdev__updatebenefits</name>
        <type>FlowCategory</type>
    </lightningBoltItems>
    <masterLabel>BoltTe</masterLabel>
    <publisher>aaaa</publisher>
    <summary>This is a summary.</summary>

</LightningBolt>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>BoltTe</members>
        <name>LightningBolt</name>
    </types>
    <version>43.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

