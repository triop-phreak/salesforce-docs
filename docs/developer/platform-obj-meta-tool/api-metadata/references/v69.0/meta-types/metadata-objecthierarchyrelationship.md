---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d4f6b6451c1454614342a392efe6f1284b5cdbf76cfadc8c09679248a417d67
title: ObjectHierarchyRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-objecthierarchyrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-objecthierarchyrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a5274a70cbae858881fba6e350f776ba0e74540cdd43e76c87f4fffcd63a5eb
products:
  - Salesforce Platform
---
# ObjectHierarchyRelationship

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ObjectHierarchyRelationship components are stored in the **ObjectHierarchyRelationship** directory. Files use the **.settings** file extension.

## Fields

### childObjectMapping

- **Type:** [ObjectMapping](#objectmapping-type)
- **Required:** No

### childObjectMappingId

- **Type:** string
- **Required:** No

### inputObjRecordsGrpFieldName

- **Type:** string
- **Required:** No

### mappingType

- **Type:** ObjHierarchyMappingType (enumeration of type string)
- **Required:** No

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### outputPntRelationshipFieldName

- **Type:** string
- **Required:** No

### parentObjectMapping

- **Type:** [ObjectMapping](#objectmapping-type)
- **Required:** Yes

### parentObjectMappingId

- **Type:** string
- **Required:** No

### parentRecord

- **Type:** string
- **Required:** No

### parentRelationshipFieldName

- **Type:** string
- **Required:** No

### sourceReferenceRelaFieldName

- **Type:** string
- **Required:** No

### usageType

- **Type:** MappingUsageType (enumeration of type string)
- **Required:** Yes

## ObjectMapping Type

### Fields

#### inputObject

- **Type:** string
- **Required:** Yes

#### mappingFields

- **Type:** [ObjectMappingField[]](#objectmappingfield-type)
- **Required:** No

#### outputObject

- **Type:** string
- **Required:** Yes

## ObjectMappingField Type

### Fields

#### inputField

- **Type:** string
- **Required:** Yes

#### outputField

- **Type:** string
- **Required:** Yes

