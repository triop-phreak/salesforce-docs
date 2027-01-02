---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c07051a5046a9f214b0bd0eb3599bcd88965e1793d4b7fd940877b414eef107
title: CareRequestConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-carerequestconfiguration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-carerequestconfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d9b1b883dbad65a626f93c98ddc193f90390b5adbd2bafd3ecac04af9de391
products:
  - Salesforce Platform
---
# CareRequestConfiguration

Represents the details for a record type such as service request, drug request, or admission request. One or more record types can be associated with a care request.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CareRequestConfiguration components have the suffix `.careRequestConfiguration` and are stored in the `careRequestConfigurations` folder.

## Version

Introduced in API version 44.0.

## Fields

### careRequestRecords

- **Type:** [CareRequestRecords[]](#carerequestrecords-type)
- **Required:** No
- **Description:** The list of objects you can select to configure the care request.

### careRequestRecordType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The record type for the care request.

### careRequestType

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The type of care request. For example, an appeal, a service request, or an admission.

### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the care request is active (`true`) or not (`false`).

### isDefaultRecordType

- **Type:** boolean
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

## CareRequestRecords Type

Displays a list of objects to customize the care request.

### Fields

#### careRequestRecord

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The object selected to configure the care request.

## Declarative Metadata Sample Definition

This is an example of a CareRequestConfiguration component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CareRequestConfiguration xmlns="http://soap.sforce.com/2006/04/metadata">
    <careRequestRecordType>DrugRequest</careRequestRecordType>
    <careRequestRecords>
        <careRequestRecord>CareRequestItem</careRequestRecord>
    </careRequestRecords>
    <careRequestRecords>
        <careRequestRecord>CareRequestDrug</careRequestRecord>
    </careRequestRecords>
    <careRequestType>Drug Request</careRequestType>
    <isActive>false</isActive>
    <isDefaultRecordType>false</isDefaultRecordType>
    <masterLabel>DrugRequest</masterLabel>
</CareRequestConfiguration>
```

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Case.DrugRequest</members>
        <name>BusinessProcess</name>
    </types>
    <types>
        <members>*</members>
        <name>CareRequestConfiguration</name>
    </types>
    <types>
        <members>CareRequest.DrugRequest</members>
        <members>CareRequestDrug.DrugRequest</members>
        <members>CareRequestItem.DrugRequest</members>
        <members>Case.DrugRequest</members>
        <name>RecordType</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

