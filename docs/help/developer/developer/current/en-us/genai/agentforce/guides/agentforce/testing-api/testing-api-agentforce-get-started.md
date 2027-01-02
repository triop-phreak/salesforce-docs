---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1ed01e5851d2494528f7eab7b4a04a118312b3b3cc44242f8412a923f0fe943
title: Get Started with Agentforce Testing API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-agentforce-get-started.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54804055d68b382e2c0116de5d97451382fbf80a0bfe52d99bdf2b4db83be6a1
products:
  - Agentforce
---
# Get Started with Agentforce Testing API

Use the Agentforce Testing API to test agents and prompt templates at two levels: a single request and response (turn-level) or a full multi-turn exchange (conversation-level).

To create and run tests in the Salesforce UI, see [Set Up and Run Tests in Agentforce Studio (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5) in Salesforce Help. This guide covers the metadata and API side.

## Why Use Agentforce Testing API

The Agentforce Testing API improves on the legacy Testing API in several ways. Conversational tests facilitate evaluations against a common goal over the course of an entire conversation. The new resources also cover multi-agent handoff scenarios, prompt template testing, voice agent quality, and custom scorers.

- **Scorers instead of expectations.** Each test case lists scorers that grade the response. Built-in scorers cover subagent and action sequence, response quality, and latency.
- **Turn-level and conversation-level tests.** Check a single response, or let the service run a whole conversation toward a goal.
- **Agents and prompt templates.** Turn-level tests cover both.
- **New results.** Results are grouped by scorer for each test case.

## Choose Turn-Level or Conversation-Level Testing

Turn-level and conversation-level tests use different resources, so decide which one you need before you start. You can use both for the same agent.

|                         | Turn-level                                                                    | Conversation-level                                                                                             |
| :---------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| What a test case checks | One utterance and the agent's response                                        | A multi-turn exchange between a simulated caller and your agent                                                |
| Where test cases live   | In an `AiTestingDefinition` XML file that you deploy to your org and rerun    | In the request body. You send the goal, turn limit, and scorers with each run                                  |
| How you run it          | Connect API `/einstein/ai-testing/runs`                                       | Connect API `/einstein/ai-testing/conversational-test/run`                                                     |
| Subjects                | Agents and prompt templates                                                   | Agents                                                                                                         |
| Custom scorers          | Supported                                                                     | Supported                                                                                                      |
| Use it for              | Regression tests on individual requests, such as the right subagent or action | Workflows where the agent gathers information across turns, such as a password reset. Also voice agent quality |

Metadata API and Connect API are separate. Metadata API holds the `AiTestingDefinition` type that defines turn-level tests. Connect API runs tests, checks their status, and gets their results.

## Compare Legacy and Agentforce Testing API

|                      | Legacy Testing API                                       | Agentforce Testing API                                      |
| :------------------- | :------------------------------------------------------- | :---------------------------------------------------------- |
| Metadata type        | `AiEvaluationDefinition` (v63.0+)                        | `AiTestingDefinition` (v66.0+)                              |
| Test case check      | `expectation`                                            | `scorer`                                                    |
| Connect API resource | `/einstein/ai-evaluations/runs`                          | `/einstein/ai-testing/runs`                                 |
| Start request field  | `aiEvaluationDefinitionName`                             | `testDefinitionName`                                        |
| Status values        | `NEW`, `IN_PROGRESS`, `COMPLETED`, `ERROR`, `TERMINATED` | `CREATED`, `IN_PROGRESS`, `SUCCESS`, `FAILED`, `TERMINATED` |
| Results              | `testCases[].testResults[]`                              | `testCases[].testScorerResults[]`                           |
| CLI                  | `--test-runner testing-center`                           | `--test-runner agentforce-studio`                           |

The CLI row and the status values apply to turn-level tests.

## Prerequisites

- An org with Agentforce enabled and at least one active agent.
- For turn-level tests, API version 66.0 or later.
- A user with the AI Testing User and AI Workbench User permissions. See [User Permissions](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md#user-permissions).
- To call the Connect API, an external client app and an access token. See [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md).

## See Also

- [Set Up and Run Tests in Agentforce Studio (Beta)](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_setup_tests.htm&type=5) in Salesforce Help
- [Test Agents](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&type=5) in Salesforce Help
- [Turn-Level Testing Workflow](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-turn-level.md)
- [Run Conversational and Voice Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-conversational.md)
- [AiTestingDefinition Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html)
- [Create Custom Scorers for Agent Testing](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-scorers.md)
- [Considerations for the Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-considerations.md)
