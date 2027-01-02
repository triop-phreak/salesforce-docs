---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70a3dae2632ce58cb110c0c97abe81e2b2ad892a9ad53feede16a4f29649a9de
title: project deploy start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_start.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e549fda1662ac5930e6b7c6be64e3c3f19f8fc03f1cb2ade69cfa91628c7e544
products:
  - Salesforce Platform
---


# project deploy start

Deploy metadata to an org from your local project.

## Description for project deploy start

You must run this command from within a project.

Metadata components are deployed in source format by default. Deploy them in metadata format by specifying the --metadata-dir flag, which specifies the root directory or ZIP file that contains the metadata formatted files you want to deploy.

If your org allows source tracking, then this command tracks the changes in your source. Some orgs, such as production orgs, never allow source tracking. Source tracking is enabled by default on scratch and sandbox orgs; you can disable source tracking when you create the orgs by specifying the --no-track-source flag on the "sf org create scratch|sandbox" commands.

To deploy multiple metadata components, either set multiple --metadata &lt;name&gt; flags or a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --source-dir.

## Aliases for project deploy start

`deploy:metadata`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | `-a` | **Type:** Value<br><br>Target API version for the deploy.<br><br>Use this flag to override the default API version with the API version of your package.xml file. The default API version is the latest version supported by the CLI. |
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the job ID and control of the terminal to you. This way, you can continue to use the CLI. To resume the deployment, run "sf project deploy resume". To check the status of the deployment, run "sf project deploy report". |
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the deploy result. |
| `--coverage-formatters` | N/A | **Type:** Value<br>**Valid Values:** `clover`, `cobertura`, `html-spa`, `html`, `json`, `json-summary`, `lcovonly`, `none`, `teamcity`, `text`, `text-summary`<br><br>Format of the code coverage results.<br><br>For multiple formatters, repeat the flag for each formatter.<br><br>--coverage-formatters lcov --coverage-formatters clover |
| `--dry-run` | N/A | **Type:** Boolean<br><br>Validate deploy and run Apex tests but don’t save to the org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--ignore-conflicts` | `-c` | **Type:** Boolean<br><br>Ignore conflicts and deploy local files, even if they overwrite changes in the org.<br><br>This flag applies only to orgs that allow source tracking. It has no effect on orgs that don't allow it, such as production orgs. |
| `--ignore-errors` | `-r` | **Type:** Boolean<br><br>Ignore any errors and don’t roll back deployment.<br><br>Never use this flag when deploying to a production org. If you specify it, components without errors are deployed and components with errors are skipped, and could result in an inconsistent production org. |
| `--ignore-warnings` | `-g` | **Type:** Boolean<br><br>Ignore warnings and allow a deployment to complete successfully.<br><br>If you specify this flag, and a warning occurs, the success status of the deployment is set to true. If you don't specify this flag, and a warning occurs, then the success status is set to false, and the warning is treated like an error.<br><br>This flag is useful in a CI environment and your deployment includes destructive changes; if you try to delete a component that doesn't exist in the org, you get a warning. In this case, to ensure that the command returns a success value of true, specify this flag. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--junit` | N/A | **Type:** Boolean<br><br>Output JUnit test results. |
| `--manifest` | `-x` | **Type:** Value<br><br>Full file path for manifest (package.xml) of components to deploy.<br><br>All child components are included. If you specify this flag, don’t specify --metadata or --source-dir. |
| `--metadata` | `-m` | **Type:** Value<br><br>Metadata component names to deploy. Wildcards (`*` ) supported as long as you use quotes, such as `ApexClass:MyClass*`. |
| `--metadata-dir` | N/A | **Type:** Value<br><br>Root of directory or zip file of metadata formatted files to deploy. |
| `--post-destructive-changes` | N/A | **Type:** Value<br><br>File path for a manifest (destructiveChangesPost.xml) of components to delete after the deploy. |
| `--pre-destructive-changes` | N/A | **Type:** Value<br><br>File path for a manifest (destructiveChangesPre.xml) of components to delete before the deploy. |
| `--purge-on-delete` | N/A | **Type:** Boolean<br><br>Specify that deleted components in the destructive changes manifest file are immediately eligible for deletion rather than being stored in the Recycle Bin. |
| `--results-dir` | N/A | **Type:** Value<br><br>Output directory for code coverage and JUnit results; defaults to the deploy ID. |
| `--single-package` | N/A | **Type:** Boolean<br><br>Indicates that the metadata zip file points to a directory structure for a single package. |
| `--source-dir` | `-d` | **Type:** Value<br><br>Path to the local source files to deploy.<br><br>The supplied path can be to a single file (in which case the operation is applied to only one file) or to a folder (in which case the operation is applied to all metadata types in the directory and its subdirectories).<br><br>If you specify this flag, don’t specify --metadata or --manifest. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--test-level` | `-l` | **Type:** Value<br>**Valid Values:** `NoTestRun`, `RunSpecifiedTests`, `RunLocalTests`, `RunAllTestsInOrg`, `RunRelevantTests`<br><br>Deployment Apex testing level.<br><br>Valid values are:<br><br><ul><li>NoTestRun — No tests are run. This test level applies only to deployments to development environments, such as sandbox, Developer Edition, or trial orgs. This test level is the default for development environments.</li><li>RunSpecifiedTests — Runs only the tests that you specify with the --tests flag. Code coverage requirements differ from the default coverage requirements when using this test level. Executed tests must comprise a minimum of 75% code coverage for each class and trigger in the deployment package. This coverage is computed for each class and trigger individually and is different than the overall coverage percentage.</li><li>RunLocalTests — All tests in your org are run, except the ones that originate from installed managed and unlocked packages. This test level is the default for production deployments that include Apex classes or triggers.</li><li>RunAllTestsInOrg — All tests in your org are run, including tests of managed packages.</li><li>RunRelevantTests (Beta) — Runs only tests that are relevant to the files being deployed. Salesforce automatically identifies the relevant tests based on an analysis of the deployment payload and the payload dependencies. For fine-grained control, you can also annotate test classes so that they always run in certain conditions. See "@IsTest Annotation" in the "Apex Developer Guide" (https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm). Each class and trigger in the deployment package must be covered by the executed tests for a minimum of 75% code coverage. This coverage is computed for each class and triggers individually and is different than the overall coverage percentage.</li></ul><br><br>If you don’t specify a test level, the default behavior depends on the contents of your deployment package and target org. For more information, see "Running Tests in a Deployment" (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_running_tests.htm) in the "Metadata API Developer Guide". |
| `--tests` | `-t` | **Type:** Value<br><br>Apex tests to run when --test-level is RunSpecifiedTests.<br><br>If a test name contains a space, enclose it in double quotes.<br><br>For multiple test names, use one of the following formats:<br><br><ul><li>Repeat the flag for multiple test names: --tests Test1 --tests Test2 --tests "Test With Space"</li><li>Separate the test names with spaces: --tests Test1 Test2 "Test With Space"</li></ul> |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the deploy result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To resume the deployment, run "sf project deploy resume". To check the status of the deployment, run "sf project deploy report". |

## Examples for project deploy start

Deploy local changes not in the org; uses your default org:

```shell
sf project deploy start
```

Deploy all source files in the "force-app" directory to an org with alias "my-scratch"; show only concise output, in other words don't print a list of all the source that was deployed:

```shell
sf project deploy start  --source-dir force-app --target-org my-scratch --concise
```

Deploy all the Apex classes and custom objects that are in the "force-app" directory. The list views, layouts, etc, that are associated with the custom objects are also deployed. Both examples are equivalent:

```shell
sf project deploy start --source-dir force-app/main/default/classes force-app/main/default/objects
```

```shell
sf project deploy start --source-dir force-app/main/default/classes --source-dir force-app/main/default/objects
```

Deploy all Apex classes that are in all package directories defined in the "sfdx-project.json" file:

```shell
sf project deploy start --metadata ApexClass
```

Deploy a specific Apex class; ignore any conflicts between the local project and org (be careful with this flag, because it will overwrite the Apex class in the org if there are conflicts!):

```shell
sf project deploy start --metadata ApexClass:MyApexClass --ignore-conflicts
```

Deploy specific Apex classes that match a pattern; in this example, deploy Apex classes whose names contain the string "MyApex". Also ignore any deployment warnings (again, be careful with this flag! You typically want to see the warnings):

```shell
sf project deploy start --metadata 'ApexClass:MyApex*' --ignore-warnings
```

Deploy a custom object called ExcitingObject that's in the SBQQ namespace:

```shell
sf project deploy start --metadata CustomObject:SBQQ__ExcitingObject
```

Deploy all custom objects in the SBQQ namespace by using a wildcard and quotes:

```shell
sf project deploy start --metadata 'CustomObject:SBQQ__*'
```

Deploy all custom objects and Apex classes found in all defined package directories (both examples are equivalent):

```shell
sf project deploy start --metadata CustomObject ApexClass
```

```shell
sf project deploy start --metadata CustomObject --metadata ApexClass
```

Deploy all Apex classes and a profile that has a space in its name:

```shell
sf project deploy start --metadata ApexClass --metadata "Profile:My Profile"
```

Deploy all components listed in a manifest:

```shell
sf project deploy start --manifest path/to/package.xml
```

Run the tests that aren’t in any managed packages as part of a deployment:

```shell
sf project deploy start --metadata ApexClass --test-level RunLocalTests
```

Deploy all metadata formatted files in the "MDAPI" directory:

```shell
sf project deploy start --metadata-dir MDAPI
```

Deploy all metadata formatted files in the "MDAPI" directory; items listed in the MDAPI/destructiveChangesPre.xml and MDAPI/destructiveChangesPost.xml manifests are immediately eligible for deletion rather than stored in the Recycle Bin:

```shell
sf project deploy start --metadata-dir MDAPI --purge-on-delete
```

