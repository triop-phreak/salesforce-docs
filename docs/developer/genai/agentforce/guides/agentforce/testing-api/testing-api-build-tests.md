---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a30a4347f6b160eca25fe239ca9ac075fdedc18c0e258ece8b17ff2909ebb3a
title: Build Tests in Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-build-tests.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ac51cd807a1f79ed99c53f388718e188a258cd5511b6a65d82732083b095889
products:
  - Agentforce
---
# Build Tests in Metadata API

**important:** This page describes the legacy Testing API, which uses `AiEvaluationDefinition` and the `/einstein/ai-evaluations` resources. For new tests, use [Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md). For the new metadata type, see [AiTestingDefinition](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html).

To define tests, use the `AiEvaluationDefinition` Metadata API type. To learn how to use Metadata API, see [Quick Start: Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_quickstart_retrieve.htm).

**note:** To use Salesforce CLI to create agent tests instead of directly using Metadata API, see [Test an Agent with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test.md).

The `AiEvaluationDefinition` metadata type contains a set of test cases. Each test case takes inputs (including an utterance) and contains a set of expectations (such as an expected action sequence) for the response.

## Test Case Inputs

Test cases can include various types of inputs. The primary input is an utterance, but you can also include context variables and conversation history to evaluate agent responses in complex scenarios.

### Context Variables

In addition to an utterance, a test case input can contain context variables. These variables allow you to create more nuanced tests on how agents behave in different contexts, and determine the overall robustness of an agent in scenarios that better simulate a production environment.

For more information on context variables, see the [Standard Variable Reference](https://help.salesforce.com/s/articleView?id=ai.agent_variables_ref.htm).

**note:** By default, context variables are immutable and are only set at the beginning of an agent session. The only context variable that is editable after a session begins is `EndUserLanguage`.

### Conversation History

In addition to context variables and an utterance, you can add the conversation history to the test definition as input. Passing the conversation history into the testing service adds additional context that enables multi-turn testing. Instead of testing single shot utterance-response pairs, you can now test utterances within the context of a conversation.

To add conversation history to your test definition, add the messages from the conversation within `inputs` as shown. Each `conversationHistory` includes the role of the message sender, the message text, the subagent used if the role is agent, and the index of the message in the conversation.

```
<inputs>
  <conversationHistory>
    <role>user</role>
    <message>Show me all accounts</message>
    <index>0</index>
  </conversationHistory>
  <conversationHistory>
    <role>agent</role>
    <message>You have account A, account B, and account C.</message>
    <topic>EmployeeCopilot__GeneralCRM</topic>
    <index>1</index>
  </conversationHistory>
</inputs>
```

For more information on the fields required for conversation history, see the [Testing API Metadata Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html).

## Example Metadata Test Definition

‌This sample XML `AiEvaluationDefinition` has two test cases for the `Agentforce_for_Salesforce` agent. The first test case provides an utterance (“Summarize the Global Media account”) and defines multiple expectations for the response.

1. The first expectation verifies that the `OOTBSingleRecordSummary` subagent is used.
2. The second expectation verifies that the `IdentifyRecordByName` action is used.
3. The third expectation includes a string that's expected in the test response.
4. The fourth expectation uses the `conciseness` quality metric to gauge whether the generated answer is brief but comprehensive. Shorter is better.

```xml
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
          <contextVariable>
            <variableName>OrchestrationStage</variableName>
            <variableValue>001SB00000MC0yrYAD_test</variableValue>
          </contextVariable>
          <contextVariable>
            <variableName>EndUserLanguage</variableName>
            <variableValue>Spanish</variableValue>
          </contextVariable>
        </inputs>
        <expectation>
            <name>topic_sequence_match</name>
            <expectedValue>OOTBSingleRecordSummary</expectedValue>
        </expectation>
        <expectation>
            <name>action_sequence_match</name>
            <expectedValue>["IdentifyRecordByName"]</expectedValue>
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
            <expectedValue>the agent cant answer this</expectedValue>
        </expectation>
    </testCase>
</AiEvaluationDefinition>
```

See [AiEvaluationDefinition](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html#aievaluationdefinition).

To deploy metadata components with Salesforce CLI, [Deploy and Run Tests in the Command Line](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-cli.md).

## See Also

- [Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html)
- [Run Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-connect.md)
