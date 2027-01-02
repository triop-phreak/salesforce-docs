---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9b221bedf139ba43231d8e02e8678404584e3c97a3800ec006b710be300304b
title: dev generate plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/dev/cli_reference_dev_generate_plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_dev_generate_plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1160710c0cebe6e54ba749ece5c1d83f133a3a52403806a26634aebfe757b319
products:
  - Salesforce Platform
---


# dev generate plugin

Generate a new sf plugin.

## Description for dev generate plugin

This command is interactive. You're prompted for information to populate your new plugin, such as its name, description, author, and percentage of code coverage you want. The command clones the 'salesforcecli/plugin-template-sf' GitHub repository, installs the plug-in's npm package dependencies using yarn install, and updates the package properties.

When the command completes, your new plugin contains the source, message, and test files for a sample "sf hello world" command.

## Aliases for dev generate plugin

`plugins:generate`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--dry-run` | N/A | **Type:** Boolean<br><br>Display the changes that would be made without writing them to disk. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |

## Examples for dev generate plugin

```shell
sf dev generate plugin
```

