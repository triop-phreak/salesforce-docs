---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330ed667df8e25b36d1c486dce7df0a29e1d67742a65fadc9c3094d5e2212d88
title: project deploy cancel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_cancel.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_cancel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2123bbf92c3129b7a79010d163373980139133dbeae6f10d4e110bd0bc8cf82e
products:
  - Salesforce Platform
---


# project deploy cancel

Cancel a deploy operation.

## Description for project deploy cancel

Use this command to cancel a deploy operation that hasn't yet completed in the org. Deploy operations include standard deploys, quick deploys, deploy validations, and deploy cancellations.

Run this command by either passing it a job ID or specifying the --use-most-recent flag to use the job ID of the most recent deploy operation.

## Aliases for project deploy cancel

`deploy:metadata:cancel`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--async` | N/A | **Type:** Boolean<br><br>Run the command asynchronously.<br><br>The command immediately returns the control of the terminal to you. This way, you can continue to use the CLI. To resume watching the cancellation, run "sf project deploy resume". To check the status of the cancellation, run "sf project deploy report". |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the deploy operation you want to cancel.<br><br>These commands return a job ID if they time out or you specified the --async flag:<br><br><ul><li>sf project deploy start</li><li>sf project deploy validate</li><li>sf project deploy quick</li><li>sf project deploy cancel</li></ul><br><br>The job ID is valid for 10 days from when you started the deploy operation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the target org. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recent deploy operation.<br><br>For performance reasons, this flag uses job IDs for deploy operations that started only in the past 3 days or less. If your most recent deploy operations was more than 3 days ago, this flag won't find a job ID. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you. To resume watching the cancellation, run "sf project deploy resume". To check the status of the cancellation, run "sf project deploy report". |

## Examples for project deploy cancel

Cancel a deploy operation using a job ID:

```shell
sf project deploy cancel --job-id 0Af0x000017yLUFCA2
```

Cancel the most recent deploy operation:

```shell
sf project deploy cancel --use-most-recent
```

