---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10e60d34378c07e5c63e5eaf15699767861ec63744ea02a7ed11fec98a932c7d
title: Run Tests with Agentforce Testing Connect API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-agentforce-connect.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a395eea2b3c2129c959aeeee47e348604a34ff02be08dcfe4d4bef044ee84fcc
products:
  - Agentforce
---
# Run Tests with Agentforce Testing Connect API

After you deploy an `AiTestingDefinition` for turn-level testing, use the `/einstein/ai-testing` Connect API resources to run it, check its status, and get its results. To create an external client app and access token, see [Set Up Authentication for Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md).

## Run Tests Workflow

1. **Start a run.** Send the API name of your deployed `AiTestingDefinition` in `testDefinitionName`. The response returns a `runId`.
2. **Poll for status.** Request the run by its `runId` until the status is `SUCCESS`, `FAILED`, or `TERMINATED`.
3. **Get the results.** Request the results for the run by its `runId`.

## Understand the Results

The results response has these parts:

- `status` is the status of the run.
- `summary` gives totals for the run, such as `totalNumberOfTestCases`.
- `testCases` has one entry per test case. Each entry has a `testCaseId`, a `testNumber`, the agent's `subjectResponse`, and a `testScorerResults` array.

Each entry in `testScorerResults` has a `scorerName` and a `scorerResponse`. The `scorerName` is a display name, such as `Task Resolution Evaluation`, not the scorer's API name, such as `task_resolution`. To identify the scorer programmatically, use `evaluationType` in the `scorerResponse`, such as `evaluator.task_resolution`.

For endpoints, request and response fields, and errors, see [Agentforce Testing Center Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources) in the Connect REST API reference.

## See Also

- [Get Started with Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md)
- [Turn-Level Testing Workflow](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-turn-level.md)
- [Build Tests with AiTestingDefinition](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-build-tests.md)
- [Test Agents](https://help.salesforce.com/s/articleView?id=ai.agent_studio_testing_center_test_agents.htm&type=5) in Salesforce Help, which covers running tests from the UI and with the Testing Center API
- [Use Test Results](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center_use_test_results.htm&type=5) in Salesforce Help
- [Use Test Results to Improve Your Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-use-results.md)
