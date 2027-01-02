---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df7cbcf160e37177e3625d754d6c061489449a1be5d12841165e1cc951ff5f5e
title: AiTestingDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aitestingdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aitestingdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 301fbc5de5514759fa2014d2f79debb1f5d34aef4fbd8780ad4288f0be656e75
products:
  - Salesforce Platform
---

# AiTestingDefinition

Represents a testing definition for an AI subject. The definition includes the subject name, type, and version, and the test cases and test type.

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
- **Description:** The API name that identifies this AiTestingDefinition component.

### subjectName

- **Type:** string
- **Required:** No
- **Description:** The name of the tested subject.

### subjectType

- **Type:** string
- **Required:** No
- **Description:** The type of the tested subject.

### subjectVersion

- **Type:** string
- **Required:** No
- **Description:** The version of the tested subject.

### testCase

- **Type:** [AiTestCase[]](#aitestcase-type)
- **Required:** No
- **Description:** Represents the AiTestCase components that define the test cases in this testing definition. Multiple entries are allowed.

### testType

- **Type:** string
- **Required:** No
- **Description:** The type of testing that this definition performs.

## AiScorer Type

Represents a scoring configuration that evaluates AI model outputs, defined by a scorer type, an expected value, and a label.

### Fields

#### expectedValue

- **Type:** string
- **Required:** No
- **Description:** The expected output value used to evaluate the scorer's results.

#### label

- **Type:** string
- **Required:** No
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### name

- **Type:** string
- **Required:** No
- **Description:** The name that identifies this AiScorer component.

#### scorerType

- **Type:** string
- **Required:** No
- **Description:** The type of the scorer, which determines the scoring method that this AiScorer component applies.

## AiTestCase Type

Represents a test case that evaluates AI behavior. The test case includes input values, a case number, and scorers that assess results.

### Fields

#### inputs

- **Type:** [AiTestCaseInput[]](#aitestcaseinput-type)
- **Required:** No
- **Description:** Represents the AiTestCaseInput elements that define the input data for the test case. Multiple entries are allowed.

#### number

- **Type:** int
- **Required:** No
- **Description:** The number assigned to this test case within its containing component.

#### scorer

- **Type:** [AiScorer[]](#aiscorer-type)
- **Required:** No
- **Description:** Represents the AiScorer elements that define the scoring criteria for this test case. Multiple entries are allowed.

## AiTestCaseContextVar Type

Represents a context variable for an AI test case. The context variable stores a name and the value that the test uses during execution.

### Fields

#### variableName

- **Type:** string
- **Required:** No
- **Description:** The name of the context variable used in the test case.

#### variableValue

- **Type:** string
- **Required:** No
- **Description:** The value assigned to the context variable during test case execution.

## AiTestCaseConvHistory Type

Represents a conversation history entry for an AI test case. The entry stores a message, the participant's role, the topic, and the message's index within the conversation.

### Fields

#### index

- **Type:** int
- **Required:** No
- **Description:** The zero-based position of this entry within the test case's message sequence.

#### message

- **Type:** string
- **Required:** No
- **Description:** The text of the conversation turn for this history entry.

#### role

- **Type:** string
- **Required:** No
- **Description:** The participant role for this conversation turn, such as user or AI agent.

#### topic

- **Type:** string
- **Required:** No
- **Description:** The topic of this conversation history entry.

## AiTestCaseInput Type

Represents the input parameters for an AI test case, such as context variables, conversation goals, conversation history, prompt inputs, and utterances.

### Fields

#### contextVariable

- **Type:** [AiTestCaseContextVar[]](#aitestcasecontextvar-type)
- **Required:** No
- **Description:** Represents the AiTestCaseContextVar entries that define the context variables and values for the test case. Multiple entries are allowed.

#### conversationGoal

- **Type:** string
- **Required:** No
- **Description:** The goal of the conversation, supplied as input to the test case.

#### conversationHistory

- **Type:** [AiTestCaseConvHistory[]](#aitestcaseconvhistory-type)
- **Required:** No
- **Description:** Represents the AiTestCaseConvHistory entries that define the prior conversation turns for the test case. Multiple entries are allowed.

#### promptInput

- **Type:** [AiTestCasePromptInput[]](#aitestcasepromptinput-type)
- **Required:** No
- **Description:** Represents the AiTestCasePromptInput entries that define the prompt template input values for the test case. Multiple entries are allowed.

#### utterance

- **Type:** string
- **Required:** No
- **Description:** The user utterance supplied as input to the test case.

## AiTestCasePromptInput Type

Represents a prompt input parameter for an AI test case. The parameter stores a reference name and its value.

### Fields

#### referenceName

- **Type:** string
- **Required:** No
- **Description:** The reference name that identifies this prompt input within the test case and associates its value with a variable or placeholder in the prompt template.

#### value

- **Type:** string
- **Required:** No
- **Description:** The value that the test case assigns to the referenced variable or placeholder during evaluation.

