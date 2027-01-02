---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04c7b5e225322d5e9f803bf3c48d1e65a14c1ba3e0ece4c069d2fa7a966f68a4
title: ExternalDataTranObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externaldatatranobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externaldatatranobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ac07dd6e3170cf8a970fb1dd3db9e5b632792b16540ac71b8effbfe48567ca7
products:
  - Salesforce Platform
---

# ExternalDataTranObject

Represents a definition of a schema object.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalDataTranObject components have the suffix `.externalDataTranObject` and are stored in the `externalDataTranObjects` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

ExternalDataTranObject is available only if is provisioned.

## Fields

### availabilityStatus

- **Type:** AvailabilityStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Represents the availability of the object.
- **Possible values:**
  - **Available**
  - **In_Use**

### creationType

- **Type:** DefinitionCreationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Describes whether this object was added by the Customer or as part of a Standard Taxonomy or by the System.

Valid values available in API version 62.0 and later are:
- **Possible values:**
  - **Segment_Membership**
  - **Activation_Audience** — (Reserved for internal use only)
  - **Custom**
  - **Standard**
  - **System**
  - **Derived**
  - **Bridge**
  - **Curated**
  - **ADG**
  - **Calculated_Insight**
  - **CG_Audience**
  - **Chunk**
  - **Directory_Table**
  - **External**
  - **Semantic**
  - **Transform**
  - **Vector_Embedding**

### extDataTranObjectTemplate

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use and read-only. Reference to the associated ExtDataTranObjectTemplate data kit object. The system populates this field when a data kit that contains a data stream is deployed.

### externalDataTranFields

- **Type:** [ExternalDataTranField[]](#externaldatatranfield-type)
- **Required:** No
- **Description:** Optional.

Stores the fields related to that schema object.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The UI name for the object.

### mktDataTranObject

- **Type:** string
- **Required:** No
- **Description:** Optional.

An entity that is used to transport information from the source to a target.

### objectCategory

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Reference to the Object Category. For Transport, they're Profile, Engagement, or Other.

## ExternalDataTranField Type

Stores the fields related to ExternalDataTranObject schema.

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### creationType

- **Type:** DefinitionCreationType (enumeration of type string)
- **Required:** No
- **Description:** Required.

Describes whether this object was added by the Customer or as part of a Standard Taxonomy or by the System.
- **Possible values:**
  - **Segment_Membership**
  - **Custom**
  - **Standard**
  - **System**
  - **Derived**
  - **Bridge**
  - **Curated**

#### datatype

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Phone, currency, number, or other assigned type.

#### dateFormat

- **Type:** string
- **Required:** No
- **Description:** Optional.

The Date format of date, time, date/time fields in this Transport field.

#### extDataTranFieldTemplate

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use and read-only. Reference to the associated ExtDataTranFieldTemplate data kit object. The system populates this field when a data kit that contains a data stream is deployed.

#### externalName

- **Type:** string
- **Required:** No
- **Description:** Optional.

Name of the object in the external system (different from Developer Name).

#### isCurrencyIsoCode

- **Type:** boolean
- **Required:** No
- **Description:** Optional.

If true, this field is a currency ISO code.

#### isDataRequired

- **Type:** boolean
- **Required:** No
- **Description:** Optional.

If true, data is required for this field.

#### length

- **Type:** int
- **Required:** No
- **Description:** Optional.

Length of a string column.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Optional. Field label.

#### mktDataTranField

- **Type:** string
- **Required:** No
- **Description:** Optional.

#### precision

- **Type:** int
- **Required:** No
- **Description:** Optional.

Used for currency and numeric accuracy.

#### primaryIndexOrder

- **Type:** int
- **Required:** No
- **Description:** Optional.

If supplied, indicates this field is part of the primary key where the number value (starting at 1) indicates the order of attributes if it's a compound primary key. Missing value means this field isn’t part of the primary key.

#### scale

- **Type:** int
- **Required:** No
- **Description:** Optional.

Used for currency and numbers.

#### sequence

- **Type:** int
- **Required:** No
- **Description:** Optional.

The sequence of this source schema.

## MktDataTranField Type

Stores fields related to [MktDataTranObject](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mktdatatranobject.md).

### Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

### Fields

#### creationType

- **Type:** DefinitionCreationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Describes whether this object was added by the Customer or as part of a Standard Taxonomy or by the System.

- `Segment_Membership`
- `Custom`
- `Standard`
- `System`
- `Derived`
- `Bridge`
- `Curated`
- Valid values available in API version 62.0 and later are:
- **Possible values:**
  - **Standard**
  - **Custom**
  - **System**
  - **Derived**
  - **Bridge**
  - **Curated**
  - **Segment_Membership**
  - **Calculated_Insight**
  - **Ml_Prediction**
  - **Activation_Audience**
  - **CG_Audience**
  - **Ad_Audience_Insights**
  - **Transform**
  - **ADG**
  - **External**
  - **Vector_Embedding**
  - **Chunk**
  - **Directory_Table**
  - **Semantic**
  - **Problem_Records**
  - **Clean_Room**
  - **Deletion_Records**
  - **Auxiliary**

#### datatype

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Phone, currency, number, or other assigned type.

#### dateFormat

- **Type:** string
- **Required:** No
- **Description:** Optional.

The Date format of date, time, date/time fields in this Transport field.

#### externalName

- **Type:** string
- **Required:** No
- **Description:** Optional.

Name of the object in the external system (different from Developer Name).

#### isDataRequired

- **Type:** boolean
- **Required:** No
- **Description:** Optional.

If true, data is required for this field.

#### length

- **Type:** int
- **Required:** No
- **Description:** Optional.

Length of a string column.

#### precision

- **Type:** int
- **Required:** No
- **Description:** Optional.

Used for currency and numeric accuracy.

#### primaryIndexOrder

- **Type:** int
- **Required:** No
- **Description:** Optional.

If supplied, indicates this field is part of the primary key where the number value (starting at 1) indicates the order of attributes if it's a compound primary key. Missing value means this field isn’t part of the primary key.

#### scale

- **Type:** int
- **Required:** No
- **Description:** Optional.

Used for currency and numbers.

#### sequence

- **Type:** int
- **Required:** No
- **Description:** Optional.

The sequence of this source schema.

## Declarative Metadata Sample Definition

The following is an example of a ExternalDataTranObject component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalDataTranObject xmlns="http://soap.sforce.com/2006/04/metadata">
        <fullName>PlatformTraces</fullName>
        <availabilityStatus>Available</availabilityStatus>
        <creationType>Custom</creationType>
        <masterLabel>PlatformTraces</masterLabel>
        <objectCategory>Salesforce_SFDCReferenceModel_0_93.Engagement</objectCategory>
</ExternalDataTranObject>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ExternalDataTranObject</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

