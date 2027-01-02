---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99edd9f88533ccae420293f0159abd6c508dd898b9423d06ea189a853e0fddf0
title: Deploy and Run Tests in the Command Line
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-cli.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-cli.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 401bf81130113663b43ad4c3a20fa2cb49a41826c6dc32852a10c34fc1233dc0
products:
  - Agentforce
---
# Deploy and Run Tests in the Command Line

**important:** This page describes testing with the legacy Testing API (`AiEvaluationDefinition`). To run Agentforce Testing API tests (`AiTestingDefinition`) from the command line, use `--test-runner agentforce-studio`. See [Get Started with Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md).

This topic outlines how to use the Testing API directly in the command line with the [Agentforce Vibes Extension](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-overview.html) and [Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx.md) extensions.

## Prerequisites

See the [Testing API workflow diagram](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-get-started.md#testing-api-workflow) for basic overview of how you can use the Testing API.

For guidance on creating a project or authorizing your org in VS Code, see [Create Project](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/create-project.html).

Complete the required setup steps for the Testing API:

- Create an [External Client App](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-auth.md#create-a-salesforce-app).
- Turn on Agents, and have at least one active Agent. The API name for Agentforce (Default) is `Copilot_for_Salesforce`.

## Deploy Test Case Metadata

**note:** For sample aiEvaluationDefinition XML, see [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md).

To deploy the test definition to your org in the CLI, use the `project deploy start` command. For more information, see [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_project_commands_unified.htm#cli_reference_project_deploy_start_unified).

```
sf project deploy start
```

You can also deploy your test case with the [Command Palette](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/vscode-commands.html?q=command%20palette) using `SFDX: Deploy This Source to Org`.

## Run Tests With Agentforce DX

You can run tests in the command line with Agentforce DX using the `agent test run` command. To run tests with Agentforce DX, you'll need the API name of the agent you want to test as well as your development org.

```
sf agent test run --api-name Resort_Manager_Test --target-org my-dev-org
```

For more information on running tests via the CLI, see [Run Agent Tests with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-run.md).

## View Test Results

You can call Connect API endpoints via Agentforce DX with the `api request rest` command.

```
sf api request rest services/data/v63.0/einstein/ai-evaluations/runs/4KBSM00000000Xt4AI/results
```

Replace the runId in the example command to call the Get Test Results endpoint.
