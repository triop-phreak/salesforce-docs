---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9225ff34398b16e8fcd06ed69bdd1f05a771d7894875c2340d9e1b8287f6e93b
title: agent test run
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/agent/cli_reference_agent_test_run.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723d82b57dc0bdd9c167ccbd60cbdbc8ba42358d99cda73142662db7a0edacac
products:
  - Salesforce Platform
---


# agent test run

Start an agent test in your org.

## Description for agent test run

Use the --api-name flag to specify the name of the agent test you want to run. Use the output of the "agent test list" command to get the names of all the available agent tests in your org.

By default, this command starts the agent test in your org, but it doesn't wait for the test to finish. Instead, it displays the "agent test resume" command, with a job ID, that you execute to see the results of the test run, and then returns control of the terminal window to you. Use the --wait flag to specify the number of minutes for the command to wait for the agent test to complete; if the test completes by the end of the wait time, the command displays the test results. If not, run "agent test resume".

By default, this command outputs test results in human-readable tables for each test case, if the test completes in time. The tables show whether the test case passed, the expected and actual values, the test score, how long the test took, and more. Use the --result-format to display the test results in JSON or Junit format. Use the --output-dir flag to write the results to a file rather than to the terminal.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-name` | `-n` | **Type:** Value<br><br>API name of the agent test to run; corresponds to the name of the AiEvaluationDefinition metadata component that implements the agent test. |
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory to write the agent test results into.<br><br>If the agent test run completes, write the results to the specified directory. If the test is still running, the test results aren't written. |
| `--result-format` | N/A | **Type:** Value<br>**Valid Values:** `json`, `human`, `junit`, `tap`<br>**Default value:** `human`<br><br>Format of the agent test run results. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--test-runner` | N/A | **Type:** Value<br>**Valid Values:** `agentforce-studio`, `testing-center`<br><br>Explicitly specify which test runner to use (agentforce-studio or testing-center).<br><br>By default, the command automatically detects which test runner to use based on the test definition metadata type in your org. Use this flag to explicitly specify the runner type. 'agentforce-studio' uses AiTestingDefinition metadata. 'testing-center' uses AiEvaluationDefinition metadata. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show generated data in the test results output.<br><br>When enabled, includes detailed generated data (such as invoked actions) in the human-readable test results output. This is useful for debugging test failures and understanding what actions were actually invoked during the test run.<br><br>The generated data is in JSON format and includes the Apex classes or Flows that were invoked, the Salesforce objects that were touched, and so on. Use the JSON structure of this information to build the test case JSONPath expression when using custom evaluations. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the command to complete and display results to the terminal window. |

## Examples for agent test run

Start an agent test called Resort_Manager_Test for an agent in your default org, don't wait for the test to finish:

```shell
sf agent test run --api-name Resort_Manager_Test
```

Start an agent test for an agent in an org with alias "my-org" and wait for 10 minutes for the test to finish:

```shell
sf agent test run --api-name Resort_Manager_Test --wait 10 --target-org my-org
```

Start an agent test and write the JSON-formatted results into a directory called "test-results":

```shell
sf agent test run --api-name Resort_Manager_Test --wait 10 --output-dir ./test-results --result-format json
```

