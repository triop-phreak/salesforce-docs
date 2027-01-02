---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf93f98833b3ee1664ee55f978194cc0e9aee717731996eb60395f5d6bf05b83
title: project deploy pipeline validate (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_pipeline_validate.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_pipeline_validate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecdd49e1683c4d91765fc4f1013cc9d6623ce03922fc409d5e0f6048137e542d
products:
  - Salesforce Platform
---


# project deploy pipeline validate (Beta)

Perform a validate-only deployment from a branch to the pipeline stage’s org.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for project deploy pipeline validate

The first time you run any "project deploy pipeline" command, be sure to authorize the org in which DevOps Center is installed. The easiest way to authorize an org is with the "org login web" command.

A validation runs Apex tests to verify whether a deployment will succeed without actually deploying the metadata to your environment, so you can then quickly deploy the changes later without re-running the tests.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the job ID and control of the terminal to you. This way, you can continue to use the CLI. To resume the deployment, run "sf project deploy pipeline resume". To check the status of the deployment, run "sf project deploy pipeline report". |
| `--branch-name` | `-b` | **Type:** Value<br>**Required**<br><br>Name of the branch in the source control repository that corresponds to the pipeline stage that you want to deploy the changes to. |
| `--bundle-version-name` | `-v` | **Type:** Value<br><br>Version name of the bundle.<br><br>You must indicate the bundle version if deploying to the environment that corresponds to the first stage after the bundling stage. |
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the command result. |
| `--deploy-all` | `-a` | **Type:** Boolean<br><br>Deploy all metadata in the branch to the stage's org.<br><br>If you don’t specify this flag, only changes in the stage’s branch are deployed. |
| `--devops-center-project-name` | `-p` | **Type:** Value<br>**Required**<br><br>Name of the DevOps Center project. |
| `--devops-center-username` | `-c` | **Type:** Value<br>**Required**<br><br>Username or alias of the DevOps Center org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--test-level` | `-l` | **Type:** Value<br>**Valid Values:** `NoTestRun`, `RunSpecifiedTests`, `RunLocalTests`, `RunAllTestsInOrg`<br><br>Deployment Apex testing level.<br><br>Valid values are:<br><br><ul><li>NoTestRun — No tests are run. This test level applies only to deployments to development environments, such as sandbox, Developer Edition, or trial orgs. This test level is the default for development environments.</li><li>RunSpecifiedTests — Runs only the tests that you specify with the --tests flag. Code coverage requirements differ from the default coverage requirements when using this test level. Executed tests must comprise a minimum of 75% code coverage for each class and trigger in the deployment package. This coverage is computed for each class and trigger individually and is different than the overall coverage percentage.</li><li>RunLocalTests — All tests in your org are run, except the ones that originate from installed managed and unlocked packages. This test level is the default for production deployments that include Apex classes or triggers.</li><li>RunAllTestsInOrg — All tests in your org are run, including tests of managed packages.</li></ul><br><br>If you don’t specify a test level, the default behavior depends on the contents of your deployment package. For more information, see the section "Running Tests in a Deployment" in the "Metadata API Developer Guide". (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_running_tests.htm) |
| `--tests` | `-t` | **Type:** Value<br><br>Apex tests to run when --test-level is RunSpecifiedTests.<br><br>Separate multiple test names with commas. Enclose the entire flag value in double quotes if a test name contains spaces. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the command result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To check the status of the operation, run "sf project deploy pipeline report". |

## Examples for project deploy pipeline validate

Perform a validate-only deployment from the Staging branch to the Staging environment (sandbox):

```shell
sf project deploy pipeline validate --devops-center-project-name "Recruiting App" --branch-name staging --devops-center-username MyStagingSandbox
```

Perform a validate-only deployment of all changes from the main branch to the release environment:

```shell
sf project deploy pipeline validate --devops-center-project-name "Recruiting App" --branch-name main --devops-center-username MyReleaseOrg --deploy-all
```

