---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ea2465b8bf3174f2452e1c0b501a7aa3fe00202077be59b6fb514ef6c6d5212
title: dev audit messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/dev/cli_reference_dev_audit_messages.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_dev_audit_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ad787c055ac6e152f7f7f041f9718f1cbaaee2f3f2d6bb4736790117e2eaf62
products:
  - Salesforce Platform
---


# dev audit messages

Audit messages in a plugin's messages directory to locate unused messages and missing messages that have references in source code.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--messages-dir` | `-m` | **Type:** Value<br>**Default value:** `messages`<br><br>Directory that contains the plugin's message files.<br><br>The default is the "messages" directory in the current working directory. |
| `--project-dir` | `-p` | **Type:** Value<br>**Default value:** `.`<br><br>Location of the project where messages are to be audited. |
| `--source-dir` | `-s` | **Type:** Value<br>**Default value:** `src`<br><br>Directory that contains the plugin's source code.<br><br>The default is the "src" directory in the current working directory. |

## Examples for dev audit messages

Audit messages using default directories:

```shell
sf dev audit messages
```

Audit messages in the "messages" directory in the current working directory; the plugin's source directory is in "src":

```shell
sf dev audit messages --messages-dir ./messages --source-dir ./src
```

