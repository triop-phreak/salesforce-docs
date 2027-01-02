---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b7c3c19b16798df375bf69e1c5c4bab45f37b2f900734d33ad7ed18d51ee64e
title: apex tail log
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/apex/cli_reference_apex_tail_log.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_apex_tail_log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f19eede41f3e8558ccca32203f3a2759db6f02040fd7858d786e1a2b734e4908
products:
  - Salesforce Platform
---


# apex tail log

Activate debug logging and display logs in the terminal.

## Description for apex tail log

You can also pipe the logs to a file.

## Aliases for apex tail log

`force:apex:log:tail`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--color` | `-c` | **Type:** Boolean<br><br>Apply default colors to noteworthy log lines. |
| `--debug-level` | `-d` | **Type:** Value<br><br>Debug level to set on the DEVELOPER_LOG trace flag for your user. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--skip-trace-flag` | `-s` | **Type:** Boolean<br><br>Skip trace flag setup. Assumes that a trace flag and debug level are fully set up. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for apex tail log

Activate debug logging:

```shell
sf apex tail log
```

Specify a debug level:

```shell
sf apex tail log --debug-level MyDebugLevel
```

Skip the trace flag setup and apply default colors:

```shell
sf apex tail log --color --skip-trace-flag
```

