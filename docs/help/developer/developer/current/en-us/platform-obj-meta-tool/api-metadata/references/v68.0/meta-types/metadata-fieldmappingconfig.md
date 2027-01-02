---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07f0823a19461ea35f1ede7c6d577c4922563a8d01f892914437bfd4b1b031e8
title: FieldMappingConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-fieldmappingconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-fieldmappingconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ada3ee78d6f0c8ec7713707463d7939c1993f546519432b182ac7d11f8eef4
products:
  - Salesforce Platform
---
# FieldMappingConfig

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

FieldMappingConfig components are stored in the **fieldMappingConfigs** directory. Files use the **.fieldMappingConfig** file extension.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### fieldMappingConfigItems

- **Type:** [FieldMappingConfigItem[]](#fieldmappingconfigitem-type)
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### processType

- **Type:** FieldMappingConfigProcessType (enumeration of type string)
- **Required:** No

### sourceObjectId

- **Type:** string
- **Required:** No

## FieldMappingConfigItem Type

### Fields

#### destinationFieldId

- **Type:** string
- **Required:** No

#### destinationObjectId

- **Type:** string
- **Required:** No

#### isActive

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is active (true) or inactive (false). Inactive components are deployed but not available for use at runtime.

#### isOverriddenByNull

- **Type:** boolean
- **Required:** No

#### sequence

- **Type:** int
- **Required:** No

#### sourceFieldId

- **Type:** string
- **Required:** No

#### syncBehaviour

- **Type:** FieldMappingSyncBehaviour (enumeration of type string)
- **Required:** No

