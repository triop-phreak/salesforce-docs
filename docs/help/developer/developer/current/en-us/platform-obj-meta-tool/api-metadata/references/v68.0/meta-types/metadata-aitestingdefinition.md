---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ae7138d060f789bf21b097c87a1d69219c4d1e482c589e84410b91d6d888b3f
title: AiTestingDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-aitestingdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aitestingdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 633aa6679bce344a5ed4cc845b9b0bb37fce5316fa143e0afc90d354ab347df3
products:
  - Salesforce Platform
---
# AiTestingDefinition

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

### name

- **Type:** string
- **Required:** No

### subjectName

- **Type:** string
- **Required:** No

### subjectType

- **Type:** string
- **Required:** No

### subjectVersion

- **Type:** string
- **Required:** No

### testCase

- **Type:** [AiTestCase[]](#aitestcase-type)
- **Required:** No

### testType

- **Type:** string
- **Required:** No

## AiScorer Type

### Fields

#### expectedValue

- **Type:** string
- **Required:** No

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### name

- **Type:** string
- **Required:** No

#### scorerType

- **Type:** string
- **Required:** No

## AiTestCase Type

### Fields

#### inputs

- **Type:** [AiTestCaseInput[]](#aitestcaseinput-type)
- **Required:** No

#### number

- **Type:** int
- **Required:** No

#### scorer

- **Type:** [AiScorer[]](#aiscorer-type)
- **Required:** No

## AiTestCaseContextVar Type

### Fields

#### variableName

- **Type:** string
- **Required:** No

#### variableValue

- **Type:** string
- **Required:** No

## AiTestCaseConvHistory Type

### Fields

#### index

- **Type:** int
- **Required:** No

#### message

- **Type:** string
- **Required:** No

#### role

- **Type:** string
- **Required:** No

#### topic

- **Type:** string
- **Required:** No

## AiTestCaseInput Type

### Fields

#### contextVariable

- **Type:** [AiTestCaseContextVar[]](#aitestcasecontextvar-type)
- **Required:** No

#### conversationGoal

- **Type:** string
- **Required:** No

#### conversationHistory

- **Type:** [AiTestCaseConvHistory[]](#aitestcaseconvhistory-type)
- **Required:** No

#### promptInput

- **Type:** [AiTestCasePromptInput[]](#aitestcasepromptinput-type)
- **Required:** No

#### utterance

- **Type:** string
- **Required:** No

## AiTestCasePromptInput Type

### Fields

#### referenceName

- **Type:** string
- **Required:** No

#### value

- **Type:** string
- **Required:** No

