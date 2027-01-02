---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ccb2656328ff1df77818852b7bb58b73634559f4fb432696a782519d0c0d7e8
title: AiEvaluationDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-aievaluationdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-aievaluationdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b53f2b9b72d9221217dc3963fad8e34d379f5afa4eb0778f9da7affb1f16d106
products:
  - Salesforce Platform
---

# AiEvaluationDefinition

Represents an agent evaluation, including subject metadata and a set of test cases.

In Metadata API, you can create test definitions, including specifying inputs and expected outcomes, and deploy them to different orgs. In Connect API, you can execute test scenarios, poll for results, and retrieve test outcomes.

 For more information on testing agents, see the [Testing API Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide/testing-api.html).

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AiEvaluationDefinition components have the suffix `.aiEvaluationDefinition` and are stored in the `aiEvaluationDefinitions` folder.

## Version

Introduced in API version 63.0.

Individual fields may have specific minimum API version requirements as noted in the field descriptions.

## Special Access Rules

AiEvaluationDefinition is available only if Agentforce is enabled. See [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm) in Salesforce Help.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The purpose of the test.

### name

- **Type:** string
- **Required:** No
- **Description:** Required. The API name of the test. Can contain only underscores and alphanumeric characters and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### subjectName

- **Type:** string
- **Required:** No
- **Description:** Required. A unique identifier for the agent being tested. Make sure that this identifier matches the API name of the agent, which you can find on the agent details page in Setup.

### subjectType

- **Type:** string
- **Required:** No
- **Description:** Required. The type of subject being tested. The only currently supported value is `AGENT`.

### subjectVersion

- **Type:** string
- **Required:** No
- **Description:** The agent version to test. If not provided, the latest active version is used by default. You can find the version in the BotVersion metadata type.

### testCase

