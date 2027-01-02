---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 694aa01203c7364fd3868f79fdc8387c55376a78b7e9cff1e9f6d29f250b3c51
title: alias list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/alias/cli_reference_alias_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_alias_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e9922db346e0e3e21decde6d4f65acd34e8c48e409f94f5039e240dc8d42d5
products:
  - Salesforce Platform
---


# alias list

List all aliases currently set on your local computer.

## Description for alias list

Aliases are global, which means that you can use all the listed aliases in any Salesforce DX project on your computer.

## Aliases for alias list

`force:alias:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |

## Examples for alias list

List all the aliases you've set:

```shell
sf alias list
```

