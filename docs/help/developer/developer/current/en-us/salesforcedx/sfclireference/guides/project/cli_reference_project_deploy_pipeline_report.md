---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6927bc9add1d845943c5b450470fafd4cc12b12c74719beecca8e03a85abd5e7
title: project deploy pipeline report (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/project/cli_reference_project_deploy_pipeline_report.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_project_deploy_pipeline_report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4fb6096245777960665565c5dd9cfc515a3501b3c6b2b79ded8949a193adec3
products:
  - Salesforce Platform
---


# project deploy pipeline report (Beta)

Check the status of a pipeline deploy operation.

**note:** This feature is a Beta Service. Customers may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

## Description for project deploy pipeline report

The first time you run any "project deploy pipeline" command, be sure to authorize the org in which DevOps Center is installed. The easiest way to authorize an org is with the "org login web" command.

Run this command by either indicating a job ID or specifying the --use-most-recent flag to use the job ID of the most recent deploy operation.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--devops-center-username` | `-c` | **Type:** Value<br>**Required**<br><br>Username or alias of the DevOps Center org. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the pipeline deployment to check the status of.<br><br>The job ID is valid for 10 days from when you started the deploy operation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--use-most-recent` | `-r` | **Type:** Boolean<br><br>Use the job ID of the most recent deploy operation.<br><br>For performance reasons, this flag uses job IDs for deploy operations that started in the past 3 days or fewer. If your most recent operation was longer than 3 days ago, this flag won't find the job ID. |

## Examples for project deploy pipeline report

Check the status using a job ID:

```shell
sf project deploy pipeline report --devops-center-username MyStagingSandbox --job-id 0Af0x000017yLUFCA2
```

Check the status of the most recent deploy operation:

```shell
sf project deploy pipeline report --devops-center-username MyStagingSandbox --use-most-recent
```

