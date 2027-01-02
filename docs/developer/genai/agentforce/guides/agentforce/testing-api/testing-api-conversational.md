---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0aa7a310b936cbfdc37eef6fe2c5915f4612c5ed1a4b6c31cea3b297439231
title: Run Conversational and Voice Tests in Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-conversational.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-conversational.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45021b17a90ca7b34b03b007f7af1bbf50b8bc0577b84d46fbd44c8b56dce3c9
products:
  - Agentforce
---
# Run Conversational and Voice Tests in Connect API

A conversational test evaluates a multi-turn exchange between a simulated caller and your agent, rather than a single utterance. Give the test a goal and a turn budget, and the service drives the conversation to completion, then scores the result. When you test a voice agent, you can capture voice quality metrics, such as how the agent paces its speech and how it handles interruptions, in addition to the standard scorers.

Use conversational tests when a single request-and-response check isn't enough: password resets, guided troubleshooting, or any workflow where the agent must gather information across several turns. Use voice metrics when you're validating a voice agent and need to measure the caller experience, not just the correctness of the final answer.

The primary conversational test flow uses three Connect API endpoints:

- **Run Conversational Test**: Starts an asynchronous multi-turn test and returns the workbook (test suite), worksheet (run status), and row IDs that identify the run.
- **Get Conversational Test Status**: Polls the run to monitor its progress.
- **Get Conversational Test Results**: Retrieves the detailed results after the run completes.

You can also run ephemeral conversational tests to iterate and tune test suites (workbooks) without saving them to your org. See the [reference guide](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources/operation/runEphemeralConversationTest) for the ephemeral endpoint and request schema.

**note:** To run agent tests from the Salesforce UI instead of directly using Connect API, see [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm). To run tests from the command line, see [Run the Agent Tests with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-run.md).

## Prerequisites

Conversational tests use the same authentication as the rest of Testing API. Before you call these endpoints, create an external client app and mint an access token by following the steps in [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md). Conversational tests also require API version 67.0 or later. The examples in this topic use version 68.0. You also need the IDs of the agent and the agent version you want to test.

### Get the Agent and Agent Version IDs

`agentId` is the ID of the agent's `BotDefinition` record, and `agentVersionId` is the ID of a `BotVersion` record. To find both, run this SOQL query, replacing `{AGENT_API_NAME}` with your agent's API name.

```sql
SELECT Id, DeveloperName, (SELECT Id, VersionNumber, Status FROM BotVersions)
FROM BotDefinition
WHERE DeveloperName = '{AGENT_API_NAME}'
```

For example, with Salesforce CLI:

```bash
sf data query --target-org <org-alias> --query "SELECT Id, DeveloperName, (SELECT Id, VersionNumber, Status FROM BotVersions) FROM BotDefinition WHERE DeveloperName = '{AGENT_API_NAME}'"
```

The top-level `Id` is the `agentId`. Each entry in `BotVersions` has an `Id` you can use as the `agentVersionId`. Choose the version with `Status` set to `Active`.

## Understand Workbooks and Worksheets

The Connect API responses and URLs for conversational tests refer to three related resources: workbooks, worksheets, and rows.

- **Workbook**: The test suite. A workbook holds the test definitions that you run, and you name it when you start a run with `workbookName`.
- **Worksheet**: The run state of a test suite. A worksheet represents either the current run or a stored run from the run history. Use the `worksheetId` to check the status and get the results of a run.
- **Row**: The run of a single test case within a worksheet. A worksheet can contain multiple rows, and each row lays out its input, the agent's run, and the result for each scorer as columns. Use the `rowId` with the `worksheetId` to check the status and get the results of one test case.

In other words, the workbook is what you test, the worksheet is what happened when you tested it, and each row is the outcome for one test case. Running the same workbook again produces a new worksheet, and you can use an earlier worksheet's ID to look up the results of that earlier run.

## Conversation-Level Testing Workflow

1. **Start a run.** Send the goal, maximum turns, and scorers in the request body. There's no metadata to deploy.
2. **Poll for status.** Check the run's worksheet until the run completes.
3. **Get the results.** Read one result per scorer, plus voice metrics for voice agents.

See [Run Conversational and Voice Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-conversational.md).

## Run a Conversational Test

To start a test, make a POST request to `/services/data/v68.0/einstein/ai-testing/conversational-test/run`. In the request body, identify the agent, name the workbook (test suite) to store the test in, and define the test case, its goal, the maximum number of turns, and the scorers to apply.

```bash
curl -X POST https://{INSTANCE_NAME}.my.salesforce.com/services/data/v68.0/einstein/ai-testing/conversational-test/run \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer {TOKEN}" \
     -d '{
           "workbookName": "Password_Reset_Regression",
           "agentId": "0Xxxx0000000001CAA",
           "evaluationMode": "TEXT",
           "description": "Password reset regression test",
           "testCase": {
             "number": 1,
             "goal": "Help me reset my password",
             "inputs": [{ "contextVariables": [] }],
             "maxTurns": 15,
             "scorers": [
               { "name": "coherence" },
               { "name": "response_match", "expectedValue": "password reset" }
             ]
           }
         }'
```

- `INSTANCE_NAME`: The instance of your Salesforce org.
- `TOKEN`: The access token obtained during setup.

`testCase.inputs` is required and must contain at least one entry. Use `contextVariables` to pass context variable values to the agent, or leave it empty as shown. If you omit `inputs`, the request fails with a 400 error: `Test case must have at least one input`.

The response returns the identifiers for the new run. Because the test runs asynchronously, the status is `IN_PROGRESS` until the conversation completes. Save the `worksheetId` and `rowId`—you need both to check status and retrieve results. The worksheet tracks the state of this run, so you use its ID in the status and results requests.

