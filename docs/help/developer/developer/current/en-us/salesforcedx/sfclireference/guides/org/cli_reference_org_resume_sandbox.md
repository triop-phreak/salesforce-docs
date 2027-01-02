---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5d2b13c56a9f99cf5d070f70b0628157fc2ef040341a5e49bf8d778d7e24e45
title: org resume sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/org/cli_reference_org_resume_sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_resume_sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dfb6ba5432916f6dcb0619cec2d5dc050b846215860c7aa55d32ff4a07a4cd9
products:
  - Salesforce Platform
---


# org resume sandbox

Check the status of a sandbox creation, and log in to it if it's ready.

## Description for org resume sandbox

Sandbox creation can take a long time. If the original "sf org create sandbox" command either times out, or you specified the --async flag, the command displays a job ID. Use this job ID to check whether the sandbox creation is complete, and if it is, the command then logs into it.

You can also use the sandbox name to check the status or the --use-most-recent flag to use the job ID of the most recent sandbox creation.

## Aliases for org resume sandbox

`env:resume:sandbox`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--job-id` | `-i` | **Type:** Value<br><br>Job ID of the incomplete sandbox creation that you want to check the status of.<br><br>The job ID is valid for 24 hours after you start the sandbox creation. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--name` | `-n` | **Type:** Value<br><br>Name of the sandbox org. |
| `--target-org` | `-o` | **Type:** Value<br><br>Username or alias of the production org that contains the sandbox license.<br><br>When it creates the sandbox org, Salesforce copies the metadata, and optionally data, from your production org to the new sandbox org. |
| `--use-most-recent` | `-l` | **Type:** Boolean<br><br>Use the most recent sandbox create request. |
| `--wait` | `-w` | **Type:** Value<br><br>Number of minutes to wait for the sandbox org to be ready.<br><br>If the command continues to run after the wait period, the CLI returns control of the terminal window to you and returns the job ID. To resume checking the sandbox creation, rerun this command. |

## Examples for org resume sandbox

Check the status of a sandbox creation using its name and specify a production org with alias "prodOrg":

```shell
sf org resume sandbox --name mysandbox --target-org prodOrg
```

Check the status using the job ID:

```shell
sf org resume sandbox --job-id 0GRxxxxxxxx
```

Check the status of the most recent sandbox create request:

```shell
sf org resume sandbox --use-most-recent
```

