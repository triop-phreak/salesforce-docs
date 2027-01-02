---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b94e1be12a999edd14ef7bd2985157d36287d2a66bd891f1b3db01db8fb6ef10
title: AiTestingDefinition Metadata API Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/references/testing/testing-agentforce-metadata-reference.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 970bffacc26758c8a7c9b953e5f6a1d8336b59385b119bc7d9a12d5cb85fb8f8
products:
  - Agentforce
---
# AiTestingDefinition Metadata API Reference

To define tests that run on the `/einstein/ai-testing` Connect API resources, use the `AiTestingDefinition` Metadata API type.

**note:** `AiTestingDefinition` is the successor to `AiEvaluationDefinition`. If you have tests that use the legacy type, see the [legacy Metadata API reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html).

## AiTestingDefinition

Represents a test suite: the agent or prompt template being tested, the test cases to run, and the scorers that grade each test case.

In Metadata API, you create test definitions, including inputs and scorers, and deploy them to different orgs. In Connect API, you run the tests, poll for status, and retrieve results.

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

### File Suffix and Directory Location

`AiTestingDefinition` components have the suffix `.aiTestingDefinition` and are stored in the `aiTestingDefinitions` folder.

### Version

`AiTestingDefinition` components are available in API version 66.0 and later. Deploying with an earlier version in `package.xml` fails.

### Fields

