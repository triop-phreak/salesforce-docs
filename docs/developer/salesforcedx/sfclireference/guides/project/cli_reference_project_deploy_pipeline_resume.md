---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a1dc9b3323fb1ece9e8a07e37ff9fbef4343e4bb267af37453c16d0b025e487
title: project deploy pipeline resume (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_pipeline_resume.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_pipeline_resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52007baa37bfa8c7a23d893712210b6aa168454a96b01ae98cb5bcd3309f49d5
products:
  - Salesforce Platform
---


# project deploy pipeline resume (Beta)

Resume watching a pipeline deploy operation.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for project deploy pipeline resume

The first time you run any "project deploy pipeline" command, be sure to authorize the org in which DevOps Center is installed. The easiest way to authorize an org is with the "org login web" command.

Use this command to resume watching a pipeline deploy operation if the original command times out or you specified the --async flag.

Run this command by either indicating a job ID or specifying the --use-most-recent flag to use the job ID of the most recent deploy operation.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--concise` | N/A | **Type:** Boolean<br><br>Show concise output of the command result. |
| `--devops-center-username` | `-c` | **Type:** Value<br>**Required**<br><br>Username or alias of the DevOps Center org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the pipeline deploy operation you want to resume.<br><br>These commands return a job ID if they time out or you specified the --async flag:<br><br><ul><li>sf project deploy pipeline start</li><li>sf project deploy pipeline validate</li><li>sf project deploy pipeline quick</li></ul><br><br>The job ID is valid for 10 days from when you started the deploy operation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recent deploy operation.<br><br>For performance reasons, this flag uses job IDs for operations that started in the past 3 days or fewer. If your most recent operation was longer than 3 days ago, this flag won't find a job ID. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Show verbose output of the command result. |
| `--wait` | `-w` | **Type:** Value<br>**Default value:** `33 minutes`<br><br>Number of minutes to wait for command to complete and display results.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To check the status of the operation, run "sf project deploy pipeline report". |

## Examples for project deploy pipeline resume

Resume watching a deploy operation using a job ID:

```shell
sf project deploy pipeline resume --job-id 0Af0x000017yLUFCA2
```

Resume watching the most recent deploy operation:

```shell
sf project deploy pipeline resume --use-most-recent
```

