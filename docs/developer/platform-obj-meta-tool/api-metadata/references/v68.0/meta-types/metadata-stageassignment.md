---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86bcbbb197e159f6b133bbb721a9a6f4916cc6eacca7d81c7ae7ba2f8ebd7afb
title: StageAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-stageassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-stageassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 731fbd463ccaa847e876e94a92f6c89fb1038442f34976de62733d95dbe2b2ff
products:
  - Salesforce Platform
---
# StageAssignment

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

StageAssignment components are stored in the **stageAssignments** directory. Files use the **.stageAssignment** file extension.

## Fields

### active

- **Type:** boolean
- **Required:** Yes

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** The master label for this component. This display value is the internal label that isn't translated.

### referenceObject

- **Type:** string
- **Required:** Yes

### referenceObjectRecordType

- **Type:** string
- **Required:** No

### ruleCriteria

- **Type:** [StgAssignmentRuleCriteria[]](#stgassignmentrulecriteria-type)
- **Required:** No

### stageDefinition

- **Type:** string
- **Required:** No

## StgAssignmentRuleCond Type

### Fields

#### fieldName

- **Type:** string
- **Required:** Yes

#### operator

- **Type:** StageConditionOperator (enumeration of type string)
- **Required:** Yes

#### sequenceNumber

- **Type:** int
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

## StgAssignmentRuleCriteria Type

### Fields

#### condition

- **Type:** [StgAssignmentRuleCond[]](#stgassignmentrulecond-type)
- **Required:** No

#### criteriaType

- **Type:** StageCriteriaType (enumeration of type string)
- **Required:** Yes

#### logicalExpression

- **Type:** string
- **Required:** No

#### name

- **Type:** string
- **Required:** Yes

#### priority

- **Type:** int
- **Required:** Yes

#### stageDefinition

- **Type:** string
- **Required:** Yes

