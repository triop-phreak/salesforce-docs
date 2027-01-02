---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 576e9dabd74ba818aea20f934a545940188e6161f6628733924c650debea583d
title: FieldMappingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/metadata-types/fundraising-fieldmappingconfig-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-fieldmappingconfig-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e460c981b495c4d9d2d070ad6138b725a00d9f40bfd58e0a8a8ae82215397a98
products:
  - Nonprofit
---

# FieldMappingConfig

Represents the configuration for fields mapped between a source object and one or more destination objects and fields.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

FieldMappingConfig components have the suffix `.fieldMappingConfig` and are stored in the `fieldMappingConfigs` folder.

## Version

FieldMappingConfig components are available in API version 63.0 and later.

## Special Access Rules

This metadata type is available only if the Fundraising Access license is enabled for the org.

## Fields

### description

- **Type**: string
- **Description**: The description of the field mapping configuration.

### fieldMappingConfigItems

- **Type**: [FieldMappingConfigItem](#fieldmappingconfigitem)[]
- **Description**: The field mappings in the configuration. Each item maps a field on the source object to a field on a destination object.

### masterLabel

- **Type**: string
- **Description**: Required. The label for the field mapping configuration.

### processType

- **Type**: FieldMappingConfigProcessType (enumeration of type string)
- **Description**: Specifies the type of process that the field mapping configuration supports.
- **Possible values**:

  - `Case`
  - `ChangeRequest`
  - `GiftEntry`
  - `Incident`
  - `MessagingSubscriber`
  - `Problem`

- **Default value**: `GiftEntry`

### sourceObjectId

- **Type**: string
- **Description**: Required. The API name of the source object for all of the fields mapped in the configuration.
- **Possible values**:

  - `Case`
  - `ChangeRequest`
  - `GiftEntry`
  - `Incident`
  - `MessagingSubscriber`
  - `Problem`

## FieldMappingConfigItem

Represents a mapping between a field on the source object and a field on a destination object.

### destinationFieldId

- **Type**: string
- **Description**: Required. The API name of the destination field.

### destinationObjectId

- **Type**: string
- **Description**: Required. The API name of the destination object.

### isActive

- **Type**: boolean
- **Description**: Indicates whether the field mapping is active (`true`) or not (`false`). Inactive field mappings are ignored during sync. Available in API version 68.0 and later.

### isOverriddenByNull

- **Type**: boolean
- **Description**: Indicates whether a null value in the source field overwrites the value in the destination field during sync (`true`) or null source values are skipped (`false`). Available in API version 68.0 and later.

### sequence

- **Type**: int
- **Description**: Required. The order number of the field relative to other fields, which determines the sequence in which fields are displayed in a custom user interface.

### sourceFieldId

- **Type**: string
- **Description**: Required. The API name of the source field.

### syncBehaviour

- **Type**: FieldMappingSyncBehaviour (enumeration of type string)
- **Description**: Specifies which record's value is kept when a conflict occurs during a bidirectional sync. Available in API version 68.0 and later.
- **Possible values**:

  - `CRM`—The CRM record's value is kept.
  - `MessagingSubscriber`—The messaging subscriber record's value is kept.
  - `MostRecent`—The value from the most recently modified record is kept.

## Declarative Metadata Sample Definition

The following is an example of a FieldMappingConfig component.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<FieldMappingConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Maps custom gift entry fields to gift transaction fields.</description>
    <fieldMappingConfigItems>
        <destinationFieldId>Tribute_Name__c</destinationFieldId>
        <destinationObjectId>GiftTransaction</destinationObjectId>
        <sequence>1</sequence>
        <sourceFieldId>Tribute_Name__c</sourceFieldId>
    </fieldMappingConfigItems>
    <fieldMappingConfigItems>
        <destinationFieldId>Appeal_Code__c</destinationFieldId>
        <destinationObjectId>GiftTransaction</destinationObjectId>
        <sequence>2</sequence>
        <sourceFieldId>Appeal_Code__c</sourceFieldId>
    </fieldMappingConfigItems>
    <masterLabel>Gift Entry Custom Fields</masterLabel>
    <processType>GiftEntry</processType>
    <sourceObjectId>GiftEntry</sourceObjectId>
</FieldMappingConfig>
```

The following is an example `package.xml` that references the previous definition.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>FieldMappingConfig</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).
