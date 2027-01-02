---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4b45e6c3b0186a546ff56608a74f65770023bcd90dc3ac9bc637432c759eeb8
title: Salesforce CLI agent test Command Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-dx/agent-dx-test-reference.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb285c5ecfe339b82361e1e92fba17e1f9269c0a4c6d99b5b3a9299b42dadb5a
products:
  - Agentforce
---
# Salesforce CLI agent test Command Reference

This table lists the Salesforce CLI `agent test` commands. Each command links to its full reference in the Salesforce CLI Command Reference.

| Command                                                   | Description                                                                                    |
| :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------- |
| [`agent test create`](#agent-test-create)                 | Create an agent test in your org using a local test spec YAML file.                            |
| [`agent test list`](#agent-test-list)                     | List the available agent tests in your org.                                                    |
| [`agent test results`](#agent-test-results)               | Get the results of a completed agent test run.                                                 |
| [`agent test resume`](#agent-test-resume)                 | Resume an agent test that you previously started in your org so you can view the test results. |
| [`agent test run`](#agent-test-run)                       | Start an agent test in your org.                                                               |
| [`agent test run-eval` (Beta)](#agent-test-run-eval-beta) | Run rich evaluation tests against an Agentforce agent.                                         |

## agent test create

Create an agent test in your org from a local YAML test spec. The spec lists the test cases for one agent. To generate a spec, use `agent generate test-spec`. After the command finishes, the test is in your org, and the command retrieves the test's metadata into your local DX project. Then run the test with [`agent test run`](#agent-test-run).

By default, the command creates an `AiEvaluationDefinition` for Testing Center. To create an `AiTestingDefinition` for Agentforce Studio instead, add `--test-runner agentforce-studio`.

```bash
sf agent test create --spec specs/Resort_Manager-testSpec.yaml --api-name Resort_Manager_Test --force-overwrite --target-org my-org
```

| Flag                | Description                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------ |
| `--spec`            | Path to the test spec YAML file.                                                                       |
| `--api-name`        | API name for the new test.                                                                             |
| `--force-overwrite` | Skip the confirmation prompt if a test with the same API name already exists and would be overwritten. |
| `--target-org`      | Username or alias of the org where you create the test.                                                |

To see the generated metadata without deploying it, add `--preview`. If you run the command with no flags, it prompts you for the spec and API name.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_create.html).

## agent test list

List the agent tests in your org. The output shows each test's name and API name, ID, type (`agentforce-studio` or `testing-center`), and creation date. Use this command to find the API name to pass to [`agent test run`](#agent-test-run).

```bash
sf agent test list --target-org my-org
```

| Flag           | Description                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------- |
| `--target-org` | Username or alias of the org that contains the tests. Optional if you set a default target org. |

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_list.html).

## agent test results

Get the results of an agent test run that has finished. Pass the job ID that [`agent test run`](#agent-test-run) displays, or use `--use-most-recent` to get the latest run. By default, the output is a table for each test case that shows pass or fail status, expected and actual values, score, and duration.

This example gets the latest results and saves them as JSON in a directory:

```bash
sf agent test results --use-most-recent --output-dir ./test-results --result-format json
```

| Flag                | Description                                                                        |
| ------------------- | ---------------------------------------------------------------------------------- |
| `--use-most-recent` | Use the job ID of the most recent test run instead of passing `--job-id`.          |
| `--output-dir`      | Directory to save the results in, instead of printing them.                        |
| `--result-format`   | Format of the results: `json`, `human`, `junit`, or `tap`. The default is `human`. |

To get results for a specific run, use `--job-id <JOB_ID>`. To include the actions and other generated data in the human-readable output, add `--verbose`. This data helps you debug failures.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_results.html).

## agent test resume

Resume an agent test that you started earlier, and view its results. Pass the job ID that [`agent test run`](#agent-test-run) displays, or use `--use-most-recent`. Use this command when you ran a test without waiting for it to finish, or when the wait time ran out before the test completed.

```bash
sf agent test resume --use-most-recent --wait 10 --target-org my-org
```

| Flag                | Description                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `--use-most-recent` | Resume the most recent test run instead of passing `--job-id`.                                                                 |
| `--wait`            | Minutes to wait for the test to finish. If the test doesn't finish in that time, the command returns and you can run it again. |
| `--target-org`      | Username or alias of the org where the test is running.                                                                        |

The `--output-dir`, `--result-format`, and `--verbose` flags work the same as they do for [`agent test results`](#agent-test-results).

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_resume.html).

## agent test run

Start an agent test in your org. Use `--api-name` to specify the test. To see the available tests, run [`agent test list`](#agent-test-list).

By default, the command starts the test and returns immediately. It displays an [`agent test resume`](#agent-test-resume) command that includes the job ID so you can get the results later. To wait for the results, add `--wait`.

```bash
sf agent test run --api-name Resort_Manager_Test --wait 10 --output-dir ./test-results --result-format json
```

| Flag              | Description                                                                                                                              |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `--api-name`      | API name of the agent test to run.                                                                                                       |
| `--wait`          | Minutes to wait for the test to finish. If the test finishes in time, the command shows the results. Otherwise, run `agent test resume`. |
| `--output-dir`    | Directory to save the results in, instead of printing them. The command saves results only if the test finishes.                         |
| `--result-format` | Format of the results: `json`, `human`, `junit`, or `tap`. The default is `human`.                                                       |

To include the actions and other generated data in the human-readable output, add `--verbose`.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_run.html).

## agent test run-eval (Beta)

Run evaluation tests against an Agentforce agent. The `--spec` flag accepts either of these inputs:

- A YAML test spec generated by `agent generate test-spec`. The command infers the agent from the spec's `subjectName`. The same spec also works with [`agent test run`](#agent-test-run).
- A JSON payload that's sent to the evaluation framework. By default, the command corrects common field-name errors, expands shorthand into JSONPath, and fills in defaults. To turn this off, add `--no-normalize`.

This example runs a YAML spec and outputs JUnit results, which work well in CI/CD pipelines:

```bash
sf agent test run-eval --spec specs/my-agent-testSpec.yaml --target-org my-org --result-format junit
```

| Flag              | Description                                                                        |
| ----------------- | ---------------------------------------------------------------------------------- |
| `--spec`          | Path to the YAML or JSON test spec.                                                |
| `--target-org`    | Username or alias of the org that contains the agent.                              |
| `--result-format` | Format of the results: `json`, `human`, `junit`, or `tap`. The default is `human`. |

If you use a JSON payload or the spec doesn't identify the agent, use `--api-name` to specify the agent's API name.

For a full command reference, see the [Salesforce CLI Command Reference](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_agent_test_run-eval.html).

## See Also

- [Test an Agent](https://developer.salesforce.com/docs/ai/agentforce/guide/agent-dx-test.md)
- [Testing API Developer Guide](https://developer.salesforce.com/docs/ai/agentforce/testing-api/testing-api.md)
