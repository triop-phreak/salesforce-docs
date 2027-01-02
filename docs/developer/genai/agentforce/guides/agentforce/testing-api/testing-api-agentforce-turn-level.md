---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28ad020193cba18e2a321ddccc8aac637a981509daf082d90bd898129a4740d2
title: Turn-Level Testing Workflow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/testing-api/testing-api-agentforce-turn-level.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-turn-level.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7dfeb4fab582f7dcd7c3ed287065a6c367756f8442aaba7c514344ceac8e90db
products:
  - Agentforce
---
# Turn-Level Testing Workflow

Turn-level testing workflows are best for regression tests on individual requests. This can include testing whether the agent selects the correct subagent or action.

1. **Define tests.** Describe your test cases and scorers in `AiTestingDefinition` metadata. See [Build Tests with AiTestingDefinition](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-build-tests.md).
2. **Deploy.** Deploy the metadata with Metadata API or Salesforce CLI.
3. **Run, poll, and get results.** Call the Connect API resources. See [Run Tests with Agentforce Testing Connect API](https://developer.salesforce.com/docs/ai/agentforce/guide/testing-api-agentforce-connect.md).

To define, deploy, and run turn-level tests from the command line, use the `--test-runner agentforce-studio` flag. See the [Agentforce DX command reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm).

## See Also

- [AiTestingDefinition Metadata API Reference](https://developer.salesforce.com/docs/ai/agentforce/references/testing-api/testing-agentforce-metadata-reference.html)
- [Agentforce Testing Connect API Resources](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-agentforce#tag/Agentforce-Testing-Center-Resources)
