---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a79037d3979b6521826e20131d6335352dc359fd01cc8cf124d85a6ed1e28ddd
title: project deploy pipeline quick (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_pipeline_quick.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_pipeline_quick.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98c2ebc3d4a26dff440e6cc58e4e8a4b976a7bbf53defb60724a5649b6c1ee11
products:
  - Salesforce Platform
---


# project deploy pipeline quick (Beta)

Quickly deploy a validated deployment to an org.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for project deploy pipeline quick

The first time you run any "project deploy pipeline" command, be sure to authorize the org in which DevOps Center is installed. The easiest way to authorize an org is with the "org login web" command.

Before you run this command, create a validated deployment with the "project deploy pipeline validate" command, which returns a job ID. Validated deployments haven't been deployed to the org yet; you deploy them with this command. Either pass the job ID to this command or use the --use-most-recent flag to use the job ID of the most recently validated deployment. For the quick deploy to succeed, the associated validated deployment must also have succeeded.

Executing this quick deploy command takes less time than a standard deploy because it skips running Apex tests. These tests were previously run as part of the validation. Validating first and then running a quick deploy is useful if the deployment to your production org take several hours and you don’t want to risk a failed deploy.

This command doesn't support source-tracking. The source you deploy overwrites the corresponding metadata in your org. This command doesn’t attempt to merge your source with the versions in your org.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the job ID and control of the terminal to you. This way, you can continue to use the CLI. To resume the deployment, run "sf project deploy pipeline resume". To check the status of the deployment, run "sf project deploy pipeline report". |
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the command result. |
| `--devops-center-username` | `-c` | **Type:** Value<br>**Required**<br><br>Username or alias of the DevOps Center org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the validated deployment to quick deploy.<br><br>The job ID is valid for 10 days from when you started the validation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recently validated deployment.<br><br>For performance reasons, this flag uses only job IDs that were validated in the past 3 days or less. If your most recent deployment validation was more than 3 days ago, this flag won't find the job ID. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the command result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To check the status of the operation, run "sf project deploy pipeline report". |

## Examples for project deploy pipeline quick

Run a quick deploy using your default Devops Center org and a job ID:

```shell
sf project deploy pipeline quick --job-id 0Af0x000017yLUFCA2
```

Asynchronously run a quick deploy of the most recently validated deployment using an org with alias "my-prod-org":

```shell
sf project deploy pipeline quick --async --use-most-recent --devops-center-username my-prod-org
```

