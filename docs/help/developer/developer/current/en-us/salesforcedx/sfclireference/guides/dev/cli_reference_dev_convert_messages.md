---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dba8eadcccff4533a64aa489d0d21354fcc9a7eaf7da9c96b187af39f866bd92
title: dev convert messages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/dev/cli_reference_dev_convert_messages.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_dev_convert_messages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8ebcae13b76e0487ab78d2c7652ef76bc16aa5ed59f8b85a306ffcfef0b269e
products:
  - Salesforce Platform
---


# dev convert messages

Convert a .json messages file into Markdown.

## Description for dev convert messages

Preserves the filename and the original messages file, then creates a new file with the Markdown extension and standard headers for the command and flag summaries, descriptions, and so on. After you review the new Markdown file, delete the old .json file.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--file-name` | `-f` | **Type:** Value<br>**Required**<br><br>Filename to convert. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--project-dir` | `-p` | **Type:** Value<br>**Default value:** `.`<br><br>Location of the project whose messages are to be converted. |

## Examples for dev convert messages

Convert the my-command.json message file into my-command.md with the standard messages headers:

```shell
sf dev convert messages --filename my-command.json
```

```shell
Similar to previous example, but specify the plugin project directory:
```

```shell
sf dev convert messages --project-dir ./path/to/plugin --filename my-command.json
```