```json
{
  "workbookId": "1W4xx0000000001CAA",
  "workbookName": "Password_Reset_Regression",
  "worksheetId": "1W5xx0000000001CAA",
  "rowId": "1W6xx0000000001CAA",
  "status": "IN_PROGRESS",
  "errorMessage": null,
  "runningTestSuites": null
}
```

For the full request and response schema, including the test case object and all top-level parameters, see [Run Conversational Test](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#run-conversational-test).

## Test a Voice Agent

To evaluate a voice agent, set `evaluationMode` to `TEXT_VOICE` and specify a `voiceMode`. To collect voice quality metrics, add a `voiceMetrics` array that lists the metric suites you want to measure.

```bash
curl -X POST https://{INSTANCE_NAME}.my.salesforce.com/services/data/v68.0/einstein/ai-testing/conversational-test/run \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer {TOKEN}" \
     -d '{
           "workbookName": "Voice_Password_Reset",
           "agentId": "0Xxxx0000000001CAA",
           "evaluationMode": "TEXT_VOICE",
           "voiceMode": "LIVE",
           "persona": "DEFAULT",
           "voiceMetrics": ["pacing_and_gaps", "interruption_quality"],
           "testCase": {
             "number": 1,
             "goal": "Help me reset my password",
             "inputs": [{ "contextVariables": [] }],
             "maxTurns": 15,
             "scorers": [
               { "name": "coherence" }
             ]
           }
         }'
```

### Voice Metrics

The `voiceMetrics` array accepts these values. You can request one or both in the same test.

| Metric                 | What it measures                                                                                                                                                              |
| :--------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pacing_and_gaps`      | Conversational pacing and timing, including speaking rate (words per minute), utterance length, inter-turn gaps, dead air, and time-to-first-audio (TTFA) latency.            |
| `interruption_quality` | How the agent and caller handle interruptions (barge-in). Reports when the agent or the caller cuts in and the overlap count—the number of times both speak at the same time. |

Voice metrics require a voice run, so `evaluationMode` must be `TEXT_VOICE` and `voiceMode` must be set. If you request voice metrics without a voice run, they aren't evaluated.

## Get Conversational Test Status

The test runs asynchronously, so poll for status until the run completes. Make a GET request to `/services/data/v68.0/einstein/ai-testing/test-status/{worksheetId}/rows/{rowId}`, using the IDs returned when you started the run. The `worksheetId` identifies the worksheet, which holds the run's status.

```bash
curl https://{INSTANCE_NAME}.my.salesforce.com/services/data/v68.0/einstein/ai-testing/test-status/{worksheetId}/rows/{rowId} \
     -H "Authorization: Bearer {TOKEN}"
```

The response reports an `overallStatus` for the row and a per-column status. Continue polling while `overallStatus` is `IN_PROGRESS`.

```json
{
  "cellStatuses": [
    {
      "columnId": "1W5RZ000000nHan0AE",
      "columnName": "Utterance",
      "columnType": "TEXT",
      "status": "COMPLETE"
    },
    {
      "columnId": "1W5RZ000000nHap0AE",
      "columnName": "Agent Test",
      "columnType": "AGENT_TEST",
      "status": "IN_PROGRESS"
    }
  ],
  "overallStatus": "IN_PROGRESS",
  "rowId": "1W6RZ00000042Cv0AI",
  "worksheetId": "1W1RZ000000kEBG0A2"
}
```

For the full response schema, see [Get Conversational Test Status](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#get-conversational-test-status).

## Get Conversational Test Results

After `overallStatus` is complete, retrieve the results by making a GET request to `/services/data/v68.0/einstein/ai-testing/test-results/{worksheetId}/rows/{rowId}`.

```bash
curl https://{INSTANCE_NAME}.my.salesforce.com/services/data/v68.0/einstein/ai-testing/test-results/{worksheetId}/rows/{rowId} \
     -H "Authorization: Bearer {TOKEN}"
```

The response returns the row's results as a set of columns. Each column carries a `displayContent` value for quick reading and a `fullContent` value with the complete structured result. Each scorer you defined appears as an `EVALUATION` column, and each voice metric suite you requested appears as an additional evaluation column.

When you request `pacing_and_gaps`, the result includes a session-level pacing analysis—speaking rate, utterance length, inter-turn gaps, dead air, and time-to-first-audio latency. For the full field list, see [Voice Metric Result: pacing_and_gaps](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#voice-metric-result-pacing_and_gaps).

```json
{
  "columns": [
    {
      "columnId": "1W5RZ000000nHan0AE",
      "columnName": "Utterance",
      "columnType": "TEXT",
      "displayContent": "Help me reset my password",
      "fullContent": "{\"content\":\"Help me reset my password\",\"schema\":{\"type\":\"STRING\"}}",
      "status": "COMPLETE",
      "statusMessage": null
    },
    {
      "columnId": "1W5RZ000000nHaq0AE",
      "columnName": "Coherence Evaluation",
      "columnType": "EVALUATION",
      "displayContent": null,
      "fullContent": null,
      "status": "COMPLETE",
      "statusMessage": null
    }
  ],
  "overallStatus": "COMPLETE",
  "rowId": "1W6RZ00000042Cv0AI",
  "worksheetId": "1W1RZ000000kEBG0A2"
}
```

For the full response schema, see [Get Conversational Test Results](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#get-conversational-test-results).

### Understand the Agent Test Results

See [Use Test Results to Improve Your Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-use-results.md).

## See Also

- [Agentforce Testing Center Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources) in the Connect REST API Reference
- [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md)
- [Run Tests with Agentforce Testing Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.md)
- [Build Tests with AiTestingDefinition](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-build-tests.md)
