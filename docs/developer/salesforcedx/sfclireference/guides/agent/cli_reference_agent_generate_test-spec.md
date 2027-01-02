---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ac308b658b7e2b9c20a86f89ff6a6835fa2de6fa55a99ac02f803ae9f0e563
title: agent generate test-spec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_generate_test-spec.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_generate_test-spec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d8654e39a88ae8dfec47717d18a025bda01164947b558217bbd93785eadea5
products:
  - Salesforce Platform
---


# agent generate test-spec

Generate an agent test spec, which is a YAML file that lists the test cases for testing a specific agent.

## Description for agent generate test-spec

The first step when using Salesforce CLI to create an agent test in your org is to use this interactive command to generate a local YAML-formatted test spec file. The test spec YAML file contains information about the agent being tested, such as its API name, and then one or more test cases. This command uses the metadata components in your DX project when prompting for information, such as the agent API name; it doesn't look in your org.

To generate a specific agent test case, this command prompts you for this information; when possible, the command provides a list of options for you to choose from:

<ul><li>Utterance: Natural language statement, question, or command used to test the agent.</li><li>Expected topic: API name of the topic you expect the agent to use when responding to the utterance.</li><li>Expected actions: One or more API names of the expection actions the agent takes.</li><li>Expected outcome: Natural language description of the outcome you expect.</li><li>(Optional) Custom evaluation: Test an agent's response for specific strings or numbers.</li><li>(Optional) Conversation history: Boilerplate for additional context you can add to the test in the form of a conversation history.</li></ul>

You can manually add contextVariables to test cases in the generated YAML file to inject contextual data (such as CaseId or RoutableId) into agent sessions. This is useful for testing agent behavior with different contextual information.

When your test spec is ready, you then run the "agent test create" command to actually create the test in your org and synchronize the metadata with your DX project. The metadata type for an agent test is `AiEvaluationDefinition` (legacy testing-center) or `AiTestingDefinition` (Agentforce Studio / NGT), selected via --test-runner.

If you have an existing AiEvaluationDefinition or AiTestingDefinition metadata XML file in your DX project, you can generate its equivalent YAML test spec file with the --from-definition flag. The runner is inferred from the file extension; pass --test-runner to override.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--force-overwrite` | N/A | **Type:** Boolean<br><br>Don't prompt for confirmation when overwriting an existing test spec YAML file. |
| `--from-definition` | `-d` | **Type:** Value<br><br>Filepath to an AiEvaluationDefinition or AiTestingDefinition metadata XML file in your DX project that you want to convert to a test spec YAML file. |
| `--output-file` | `-f` | **Type:** Value<br><br>Name of the generated test spec YAML file. Default value is "specs/&lt;AGENT_API_NAME&gt;-testSpec.yaml" (legacy) or "specs/&lt;AGENT_API_NAME&gt;-ngtTestSpec.yaml" (Agentforce Studio). |
| `--test-runner` | N/A | **Type:** Value<br>**Valid Values:** `agentforce-studio`, `testing-center`<br><br>Explicitly specify which test runner to use (agentforce-studio or testing-center).<br><br>By default, the command automatically detects which test runner to use based on the test definition metadata type in your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition metadata. 'testing-center' uses AiEvaluationDefinition metadata. |

## Examples for agent generate test-spec

Generate an agent test spec YAML file interactively:

```shell
sf agent generate test-spec
```

Generate an Agentforce Studio (NGT) test spec YAML file interactively:

```shell
sf agent generate test-spec --test-runner agentforce-studio
```

Generate an agent test spec YAML file and specify a name for the new file; if the file exists, overwrite it without confirmation:

```shell
sf agent generate test-spec --output-file specs/Resort_Manager-new-version-testSpec.yaml --force-overwrite
```

Generate an agent test spec YAML file from an existing AiEvaluationDefinition metadata XML file in your DX project:

```shell
sf agent generate test-spec --from-definition force-app/main/default/aiEvaluationDefinitions/Resort_Manager_Tests.aiEvaluationDefinition-meta.xml
```

Generate an Agentforce Studio (NGT) test spec YAML file from an existing AiTestingDefinition metadata XML file:

```shell
sf agent generate test-spec --from-definition force-app/main/default/aiTestingDefinitions/Returns_Checkout_Tests.aiTestingDefinition-meta.xml
```

