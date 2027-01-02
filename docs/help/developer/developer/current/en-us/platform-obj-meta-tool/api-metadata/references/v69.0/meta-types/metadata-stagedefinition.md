---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad691b298fb8db565db390379c5a7be1b912d54f64119626d2848fff70a4be2c
title: StageDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-stagedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-stagedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db595f7bfbfd7ef3cdd1235ed5e7759f0659b12c45053b712ad1ba60d532004a
products:
  - Salesforce Platform
---
# StageDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

StageDefinition components are stored in the **stageDefinitions** directory. Files use the **.stageDefinition** file extension.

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

### referenceObjectField

- **Type:** string
- **Required:** Yes

### referenceObjectRecordType

- **Type:** string
- **Required:** No

### stageTransition

- **Type:** [StageTransition[]](#stagetransition-type)
- **Required:** No

### stageValue

- **Type:** [StageValue[]](#stagevalue-type)
- **Required:** No

## StageCondition Type

### Fields

#### operator

- **Type:** StageConditionOperator (enumeration of type string)
- **Required:** Yes

#### sequenceNumber

- **Type:** int
- **Required:** Yes

#### sourceField

- **Type:** string
- **Required:** Yes

#### value

- **Type:** string
- **Required:** Yes

## StageCriteria Type

### Fields

#### condition

- **Type:** [StageCondition[]](#stagecondition-type)
- **Required:** No

#### criteriaType

- **Type:** StageCriteriaType (enumeration of type string)
- **Required:** No

#### errorMessage

- **Type:** string
- **Required:** No

#### executionType

- **Type:** StageCriteriaExecType (enumeration of type string)
- **Required:** Yes

#### flowDefinitionName

- **Type:** string
- **Required:** No

#### isChildObject

- **Type:** boolean
- **Required:** No

#### logicalExpression

- **Type:** string
- **Required:** No

#### targetFieldName

- **Type:** string
- **Required:** No

#### targetObject

- **Type:** string
- **Required:** No

## StageTransition Type

### Fields

#### criteria

- **Type:** [StageCriteria[]](#stagecriteria-type)
- **Required:** No

#### customPermission

- **Type:** string
- **Required:** No

#### fromStageValue

- **Type:** string
- **Required:** Yes

#### stepGroup

- **Type:** [StgFulfillmentStepDefGrp[]](#stgfulfillmentstepdefgrp-type)
- **Required:** No

#### toStageValue

- **Type:** string
- **Required:** Yes

#### userPermission

- **Type:** StageUserPermission (enumeration of type string)
- **Required:** No

## StageValue Type

### Fields

#### criteria

- **Type:** [StageCriteria[]](#stagecriteria-type)
- **Required:** No

#### stepGroup

- **Type:** [StgFulfillmentStepDefGrp[]](#stgfulfillmentstepdefgrp-type)
- **Required:** No

#### value

- **Type:** string
- **Required:** Yes

## StgFulfillmentStepDef Type

### Fields

#### apiName

- **Type:** string
- **Required:** Yes

#### assignedToQueue

- **Type:** string
- **Required:** No

#### assignedToUser

- **Type:** string
- **Required:** No

#### dependency

- **Type:** [StgFulfillmentStepDpndDef[]](#stgfulfillmentstepdpnddef-type)
- **Required:** No

#### executeOnRule

- **Type:** string
- **Required:** No

#### flowDefinitionName

- **Type:** string
- **Required:** No

#### integrationDefinitionName

- **Type:** string
- **Required:** No

#### isAdhoc

- **Type:** boolean
- **Required:** No

#### isVisibleByExternalUsers

- **Type:** boolean
- **Required:** No

#### name

- **Type:** string
- **Required:** Yes

#### omniscriptName

- **Type:** string
- **Required:** No

#### runAsUser

- **Type:** string
- **Required:** No

#### stepType

- **Type:** string
- **Required:** Yes

## StgFulfillmentStepDefGrp Type

### Fields

#### name

- **Type:** string
- **Required:** Yes

#### step

- **Type:** [StgFulfillmentStepDef[]](#stgfulfillmentstepdef-type)
- **Required:** No

## StgFulfillmentStepDpndDef Type

### Fields

#### step

- **Type:** string
- **Required:** Yes

