---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b3e158bb7a01924d1f94d7968537ea69b15229d541d15e8c7893e4fe9da516d
title: alias unset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/alias/cli_reference_alias_unset.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_alias_unset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e027a60eb5f8c90a5884672c034fc1ab647155629f8de970b9a80a1fdb7059a9
products:
  - Salesforce Platform
---


# alias unset

Unset one or more aliases that are currently set on your local computer.

## Description for alias unset

Aliases are global, so when you unset one it's no longer available in any Salesforce DX project.

## Aliases for alias unset

`force:alias:unset`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--all` | `-a` | **Type:** Boolean<br><br>Unset all currently set aliases. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--no-prompt` | `-p` | **Type:** Boolean<br><br>Don't prompt the user for confirmation when unsetting all aliases. |

## Examples for alias unset

Unset an alias:

```shell
sf alias unset my-alias
```

Unset multiple aliases with a single command:

```shell
sf alias unset my-alias my-other-alias
```

Unset all aliases:

```shell
sf alias unset --all [--no-prompt]
```

