---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ffed86d9c624a240da468d986bb5bf77a6f1aab2cdb959f68e2e3a895d143b4
title: ObjectHierarchyRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-objecthierarchyrelationship.md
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

