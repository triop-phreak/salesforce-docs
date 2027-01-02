---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d211fcc4fb595371a477916ea0da3eab1bf314f7dd9a2e073ce06f7f59ec385
title: project delete source
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_delete_source.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_delete_source.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c5ed2406662313145b118459ae871c967dd31b3bdc813cff66b9f617e5c8d4c
products:
  - Salesforce Platform
---


# project delete source

Delete source from your project and from a non-source-tracked org.

## Description for project delete source

Use this command to delete components from orgs that don’t have source tracking. To remove deleted items from orgs that have source tracking enabled, "sf project deploy start".

When you run this command, both the local source file and the metadata component in the org are deleted.

To delete multiple metadata components, either set multiple --metadata &lt;name&gt; flags or a single --metadata flag with multiple names separated by spaces. Enclose names that contain spaces in one set of double quotes. The same syntax applies to --source-dir.

## Aliases for project delete source

`force:source:delete`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--check-only` | `-c` | **Type:** Boolean<br><br>Validate delete command but don't delete anything from the org or the local project.<br><br>IMPORTANT: Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.<br><br>Validates the deleted metadata and runs all Apex tests, but prevents the deletion from being saved to the org.<br><br>If you change a field type from Master-Detail to Lookup or vice versa, that change isn’t supported when using the --check-only flag to test a deletion (validation). This kind of change isn’t supported for test deletions to avoid the risk of data loss or corruption. If a change that isn’t supported for test deletions is included in a deletion package, the test deletion fails and issues an error.<br><br>If your deletion package changes a field type from Master-Detail to Lookup or vice versa, you can still validate the changes prior to deploying to Production by performing a full deletion to another test Sandbox. A full deletion includes a validation of the changes as part of the deletion process.<br><br>Note: A Metadata API deletion that includes Master-Detail relationships deletes all detail records in the Recycle Bin in the following cases.<br><br>1. For a deletion with a new Master-Detail field, soft delete (send to the Recycle Bin) all detail records before proceeding to delete the Master-Detail field, or the deletion fails. During the deletion, detail records are permanently deleted from the Recycle Bin and cannot be recovered.<br><br>2. For a deletion that converts a Lookup field relationship to a Master-Detail relationship, detail records must reference a master record or be soft-deleted (sent to the Recycle Bin) for the deletion to succeed. However, a successful deletion permanently deletes any detail records in the Recycle Bin. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--force-overwrite` | `-f` | **Type:** Boolean<br><br>Ignore conflict warnings and overwrite changes to the org. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--metadata` | `-m` | **Type:** Value<br><br>Metadata components to delete.<br><br>If you specify this flag, don’t specify --source-dir. |
| `--no-prompt` | `-r` | **Type:** Boolean<br><br>Don't prompt for delete confirmation. |
| `--source-dir` | `-p` | **Type:** Value<br><br>Source file paths to delete.<br><br>The supplied paths can be a single file (in which case the operation is applied to only one file) or a folder (in which case the operation is applied to all metadata types in the directory and its sub-directories).<br><br>If you specify this flag, don’t specify --metadata. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |
| `--test-level` | `-l` | **Type:** Value<br>**Valid Values:** `NoTestRun`, `RunSpecifiedTests`, `RunLocalTests`, `RunAllTestsInOrg`, `RunRelevantTests`<br><br>Deployment Apex testing level.<br><br>Valid values are:<br><br><ul><li>NoTestRun — No tests are run. This test level applies only to deployments to development environments, such as sandbox, Developer Edition, or trial orgs. This test level is the default for development environments.</li><li>RunSpecifiedTests — Runs only the tests that you specify with the --tests flag. Code coverage requirements differ from the default coverage requirements when using this test level. Executed tests must comprise a minimum of 75% code coverage for each class and trigger in the deployment package. This coverage is computed for each class and trigger individually and is different than the overall coverage percentage.</li><li>RunLocalTests — All tests in your org are run, except the ones that originate from installed managed and unlocked packages. This test level is the default for production deployments that include Apex classes or triggers.</li><li>RunAllTestsInOrg — All tests in your org are run, including tests of managed packages.</li><li>RunRelevantTests (Beta) — Runs only tests that are relevant to the files being deployed. Salesforce automatically identifies the relevant tests based on an analysis of the deployment payload and the payload dependencies. For fine-grained control, you can also annotate test classes so that they always run in certain conditions. See "@IsTest Annotation" in the "Apex Developer Guide" (https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_isTest.htm). Each class and trigger in the deployment package must be covered by the executed tests for a minimum of 75% code coverage. This coverage is computed for each class and triggers individually and is different than the overall coverage percentage.</li></ul><br><br>If you don’t specify a test level, the default behavior depends on the contents of your deployment package and target org. For more information, see "Running Tests in a Deployment" (https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_deploy_running_tests.htm) in the "Metadata API Developer Guide". |
| `--tests` | N/A | **Type:** Value<br><br>Apex tests to run when --test-level is RunSpecifiedTests.<br><br>If a test name contains a space, enclose it in double quotes.<br><br>For multiple test names, use one of the following formats:<br><br><ul><li>Repeat the flag for multiple test names: --tests Test1 --tests Test2 --tests "Test With Space"</li><li>Separate the test names with spaces: --tests Test1 Test2 "Test With Space"</li></ul> |
| `--track-source` | `-t` | **Type:** Boolean<br><br>If the delete succeeds, update the source tracking information. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Verbose output of the delete result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for the command to finish.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you. |

## Examples for project delete source

Delete all local Apex source files and all Apex classes from the org with alias "my-scratch":

```shell
sf project delete source --metadata ApexClass --target-org my-scratch
```

Delete a specific Apex class and a Profile that has a space in it from your default org; don't prompt for confirmation:

```shell
sf project delete source --metadata ApexClass:MyFabulousApexClass --metadata "Profile: My Profile" --no-prompt
```

Run the tests that aren’t in any managed packages as part of the deletion; if the delete succeeds, and the org has source-tracking enabled, update the source tracking information:

```shell
sf project delete source --metadata ApexClass --test-level RunLocalTests --track-source
```

Delete the Apex source files in a directory and the corresponding components from your default org:

```shell
sf project delete source --source-dir force-app/main/default/classes
```

