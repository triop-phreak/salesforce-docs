---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e5e6df878a7591c30b71f2f29d82e93ce9d073feec44ba6d6db2109d825f54b
title: Get Started with Testing Agents
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-get-started.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 071e93ab1ab06f082eb9a0118b9957c1e8574a5e14ee9e0dcb18ad27cdc8b93e
products:
  - Agentforce
---
# Get Started with Testing Agents

**note:** For new tests, use [Agentforce Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-get-started.md), which uses the `AiTestingDefinition` metadata type and the `/einstein/ai-testing` resources. The legacy methods described here use `AiEvaluationDefinition` and `/einstein/ai-evaluations`.

You can use several methods to test your agents. Choose the approach that best fits your workflow and technical requirements.

| Feature Name                                                                                   | Access Method | Test Definition Format | [Custom Evaluations Support](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-custom-evaluation-criteria.md) | Description                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | ------------- | ---------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [**Testing Center**](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm) | UI            | CSV                    | No                                                                        | User interface in Salesforce org for creating and running tests.                                                                                                                                                                                                    |
| [**Agentforce DX**](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test.md)                                              | Command Line  | YAML                   | Yes                                                                       | Salesforce CLI extension that provides agent testing capabilities.                                                                                                                                                                                                  |
| [**Testing API**](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md)                                                | Code          | XML                    | Yes                                                                       | Direct API access using [Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_types_list) and [Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm). |

This page provides guidance for developers using the Testing API or the Agentforce DX CLI. To learn about the Testing Center, see [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm) in Salesforce Help.

## Prerequisites

To test agents, you must have Agentforce enabled with at least one agent active. See [Set up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm) in Salesforce Help.

**important:** Agent testing is available only in sandboxes. Running tests doesn't consume Einstein Requests or Flex Credits, but Data 360 queries that run during tests still consume Data 360 credits, and tests can modify data. See [Considerations for the Testing API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-considerations.md).

## Testing API Workflow

This diagram shows the high-level workflow for creating, deploying, and running tests:

![API Flow](https://developer.salesforce.com/media/testing-api-workflow-steps.svg '{"class": "image-lg"}')

Each step in the workflow can be completed using multiple methods:

- **Create Tests**: Build tests programmatically using Metadata API or Agentforce DX.
  - For Metadata API, see [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md).
  - For Agentforce DX, see [Generate a Test Spec in Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-spec.md).
- **Deploy Tests**: Deploy tests using Metadata API or Agentforce DX.
  - For Metadata API, see [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md).
  - For Agentforce DX, see [Create an Agent Test with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-create.md).
  - For a walkthrough on deploying tests via the CLI (using both Testing API and Agentforce DX), see [Deploy and Run Tests in the Command Line](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-cli.md).
- **Run Tests**: Execute tests using Connect API or Agentforce DX.
  - For Connect API, see [Run Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-connect.md).
  - For Agentforce DX, see [Run Agent Tests with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test-run.md).
  - For a walkthrough on running tests via the CLI (using both Testing API and Agentforce DX), see [Deploy and Run Tests in the Command Line](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-cli.md).

## See Also

- [Build Tests in Metadata API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-build-tests.md)
- [Run Tests in Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-connect.md)
- [Test an Agent with Agentforce DX](https://developer.salesforce.com/docs/ai/agentforce/agent-dx/agent-dx-test.md)
- [Deploy and Run Tests in the Command Line](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-cli.md)
- _Salesforce Help_: [Agentforce Testing Center](https://help.salesforce.com/s/articleView?id=ai.agent_testing_center.htm)
