---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb83cc7fb4f14950f53cbd58ecd7b19d648197aaf2cdadae58b0486bd6478d88
title: logic get test (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/logic/cli_reference_logic_get_test.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_logic_get_test.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12224d64a48e9460264b64338b15d60dab6c148eeeb54c660569d84d0e853253
products:
  - Salesforce Platform
---


# logic get test (Beta)

Get the results of a test run.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for logic get test

When you run 'sf logic run test' to test Apex classes and Flows asynchronously, it returns a test run ID. Use that ID with this command to see the results.

To see code coverage results, use the --code-coverage flag with --result-format. The output displays a high-level summary of the test run and the code coverage values for classes in your org. If you specify human-readable result format, use the --detailed-coverage flag to see detailed coverage results for each test method run.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--code-coverage` | `-c` | **Type:** Boolean<br><br>Retrieve code coverage results. |
| `--concise` | N/A | **Type:** Boolean<br><br>Display only failed test results; works with human-readable output only. |
| `--detailed-coverage` | N/A | **Type:** Boolean<br><br>Display detailed code coverage per test. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory in which to store test result files. |
| `--result-format` | `-r` | **Type:** Value<br>**Valid Values:** `human`, `tap`, `junit`, `json`<br>**Default value:** `human`<br><br>Format of the test results. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--test-run-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID of the test run. |

## Examples for logic get test

Get the results for a specific test run ID in the default human-readable format; uses your default org:

```shell
sf logic get test --test-run-id <test run id>
```

Get the results for a specific test run ID, format them as JUnit, and save them to the "test-results/junit" directory; uses the org with alias "my-scratch":

```shell
sf logic get test --test-run-id <test run id> --result-format junit --target-org my-scratch
```

