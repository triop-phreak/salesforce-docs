---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef6f21e8d4f887eea0cacbc02c801e37d3c2d0417e9325c75be232bbe2dd7eaa
title: project deploy quick
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_quick.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_quick.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f56dc30c9271048a5db9bffcc0333907a7293e2a613ace598d8e49b6f1fd2d02
products:
  - Salesforce Platform
---


# project deploy quick

Quickly deploy a validated deployment to an org.

## Description for project deploy quick

Before you run this command, first create a validated deployment with the "sf project deploy validate" command, which returns a job ID. Validated deployments haven't been deployed to the org yet; you deploy them with this command. Either pass the job ID to this command or use the --use-most-recent flag to use the job ID of the most recently validated deployment. For the quick deploy to succeed, the associated validated deployment must also have succeeded.

Executing this quick deploy command takes less time than a standard deploy because it skips running Apex tests. These tests were previously run as part of the validation. Validating first and then running a quick deploy is useful if the deployment to your production org take several hours and you don’t want to risk a failed deploy.

This command doesn't support source-tracking. The source you deploy overwrites the corresponding metadata in your org. This command doesn’t attempt to merge your source with the versions in your org.

Note: Don't use this command on sandboxes; the command is intended to be used on production orgs. By default, sandboxes don't run tests during a deploy. Use "sf project deploy start" instead.

## Aliases for project deploy quick

`deploy:metadata:quick`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | `-a` | **Type:** Value<br><br>Target API version for the deploy.<br><br>Use this flag to override the default API version with the API version of your package.xml file. The default API version is the latest version supported by the CLI. |
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the control of the terminal to you. This way, you can continue to use the CLI. To resume watching the deploy, run "sf project deploy resume". To check the status of the deploy, run "sf project deploy report". |
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the deploy result. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the deployment you want to quick deploy.<br><br>The job ID is valid for 10 days from when you started the validation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the target org. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recently validated deployment.<br><br>For performance reasons, this flag uses only job IDs that were validated in the past 3 days or less. If your most recent deployment validation was more than 3 days ago, this flag won't find a job ID. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the deploy result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for the command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you. To resume watching the deploy, run "sf project deploy resume". To check the status of the deploy, run "sf project deploy report". |

## Examples for project deploy quick

Run a quick deploy to your default org using a job ID:

```shell
sf project deploy quick --job-id 0Af0x000017yLUFCA2
```

Asynchronously run a quick deploy of the most recently validated deployment to an org with alias "my-prod-org":

```shell
sf project deploy quick --async --use-most-recent --target-org my-prod-org
```

