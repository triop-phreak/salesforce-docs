---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 685df09c10ff46b87ecc13ab95161a5988c2806c33dce3ca112abe21ff6a2caf
title: project convert source-behavior (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_convert_source-behavior.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_convert_source-behavior.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d669dcaced6b8e92fc18f8c3a4c5144319811a282ade6841b3b8f0bca89a54a
products:
  - Salesforce Platform
---


# project convert source-behavior (Beta)

Enable a behavior of your project source files, and then update your Salesforce DX project to implement the behavior.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for project convert source-behavior

Specifically, this command updates the "sourceBehaviorOption" option in the "sfdx-project.json" file and then converts the associated local source files in your project as needed.

For example, run this command with the "--behavior decomposePermissionSetBeta" flag to start decomposing permission sets when you deploy or retrieve them. Decomposing means breaking up the monolithic metadata API format XML file that corresponds to a metadata component into smaller XML files and directories based on its subtypes. Permission sets are not decomposed by default; you must opt-in to start decomposing them by using this command. When the command finishes, your "sfdx-project.json" file is updated to always decompose permission sets, and the existing permission set files in your local package directories are converted into the new decomposed format. You run this command only once for a given behavior change.

For more information about the possible values for the --behavior flag, see the "sourceBehaviorOptions" section in the https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ws_config.htm topic.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--behavior` | `-b` | **Type:** Value<br>**Required**<br>**Valid Values:** `decomposeCustomLabelsBeta2`, `decomposeCustomLabelsBeta`, `decomposePermissionSetBeta`, `decomposePermissionSetBeta2`, `decomposeSharingRulesBeta`, `decomposeWorkflowBeta`, `decomposeExternalServiceRegistrationBeta`<br><br>Behavior to enable; the values correspond to the possible values of the "sourceBehaviorOption" option in the "sfdx-project.json" file. |
| `--dry-run` | N/A | **Type:** Boolean<br><br>Display what the command would do, but don't make any actual changes. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--preserve-temp-dir` | N/A | **Type:** Boolean<br><br>Don't delete the metadata API format temporary directory that this command creates. Useful for debugging. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the target org. |

## Examples for project convert source-behavior

Update your Salesforce DX project to decompose custom permission sets:

```shell
sf project convert source-behavior --behavior decomposePermissionSetBeta
```

Display what the command would do, but don't change any existing files:

```shell
sf project convert source-behavior --behavior decomposePermissionSetBeta --dry-run
```

Keep the temporary directory that contains the interim metadata API formatted files:

```shell
sf project convert source-behavior --behavior decomposePermissionSetBeta --dry-run --preserve-temp-dir
```

