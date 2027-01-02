---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15f811f4699f8a5dc33f83bb1dacdaa18456eca2abdd539fff74ac66f2dfeb9c
title: sobject list
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/sobject/cli_reference_sobject_list.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_sobject_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f24c256733e8388750b484aec343faa64a2abf345cf36f48ba79b7b40e69f46
products:
  - Salesforce Platform
---


# sobject list

List all Salesforce objects of a specified category.

## Description for sobject list

You can list the standard objects, custom objects, or all. The lists include only Salesforce objects, not Tooling API objects.

## Aliases for sobject list

`force:schema:sobject:list`

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--sobject` | `-s` | **Type:** Value<br>**Default value:** `ALL`<br><br>Category of objects to list. |
| `--target-org` | `-o` | **Type:** Value<br>**Required**<br><br>Username or alias of the target org. Not required if the `target-org` configuration variable is already set. |

## Examples for sobject list

List all objects in your default org:

```shell
sf sobject list --sobject all
```

List only custom objects in the org with alias "my-scratch-org":

```shell
sf sobject list --sobject custom --target-org my-scratch-org
```

