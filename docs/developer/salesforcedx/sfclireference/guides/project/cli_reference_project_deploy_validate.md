---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 298b7205a03c64ec2b8e135aac3a3cb252f6432289bb19ed12eac1f4d8a0999d
title: project deploy validate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_validate.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_validate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7855c4beb2d30d6751a35f1591fdc11d1ccfbd93d5f35347cf21f9e3e278234
products:
  - Salesforce Platform
---


# project deploy validate

Validate a metadata deployment without actually executing it.

## Description for project deploy validate

Use this command to verify whether a deployment will succeed without actually deploying the metadata to your org. This command is similar to "sf project deploy start", except you're required to run Apex tests, and the command returns a job ID rather than executing the deployment. If the validation succeeds, then you pass this job ID to the "sf project deploy quick" command to actually deploy the metadata. This quick deploy takes less time because it skips running Apex tests. The job ID is valid for 10 days from when you started the validation. Validating first is useful if the deployment to your production org take several hours and you don’t want to risk a failed deploy.

You must run this command from within a project.

This command doesn't support source-tracking. When you quick deploy with the resulting job ID, the source you deploy overwrites the corresponding metadata in your org.

To validate the deployment of multiple metadata components, either set multiple --metadata &lt;name&gt; flags or a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --source-dir.

Note: Don't use this command on sandboxes; the command is intended to be used on production orgs. By default, sandboxes don't run tests during a deploy. If you want to validate a deployment with tests on a sandbox, use "sf project deploy start --dry-run --test-level RunLocalTests" instead.

## Aliases for project deploy validate

`deploy:metadata:validate`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | `-a` | **Type:** Value<br><br>Target API version for the validation.<br><br>Use this flag to override the default API version with the API version of your package.xml file. The default API version is the latest version supported by the CLI. |
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the job ID and control of the terminal to you. This way, you can continue to use the CLI. To resume watching the validation, run "sf project deploy resume". To check the status of the validation, run "sf project deploy report". |
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the validation result. |
| `--coverage-formatters` | N/A | **Type:** Value<br>**Valid Values:** `clover`, `cobertura`, `html-spa`, `html`, `json`, `json-summary`, `lcovonly`, `none`, `teamcity`, `text`, `text-summary`<br><br>Format of the code coverage results.<br><br>For multiple formatters, repeat the flag for each formatter.<br><br>--coverage-formatters lcov --coverage-formatters clover |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--ignore-warnings` | `-g` | **Type:** Boolean<br><br>Ignore warnings and allow a deployment to complete successfully.<br><br>If you specify this flag, and a warning occurs, the success status of the deployment is set to true. If you don't specify this flag, and a warning occurs, then the success status is set to false, and the warning is treated like an error.<br><br>This flag is useful in a CI environment and your deployment includes destructive changes; if you try to delete a component that doesn't exist in the org, you get a warning. In this case, to ensure that the command returns a success value of true, specify this flag. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--junit` | N/A | **Type:** Boolean<br><br>Output JUnit test results. |
| `--manifest` | `-x` | **Type:** Value<br><br>Full file path for manifest (package.xml) of components to validate for deployment.<br><br>All child components are included. If you specify this flag, don’t specify --metadata or --source-dir. |
| `--metadata` | `-m` | **Type:** Value<br><br>Metadata component names to validate for deployment. |
| `--metadata-dir` | N/A | **Type:** Value<br><br>Root of directory or zip file of metadata formatted files to deploy. |
| `--post-destructive-changes` | N/A | **Type:** Value<br><br>File path for a manifest (destructiveChangesPost.xml) of components to delete after the deploy. |
| `--pre-destructive-changes` | N/A | **Type:** Value<br><br>File path for a manifest (destructiveChangesPre.xml) of components to delete before the deploy |
| `--purge-on-delete` | N/A | **Type:** Boolean<br><br>Specify that deleted components in the destructive changes manifest file are immediately eligible for deletion rather than being stored in the Recycle Bin. |
| `--results-dir` | N/A | **Type:** Value<br><br>Output directory for code coverage and JUnit results; defaults to the deploy ID. |
| `--single-package` | N/A | **Type:** Boolean<br><br>Indicates that the metadata zip file points to a directory structure for a single package. |
| `--source-dir` | `-d` | **Type:** Value<br><br>Path to the local source files to validate for deployment.<br><br>The supplied path can be to a single file (in which case the operation is applied to only one file) or to a folder (in which case the operation is applied to all metadata types in the directory and its subdirectories).<br><br>If you specify this flag, don’t specify --metadata or --manifest. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--test-level` | `-l` | **Type:** Value<br>**Valid Values:** `RunAllTestsInOrg`, `RunLocalTests`, `RunSpecifiedTests`, `RunRelevantTests`<br>**Default value:** `RunLocalTests`<br><br>Deployment Apex testing level.<br><br>Valid values are:<br><br><ul><li>RunSpecifiedTests — Runs only the tests that you specify with the --tests flag. Code coverage requirements differ from the default coverage requirements when using this test level. Executed tests must comprise a minimum of 75% code coverage for each class and trigger in the deployment package. This coverage is computed for each class and trigger individually and is different than the overall coverage percentage.</li><li>RunLocalTests — All tests in your org are run, except the ones that originate from installed managed and unlocked packages. This test level is the default.</li><li>RunAllTestsInOrg — All tests in your org are run, including tests of managed packages.</li><li>RunRelevantTests (Beta) — Runs only tests that are relevant to the files being deployed. Salesforce automatically identifies the relevant tests based on an analysis of the deployment payload and the payload dependencies. For fine-grained control, you can also annotate test classes so that they always run in certain conditions. See "@IsTest Annotation" in the "Apex Developer Guide" (https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm). Each class and trigger in the deployment package must be covered by the executed tests for a minimum of 75% code coverage. This coverage is computed for each class and triggers individually and is different than the overall coverage percentage.</li></ul><br><br>If you don’t specify a test level, the default behavior depends on the contents of your deployment package and target org. For more information, see "Running Tests in a Deployment" (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_running_tests.htm) in the "Metadata API Developer Guide". |
| `--tests` | `-t` | **Type:** Value<br><br>Apex tests to run when --test-level is RunSpecifiedTests.<br><br>If a test name contains a space, enclose it in double quotes.<br><br>For multiple test names, use one of the following formats:<br><br><ul><li>Repeat the flag for multiple test names: --tests Test1 --tests Test2 --tests "Test With Space"</li><li>Separate the test names with spaces: --tests Test1 Test2 "Test With Space"</li></ul> |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the validation result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for the command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To resume watching the validation, run "sf project deploy resume". To check the status of the validation, run "sf project deploy report". |

## Examples for project deploy validate

```shell
NOTE: These examples focus on validating large deployments. See the help for "sf project deploy start" for examples of deploying smaller sets of metadata which you can also use to validate.
```

Validate the deployment of all source files in the "force-app" directory to the default org:

```shell
sf project deploy validate --source-dir force-app
```

Validate the deployment of all source files in two directories: "force-app" and "force-app-utils":

```shell
sf project deploy validate --source-dir force-app --source-dir force-app-utils
```

Asynchronously validate the deployment and run all tests in the org with alias "my-prod-org"; command immediately returns the job ID:

```shell
sf project deploy validate --source-dir force-app --async --test-level RunAllTestsInOrg --target-org my-prod-org
```

Validate the deployment of all components listed in a manifest:

```shell
sf project deploy validate --manifest path/to/package.xml
```