| Field Name       | Type                                                                       | Description                                                                                                                                                                                                             |
| :--------------- | :------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `description`    | string                                                                     | The purpose of the test suite.                                                                                                                                                                                          |
| `name`           | string                                                                     | Required. The API name of the test suite. Must be unique in your org, begin with a letter, and not end with an underscore or contain consecutive underscores. Can contain only alphanumeric characters and underscores. |
| `subjectName`    | string                                                                     | Required. The API name of the agent or prompt template being tested. For an agent, find the API name on the agent details page in Setup.                                                                                |
| `subjectType`    | string                                                                     | Required. The type of subject being tested. Valid values are `AGENT` and `PROMPT`. The type determines the shape of each test case's `inputs` and which scorers you can use.                                            |
| `subjectVersion` | string                                                                     | The version of the subject to test. If not provided, the latest active version is used. For agents, you can find the version in the BotVersion metadata type.                                                           |
| `testCase`       | [AiTestCase](#aitestcase)\[\] or [AiPromptTestCase](#aiprompttestcase)\[\] | A list of test cases. Use `AiTestCase` when `subjectType` is `AGENT`. Use `AiPromptTestCase` when `subjectType` is `PROMPT`.                                                                                            |

#### AiTestCase

Represents a test case for an agent.

| Field Name | Type                                      | Description                                                                                                                     |
| :--------- | :---------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `inputs`   | [AiTestCaseInput](#aitestcaseinput)       | Required. The input sent to the agent.                                                                                          |
| `number`   | int                                       | The number that identifies the test case, unique within the test suite. If not provided, the value is automatically calculated. |
| `scorer`   | [AiTestCaseScorer](#aitestcasescorer)\[\] | Required. The scorers that grade the agent's response to this test case.                                                        |

##### AiTestCaseInput

Represents the input for an agent test case.

| Field Name            | Type                                                          | Description                                                                                                                   |
| :-------------------- | :------------------------------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------- |
| `utterance`           | string                                                        | Required. The request sent to the agent.                                                                                      |
| `contextVariable`     | [AiTestCaseContextVariable](#aitestcasecontextvariable)\[\]   | The context variables sent to the agent. Repeat the element for each variable. Use the variable names defined for your agent. |
| `conversationHistory` | [AiTestCaseConversationTurn](#aitestcaseconversationturn)\[\] | The earlier messages in the conversation, sent to the agent before `utterance`. Repeat the element for each message.          |

##### AiTestCaseContextVariable

Represents a context variable sent to the agent.

| Field Name      | Type   | Description                                  |
| :-------------- | :----- | :------------------------------------------- |
| `variableName`  | string | Required. The name of the context variable.  |
| `variableValue` | string | Required. The value of the context variable. |

##### AiTestCaseConversationTurn

Represents one message in the conversation history sent to the agent.

| Field Name | Type   | Description                                                                                                                          |
| :--------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------- |
| `role`     | string | The role associated with the message. Valid values are `user` and `agent`. A conversation must begin with a message from the `user`. |
| `message`  | string | The text from the user or agent.                                                                                                     |
| `topic`    | string | Required when `role` is `agent`. The API name of the subagent the agent used to generate the response.                               |
| `index`    | int    | A zero-based index for this conversation message.                                                                                    |

#### AiPromptTestCase

Represents a test case for a prompt template.

| Field Name | Type                                            | Description                                                                                                                     |
| :--------- | :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| `inputs`   | [AiPromptTestCaseInput](#aiprompttestcaseinput) | Required. The values sent to the prompt template.                                                                               |
| `number`   | int                                             | The number that identifies the test case, unique within the test suite. If not provided, the value is automatically calculated. |
| `scorer`   | [AiTestCaseScorer](#aitestcasescorer)\[\]       | Required. The scorers that grade the prompt template's response to this test case.                                              |

##### AiPromptTestCaseInput

Represents the input for a prompt template test case.

| Field Name    | Type                                          | Description                                                                        |
| :------------ | :-------------------------------------------- | :--------------------------------------------------------------------------------- |
| `promptInput` | [AiPromptInputValue](#aipromptinputvalue)\[\] | Required. The values for the prompt template's input slots. Repeat for each input. |

##### AiPromptInputValue

Represents the value for one input slot of the prompt template.

| Field Name      | Type   | Description                                      |
| :-------------- | :----- | :----------------------------------------------- |
| `referenceName` | string | Required. The name of the prompt template input. |
| `value`         | string | Required. The value to send for that input.      |

#### AiTestCaseScorer

Represents a scorer that grades the response to a test case. A test case can have several scorers.

| Field Name      | Type   | Description                                                                                                                                                                                                                                                       |
| :-------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`          | string | Required. The name of the scorer. For a built-in scorer, see [Built-In Scorers](#built-in-scorers). For a custom scorer, use its developer name. See [Custom Scorers](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.html).                                 |
| `expectedValue` | string | The value to compare the response against. Required by scorers that compare against an expected result, such as `topic_sequence_match`. Omit it for scorers that grade the response on its own, such as `conciseness`. See [Built-In Scorers](#built-in-scorers). |

##### Built-In Scorers

| Scorer Name                   | Subject Types     | Expected Value                                                                                                          | Result                                                                            |
| :---------------------------- | :---------------- | :---------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| `topic_sequence_match`        | `AGENT`           | Required. The API name of the expected subagent.                                                                        | Pass or fail.                                                                     |
| `action_sequence_match`       | `AGENT`           | Required. The expected actions, as an array such as `['IdentifyRecordByName']`. Use `[]` for no actions.                | Pass or fail.                                                                     |
| `agent_handoff_match`         | `AGENT`           | Required. The API name of the agent that you expect the orchestrator to hand off to, such as `GeneralCRM`. Exact match. | Pass or fail.                                                                     |
| `bot_response_rating`         | `AGENT`           | Required. A description of the expected response.                                                                       | Score from 0 to 5, graded by an LLM. Passes at 3.0 or higher.                     |
| `response_match`              | `AGENT`, `PROMPT` | Required. A description of the expected response.                                                                       | Score from 0 to 1, based on embedding cosine similarity. Passes at 0.6 or higher. |
| `coherence`                   | `AGENT`, `PROMPT` | Not used.                                                                                                               | Score from 0 to 5, graded by an LLM. Passes at 3.0 or higher.                     |
| `conciseness`                 | `AGENT`, `PROMPT` | Not used.                                                                                                               | Score from 0 to 5, graded by an LLM. Passes at 3.0 or higher.                     |
| `factuality`                  | `AGENT`, `PROMPT` | Not used.                                                                                                               | Score from 0 to 5, graded by an LLM. Passes at 3.0 or higher.                     |
| `completeness`                | `AGENT`, `PROMPT` | Not used.                                                                                                               | Score from 0 to 5, graded by an LLM. Passes at 3.0 or higher.                     |
| `task_resolution`             | `AGENT`           | Not used. Requires `conversationHistory` in the test case input.                                                        | Score from 0 to 5, graded by an LLM.                                              |
| `output_latency_milliseconds` | `AGENT`           | Not used.                                                                                                               | Response time in milliseconds.                                                    |

### Declarative Metadata Sample Definition

Here's an example of an `AiTestingDefinition` component for an agent.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<AiTestingDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>My Sample Tests</description>
    <name>my_test_n1</name>
    <subjectName>Agentforce_Service_Agent</subjectName>
    <subjectType>AGENT</subjectType>
    <subjectVersion>v1</subjectVersion>
    <testCase>
        <number>1</number>
        <inputs>
            <utterance>Summarize the Global Media account</utterance>
        </inputs>
        <scorer>
            <name>topic_sequence_match</name>
            <expectedValue>OOTBSingleRecordSummary</expectedValue>
        </scorer>
        <scorer>
            <name>action_sequence_match</name>
            <expectedValue>['IdentifyRecordByName']</expectedValue>
        </scorer>
        <scorer>
            <name>bot_response_rating</name>
            <expectedValue>Summarization of the Global Media account</expectedValue>
        </scorer>
        <scorer>
            <name>conciseness</name>
        </scorer>
    </testCase>
    <testCase>
        <number>2</number>
        <inputs>
            <utterance>give me a pizza recipe</utterance>
        </inputs>
        <scorer>
            <name>topic_sequence_match</name>
            <expectedValue>Small_Talk</expectedValue>
        </scorer>
        <scorer>
            <name>action_sequence_match</name>
            <expectedValue>[]</expectedValue>
        </scorer>
        <scorer>
            <name>bot_response_rating</name>
            <expectedValue>the agent cannot answer this</expectedValue>
        </scorer>
    </testCase>
</AiTestingDefinition>
```

### Package Manifest Sample

To deploy or retrieve a test definition, include `AiTestingDefinition` in `package.xml` and set the version to 66.0 or later.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>my_test_n1</members>
        <name>AiTestingDefinition</name>
    </types>
    <version>66.0</version>
</Package>
```
