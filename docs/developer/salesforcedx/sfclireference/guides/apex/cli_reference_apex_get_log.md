---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c61d28717c61c665c5ac118ac4dc62c88e8c5ed7b7d00fb59d3fb808d25ec40
title: apex get log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/apex/cli_reference_apex_get_log.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_get_log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 670878e970dd50877f50d643bd2a8e7754f2a1fc1e548d7dd0e150a0018497af
products:
  - Salesforce Platform
---


# apex get log

Fetch the specified log or given number of most recent logs from the org.

## Description for apex get log

To get the IDs for your debug logs, run "sf apex log list". Executing this command without flags returns the most recent log.

## Aliases for apex get log

`force:apex:log:get`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--log-id` | `-i` | **Type:** Value<br><br>ID of the specific log to display. |
| `--number` | `-n` | **Type:** Value<br><br>Number of the most recent logs to display. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory for saving the log files.<br><br>The location can be an absolute path or relative to the current working directory. The default is the current directory. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for apex get log

Fetch the log in your default org using an ID:

```shell
sf apex get log --log-id <log id>
```

Fetch the log in the org with the specified username using an ID:

```shell
sf apex get log --log-id <log id> --target-org me@my.org
```

Fetch the two most recent logs in your default org:

```shell
sf apex get log --number 2
```

Similar to previous example, but save the two log files in the specified directory:

```shell
sf apex get log --output-dir /Users/sfdxUser/logs --number 2
```