- **Type:** [AiEvaluationTestCase[]](#aievaluationtestcase-type)
- **Required:** No
- **Description:** A list of test cases.

## AiEvalCopilotTestCaseCntxtVar Type

An XML array of context variables sent to the agent.

### Fields

#### variableName

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the context variable.

#### variableValue

- **Type:** string
- **Required:** No
- **Description:** Required. The value of the context variable.

## AiEvalCopilotTestCaseConv Type

An XML array of conversation history sent to the agent.

### Fields

#### index

- **Type:** int
- **Required:** No
- **Description:** A zero based index for this conversation message.

#### message

- **Type:** string
- **Required:** No
- **Description:** The text from the user or agent.

#### role

- **Type:** string
- **Required:** No
- **Description:** The role associated with a message. Valid values are `user` or `agent`. A conversation must begin with a message from the `user`.

#### topic

- **Type:** string
- **Required:** No
- **Description:** Required for `agent` messages. Represents the topic the agent used to generate a response.

## AiEvaluationAgentTestCaseInput Type

Represents the inputs for a test case, including variables, conversation history, and the utterance.

### Fields

#### contextVariable

- **Type:** [AiEvalCopilotTestCaseCntxtVar[]](#aievalcopilottestcasecntxtvar-type)
- **Required:** No
- **Description:** An XML array of context variables sent to the agent.

#### conversationHistory

- **Type:** [AiEvalCopilotTestCaseConv[]](#aievalcopilottestcaseconv-type)
- **Required:** No
- **Description:** An XML array of conversation history elements sent to the agent.

#### utterance

- **Type:** string
- **Required:** No
- **Description:** Required. The request sent to the agent.

## AiEvaluationExpectation Type

Represents the expected outcome for a test case.

### Fields

#### expectedValue

- **Type:** string
- **Required:** No
- **Description:** The expected outcome of the test. The format of this field depends on the value of the name field. The expected outcome is compared against the response generated when you run the test using [Connect REST API](https://developer.salesforce.com/docs/einstein/genai/guide/testing-api-connect.html)

#### label

- **Type:** string
- **Required:** No
- **Description:** An optional label for an expectation. Typically added when using the same custom expectation name multiple times in a test case. If provided, this label appears in the test results; otherwise, the expectation name appears.

#### name

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Required. The expectation name.
- **Possible values:**
  - **topic_sequence_match** — The `expectedValue` field value is a string representing the topic that the agent is expected to use, such as `OOTBSingleRecordSummary`. For a list of agent topics, see Standard Agent Topic Reference in Salesforce Help.
  - **action_sequence_match** — The `expectedValue` field value is a `string[]` representing a list of actions that you expect the artifact to take during the test, such as `['IdentifyRecordByName', 'action2']`. For a list of agent actions, see Standard Agent Action Reference in Salesforce Help. This option was previously called `action_sequence_match`.
  - **bot_response_rating** — The `expectedValue` field value is a string representing the expected response generated by the artifact, such as `Summarization of the Global Media account`.
  - **coherence** — A generated answer is coherent if it’s easy to understand and has no grammatical errors. If you use this quality check, you don't need an `expectedValue` field value.
  - **completeness** — A generated answer is complete if it includes all the essential information. If you use this quality check, you don't need an `expectedValue` field value.
  - **conciseness** — A generated answer is concise if it's brief but comprehensive. Shorter is better. If you use this quality check, you don't need an `expectedValue` field value.
  - **output_latency_milliseconds** — Latency in milliseconds from sending a request until a response is received. If you use this quality check, you don't need an `expectedValue` field value.
  - **string_comparison** — A custom evaluation criteria that tests a response for a specified string value.
  - **numeric_comparison** — A custom evaluation criteria that tests a response for a specified numeric value.

#### parameter

- **Type:** [AiEvaluationTestCaseCritParam[]](#aievaluationtestcasecritparam-type)
- **Required:** No
- **Description:** Required for custom test criteria. An array of parameters for the specific custom criteria defined by `expectation.name`. This field replaces `expectedValue` for custom test criteria.

## AiEvaluationTestCase Type

Represents a test case.

### Fields

#### expectation

- **Type:** [AiEvaluationExpectation[]](#aievaluationexpectation-type)
- **Required:** No
- **Description:** The criteria used to test the artifact's responses.

#### inputs

- **Type:** [AiEvaluationAgentTestCaseInput[]](#aievaluationagenttestcaseinput-type)
- **Required:** No
- **Description:** The specific input provided to the artifact being tested.

#### number

- **Type:** int
- **Required:** No
- **Description:** The unique number for the test case. If not provided, the value is automatically calculated.

## AiEvaluationTestCaseCritParam Type

Defines a criterion parameter for expectations, including name, value, and whether it references another value.

### Version

Introduced in API version 64.0.

### Fields

#### isReference

- **Type:** boolean
- **Required:** Yes
- **Description:** If `true`, indicates that value is a `JSONPath` expression referencing runtime data from the `generatedData` object returned by the Get Test Results resource. If `true`, the value must be a `JSONPath` string. The default value is `false`.

#### name

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required for custom evaluation criteria. The name of the parameter required by the evaluation. Valid values are: `operator`—type of comparison; `actual`—runtime value to evaluate; `expected`—target value to compare against. For `operator`, valid options include:
- **Possible values:**
  - **equals** — Checks if the `actual` value exactly matches the `expected` value (string or numeric).
  - **contains** — Checks if the `actual` string contains the `expected` string.
  - **startswith** — Checks if the `actual` string begins with the `expected` string.
  - **endswith** — Checks if the `actual` string ends with the `expected` string.
  - **greater_than_or_equal** — Checks if the numeric `actual` value is greater than or equal to the numeric `expected` value (`>=`).
  - **greater_than** — Checks if the numeric `actual` value is greater than the numeric `expected` value (`>`).
  - **less_than** — Checks if the numeric `actual` value is less than the numeric `expected` value (`<`).
  - **less_than_or_equal** — Checks if the numeric `actual` value is less than or equal to the numeric `expected` value (`<=`).

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required for custom evaluation criteria. The value for the parameter. This field can be a literal value or a `JSONPath` expression if `isReference` is `true`. Typically, JSONPath expressions are used to dynamically retrieve `actual` parameters.

## Declarative Metadata Sample Definition

Here's an example of an AiEvaluationDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AiEvaluationDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>My Sample Tests</description>
    <name>my_test_n1</name>
    <subjectName>Agentforce_for_Salesforce</subjectName>
    <subjectType>AGENT</subjectType>
    <subjectVersion>v1</subjectVersion>
    <testCase>
        <number>1</number>
        <inputs>
          <utterance>Summarize the Global Media account</utterance>
        </inputs>
        <expectation>
            <name>topic_sequence_match</name>
            <expectedValue>OOTBSingleRecordSummary</expectedValue>
        </expectation>
        <expectation>
            <name>action_sequence_match</name>
            <expectedValue>['IdentifyRecordByName']</expectedValue>
        </expectation>
        <expectation>
            <name>bot_response_rating</name>
            <expectedValue>Summarization of the Global Media account</expectedValue>
        </expectation>
        <expectation>
            <name>conciseness</name>
        </expectation>
    </testCase>
    <testCase>
        <number>2</number>
        <inputs>
          <utterance>give me a pizza recipe</utterance>
        </inputs>
        <expectation>
            <name>topic_sequence_match</name>
            <expectedValue>Small_Talk</expectedValue>
        </expectation>
        <expectation>
            <name>action_sequence_match</name>
            <expectedValue>[]</expectedValue>
        </expectation>
        <expectation>
            <name>bot_response_rating</name>
            <expectedValue>the agent cannot answer this</expectedValue>
        </expectation>
    </testCase>
</AiEvaluationDefinition>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

