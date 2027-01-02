---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d70444880ea8f8cefa930b47ee20847e066f7046a892cef340861c4d402da54f
title: package1 version display
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/package1/cli_reference_package1_version_display.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_package1_version_display.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 990b53517341f4236bba878f3af5485e2a652e531a663867065f86dadd319488
products:
  - Salesforce Platform
---


# package1 version display

Display details about a first-generation package version.

## Aliases for package1 version display

`force:package1:version:display`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--package-version-id` | `-i` | **Type:** Value<br>**Required**<br><br>ID (starts with 04t) of the metadata package version whose details you want to display. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for package1 version display

Display details about the first-generation package version with the specified ID in your default org:

```shell
sf package1 version display --package-version-id 04t...
```

Same as previous example, but use the specified org:

```shell
sf package1 version display --package-version-id 04t... --target-org myorg@example.com
```

