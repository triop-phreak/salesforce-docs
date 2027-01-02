---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c0e8b9668118d8dd2c57ee419d51f5529608fb9de84f8447498b5a30b4bd09e
title: Run Tests in Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-connect.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72bc49cce11445f0673ccac28b51224eee6abc4deed06eabdc92dd6340ad60c3
products:
  - Agentforce
---
# Run Tests in Connect API

**important:** This page describes the legacy Testing API, which uses `AiEvaluationDefinition` and the `/einstein/ai-evaluations` resources. For new tests, use [Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md). For the new resources, see [Run Tests with Agentforce Testing Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.md).

The Connect API endpoints for Testing API focus on executing test cases, polling for results, and programmatically retrieving detailed test results.

The Testing Connect API has three endpoints:

- **Start Test**: Starts an asynchronous test on an agent. The test evaluates predesigned test cases that are deployed via Metadata API or the Testing Center.
- **Get Test Status**: Retrieves the operational status of a specific test. We designed this endpoint to poll to monitor the progress of a test.
- **Get Test Results**: Retrieves a detailed report of a test, including information on each test case and the results of all predetermined expectations.

**note:** To use Salesforce CLI to run agent tests instead of directly using Connect API, see [Run the Agent Tests with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-run.md).

## Prerequisites

To test your agents, you need predefined test cases in metadata files or generated tests from the Testing Center. Review Metadata API test definitions in [Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html). To call Testing API endpoints in Connect API, you also need an external client app and an access token. See [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md).

## Call the API

After you complete the setup steps and use Metadata API to deploy your tests, run your tests by using these three Connect API endpoints:

- Start Test: `POST …/einstein/ai-evaluations/runs`
- Get Test Status: `GET …/einstein/ai-evaluations/runs/:runId`
- Get Test Results: `GET …/einstein/ai-evaluations/runs/:runId/results`

To learn how to use Connect API, see [Connect REST API Quick Start](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart.htm).

To start a test, make a POST request to `/services/data/v63.0/einstein/ai-evaluations/runs`. Provide the name of the test definition (specified in the metadata component) in the body of the request. See [Start Test](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#start-test).

```bash
curl -X POST https://{INSTANCE_NAME}.my.salesforce.com/services/data/v63.0/einstein/ai-evaluations/runs/
     -H "Content-Type: application/json"
     -H "Authorization: Bearer {TOKEN}"
     -d '{
           "aiEvaluationDefinitionName": "{TEST_NAME}",
         }'
```

- `INSTANCE_NAME`: The instance of your Salesforce org.
- `TOKEN`: The access token obtained from [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md#create-a-token).
- `TEST_NAME`: The name of the test to start.

The response returns an evaluation ID that you can use to check the status of the test and the test results.

```json
{
  "runId": "4KBSM00000000Xt4AI",
  "status": "NEW"
}
```

To check the test status, make a GET request to `/services/data/v63.0/einstein/ai-evaluations/runs/{runId}`

The response provides information about the test. See [Get Test Status](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#get-test-status).

```json
{
  "status": "COMPLETED",
  "startTime": "2024-11-26T10:00:00Z",
  "endTime": "2024-11-26T10:30:00Z",
  "errorMessage": ""
}
```

After the test is completed, make a GET request to `/services/data/v63.0/einstein/ai-evaluations/runs/{runId}/results`

The response contains the results of the test. See [Get Test Results](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-connect-reference.html#get-test-results).

```json
{
  "status": "COMPLETED",
  "subjectName": "developer_name",
  "startTime": "2024-11-28T12:00:00Z",
  "endTime": "2024-11-28T12:05:00Z",
  "errorMessage": null,
  "testCases": [
    {
      "status": "COMPLETED",
      "testNumber": 1,
      "startTime": "2024-11-28T12:00:10Z",
      "endTime": "2024-11-28T12:00:20Z",
      "inputs": {
        "utterance": "Input used to run the agent"
      },
      "generatedData": {
        "actionsSequence": ["Action1", "Action2"],
        "outcome": "Agent response",
        "topic": "AnswerQuestionsWithKnowledge"
      },
      "testResults": [
        {
          "name": "topic_sequence_match",
          "actualValue": "Result A",
          "expectedValue": "Result A",
          "metricScore": "PASS",
          "metricLabel": "Label",
          "metricExplainability": "Measures the correctness of the result",
          "status": "COMPLETED",
          "startTime": "2024-11-28T12:00:12Z",
          "endTime": "2024-11-28T12:00:13Z",
          "errorCode": null,
          "errorMessage": null
        },
        {
          "name": "action_sequence_match",
          "actualValue": "Result B",
          "expectedValue": "Result B",
          "metricScore": "PASS",
          "metricLabel": "Label",
          "metricExplainability": "Measures the correctness of the result",
          "status": "COMPLETED",
          "startTime": "2024-11-28T12:00:14Z",
          "endTime": "2024-11-28T12:00:15Z",
          "errorCode": null,
          "errorMessage": null
        }
      ]
    },
    {
      "status": "ERROR",
      "testNumber": 2,
      "startTime": "2024-11-28T12:00:30Z",
      "endTime": "2024-11-28T12:00:40Z",
      "generatedData": {},
      "errorMessage": "Error message",
      "testResults": [
        {
          "name": "topic_sequence_match",
          "metricScore": "FAILED",
          "status": "COMPLETED",
          "startTime": "2024-11-28T12:00:32Z",
          "endTime": "2024-11-28T12:00:33Z",
          "errorCode": 1,
          "errorMessage": "Error Message"
        }
      ]
    }
  ]
}
```

### Understand the Agent Test Results

See [Use Test Results to Improve Your Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-use-results.md).

## See Also

- [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md)
- [Agentforce Testing Center Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources) in the Connect REST API Reference
- [AiEvaluationDefinition Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-metadata-reference.html)
- [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md)
