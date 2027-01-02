---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a801ae3f0df4a81bba199f312049505cc3b92059a854209d0ee4317644f662e
title: package list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package/cli_reference_package_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9068faee685dc4d4a5db5a2f4995052b35ee916780b600681f6798a8bd0c0c72
products:
  - Salesforce Platform
---


# package list

List all packages in the Dev Hub org.

## Description for package list

Description

## Aliases for package list

`force:package:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--target-dev-hub` | `-v` | **Type:** Value<br>**Required**<br><br>Username or alias of the Dev Hub org. Not required if the `target-dev-hub` configuration variable is already set. |
| `--verbose` | N/A | **Type:** Boolean<br><br>Display extended package detail. |

## Examples for package list

List all packages in the specified Dev Hub org:

```shell
sf package list --target-dev-hub devhub@example.com
```

List all packages details in the specified Dev Hub org, and show extended details about each package:

```shell
sf package list --target-dev-hub devhub@example.com --verbose
```

